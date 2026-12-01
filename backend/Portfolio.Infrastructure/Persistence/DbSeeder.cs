using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Portfolio.Domain.Entities;
using Portfolio.Domain.Enums;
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

        // Sample Skills (only when empty)
        if (!await context.Skills.AnyAsync(cancellationToken))
        {
            context.Skills.AddRange(
                new Skill { Name = "C#", Category = SkillCategory.Backend, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "ASP.NET Core 8", Category = SkillCategory.Backend, DisplayOrder = 2, IsVisible = true },
                new Skill { Name = "Entity Framework Core", Category = SkillCategory.Backend, DisplayOrder = 3, IsVisible = true },
                new Skill { Name = "RESTful APIs & JWT", Category = SkillCategory.Backend, DisplayOrder = 4, IsVisible = true },
                new Skill { Name = "React", Category = SkillCategory.Frontend, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "JavaScript (ES6+)", Category = SkillCategory.Frontend, DisplayOrder = 2, IsVisible = true },
                new Skill { Name = "Tailwind CSS", Category = SkillCategory.Frontend, DisplayOrder = 3, IsVisible = true },
                new Skill { Name = "HTML5 & CSS3", Category = SkillCategory.Frontend, DisplayOrder = 4, IsVisible = true },
                new Skill { Name = "SQL Server", Category = SkillCategory.Database, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "T-SQL & Query Optimization", Category = SkillCategory.Database, DisplayOrder = 2, IsVisible = true },
                new Skill { Name = "Git & GitHub", Category = SkillCategory.Tools, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "Swagger / OpenAPI", Category = SkillCategory.Tools, DisplayOrder = 2, IsVisible = true },
                new Skill { Name = "Postman & Docker", Category = SkillCategory.Tools, DisplayOrder = 3, IsVisible = true }
            );
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded initial sample Skills.");
        }

        // Sample Projects (only when empty)
        if (!await context.Projects.AnyAsync(cancellationToken))
        {
            context.Projects.AddRange(
                new Project
                {
                    Title = "FixNGo — On-Demand Maintenance Platform",
                    Slug = "fixngo-maintenance-platform",
                    ShortSummary = "Full-stack service marketplace connecting homeowners with verified technicians, featuring booking workflows, role-based access, and live status tracking.",
                    KeyHighlights = "Architected Clean Architecture ASP.NET Core 8 API with EF Core and SQL Server\nImplemented JWT authentication with role-based permissions for customers, technicians, and admins\nBuilt responsive React dashboard with real-time booking filters and service history",
                    Category = "Full-Stack",
                    TechStack = "ASP.NET Core 8, EF Core, SQL Server, React, Tailwind CSS",
                    GitHubUrl = "https://github.com",
                    LiveDemoUrl = "https://example.com",
                    Year = 2025,
                    DisplayOrder = 1,
                    IsVisible = true
                },
                new Project
                {
                    Title = "Inventory & Order Management API",
                    Slug = "inventory-order-management-api",
                    ShortSummary = "High-throughput .NET 8 Web API for multi-warehouse stock tracking, automated reorder alerts, and transactional invoice generation.",
                    KeyHighlights = "Designed normalized SQL Server schema with Fluent API configurations and indexed queries\nAdded global exception handling, request validation, and Swagger Bearer documentation\nReduced report query latency by optimizing LINQ projections and pagination",
                    Category = "Backend API",
                    TechStack = "C#, .NET 8, SQL Server, Identity, Swagger",
                    GitHubUrl = "https://github.com",
                    Year = 2025,
                    DisplayOrder = 2,
                    IsVisible = true
                },
                new Project
                {
                    Title = "Editorial Portfolio & Mini CMS",
                    Slug = "editorial-portfolio-mini-cms",
                    ShortSummary = "Decoupled personal portfolio and admin CMS powered by ASP.NET Core 8 and React, with multi-image uploads, CV tracking, and Light/Dark themes.",
                    KeyHighlights = "Built reusable Chalk & Oxblood design system with CSS variables and Framer Motion\nImplemented secure admin-only JWT endpoints with safe disk file management\nDelivered fast single-payload home endpoint and contact inbox workflow",
                    Category = "Full-Stack",
                    TechStack = "ASP.NET Core 8, React, Vite, Tailwind CSS, Framer Motion",
                    GitHubUrl = "https://github.com",
                    Year = 2026,
                    DisplayOrder = 3,
                    IsVisible = true
                }
            );
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded initial sample Projects.");
        }

        // Sample Certificates (only when empty)
        if (!await context.Certificates.AnyAsync(cancellationToken))
        {
            context.Certificates.AddRange(
                new Certificate
                {
                    Title = "ASP.NET Core Full-Stack Web Development",
                    Issuer = "Microsoft Learn / Route Academy",
                    IssueDate = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
                    CredentialUrl = "https://learn.microsoft.com",
                    DisplayOrder = 1,
                    IsVisible = true
                },
                new Certificate
                {
                    Title = "SQL Server Database Design & T-SQL",
                    Issuer = "Microsoft Certified Training",
                    IssueDate = new DateTime(2025, 2, 15, 0, 0, 0, DateTimeKind.Utc),
                    CredentialUrl = "https://learn.microsoft.com",
                    DisplayOrder = 2,
                    IsVisible = true
                }
            );
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded initial sample Certificates.");
        }
    }

    private static void EnsureSucceeded(IdentityResult result, string action)
    {
        if (!result.Succeeded)
            throw new InvalidOperationException(
                $"Failed to {action}: {string.Join("; ", result.Errors.Select(e => e.Description))}");
    }
}
