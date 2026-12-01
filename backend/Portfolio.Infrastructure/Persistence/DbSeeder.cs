using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Portfolio.Domain.Entities;
using Portfolio.Infrastructure.Identity;
using Portfolio.Infrastructure.Settings;

namespace Portfolio.Infrastructure.Persistence;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider services, CancellationToken cancellationToken = default)
    {
        using var scope = services.CreateScope();
        var provider = scope.ServiceProvider;

        var logger = provider.GetRequiredService<ILoggerFactory>().CreateLogger("DbSeeder");
        var context = provider.GetRequiredService<AppDbContext>();
        var roleManager = provider.GetRequiredService<RoleManager<IdentityRole>>();
        var userManager = provider.GetRequiredService<UserManager<AppUser>>();
        var adminSeed = provider.GetRequiredService<IOptions<AdminSeedSettings>>().Value;

        // Admin role
        if (!await roleManager.RoleExistsAsync(RoleNames.Admin))
        {
            var roleResult = await roleManager.CreateAsync(new IdentityRole(RoleNames.Admin));
            EnsureSucceeded(roleResult, "create Admin role");
        }

        // Single Admin user
        if (string.IsNullOrWhiteSpace(adminSeed.Email) || string.IsNullOrWhiteSpace(adminSeed.Password))
            throw new InvalidOperationException("AdminSeed:Email and AdminSeed:Password must be configured.");

        if (await userManager.FindByEmailAsync(adminSeed.Email) is null)
        {
            var admin = new AppUser
            {
                UserName = adminSeed.Email,
                Email = adminSeed.Email,
                EmailConfirmed = true,
                FullName = adminSeed.FullName
            };

            EnsureSucceeded(await userManager.CreateAsync(admin, adminSeed.Password), "create Admin user");
            EnsureSucceeded(await userManager.AddToRoleAsync(admin, RoleNames.Admin), "assign Admin role");
            logger.LogInformation("Seeded admin user {Email}.", adminSeed.Email);
        }

        // Default profile row
        if (!await context.ProfileSettings.AnyAsync(cancellationToken))
        {
            context.ProfileSettings.Add(new ProfileSettings
            {
                FullName = "Shaban Sayed",
                JobTitle = "Full-Stack .NET Developer",
                Bio = "Welcome to my portfolio.",
                Email = adminSeed.Email,
                IsAvailable = true
            });
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded default ProfileSettings.");
        }
    }

    private static void EnsureSucceeded(IdentityResult result, string action)
    {
        if (!result.Succeeded)
            throw new InvalidOperationException(
                $"Failed to {action}: {string.Join("; ", result.Errors.Select(e => e.Description))}");
    }
}
