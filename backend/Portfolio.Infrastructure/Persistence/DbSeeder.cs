using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;
using Portfolio.Domain.Enums;
using Portfolio.Infrastructure.Identity;
using Portfolio.Infrastructure.Settings;

namespace Portfolio.Infrastructure.Persistence;

public static class DbSeeder
{
    private const string DefaultCvFileUrl = "/uploads/cv/Shaban_Sayed_CV.pdf";

    private static readonly Dictionary<string, string> DefaultProjectCovers = new(StringComparer.OrdinalIgnoreCase)
    {
        ["darak-real-estate-platform"] = "/images/darak-cover.png",
        ["personal-developer-portfolio-mini-cms"] = "/images/portfolio-cover.png",
        ["pubg-chicken-qr-whatsapp-menu"] = "/images/pubg-menu-cover.png"
    };

    public static async Task SeedAsync(IServiceProvider services, CancellationToken cancellationToken = default)
    {
        using var scope = services.CreateScope();
        var provider = scope.ServiceProvider;

        var logger = provider.GetRequiredService<ILoggerFactory>().CreateLogger("DbSeeder");
        var context = provider.GetRequiredService<AppDbContext>();
        var roleManager = provider.GetRequiredService<RoleManager<IdentityRole>>();
        var userManager = provider.GetRequiredService<UserManager<AppUser>>();
        var adminSeed = provider.GetRequiredService<IOptions<AdminSeedSettings>>().Value;
        var fileStorage = provider.GetRequiredService<IFileStorageService>();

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
        var defaultCvPhysicalPath = fileStorage.GetPhysicalPath(DefaultCvFileUrl);
        var hasDefaultCvFile = !string.IsNullOrWhiteSpace(defaultCvPhysicalPath) && File.Exists(defaultCvPhysicalPath);

        var existingProfile = await context.ProfileSettings.FirstOrDefaultAsync(cancellationToken);
        if (existingProfile is null)
        {
            context.ProfileSettings.Add(new ProfileSettings
            {
                FullName = "Shaban Sayed",
                JobTitle = "Full-Stack .NET Developer",
                Bio = "I am a 3rd-year Computer Science student and Full-Stack .NET Developer currently completing the intensive DEPI Full-Stack .NET track. I specialize in building clean, scalable web applications with C#, ASP.NET Core (MVC & Web API), Entity Framework Core, LINQ, and SQL Server, applying SOLID principles, Repository, and Dependency Injection patterns.\n\nOn the frontend, I craft modern, responsive interfaces using React, JavaScript (ES6+), and Tailwind CSS. I enjoy owning features end to end—from normalized database schemas and well-structured APIs to polished user experiences ready for production.",
                CvFileUrl = hasDefaultCvFile ? DefaultCvFileUrl : null,
                CvUpdatedAt = hasDefaultCvFile ? DateTime.UtcNow : null,
                Email = "shabanseyad68@gmail.com",
                Location = "6th of October, Giza, Egypt",
                GitHubUrl = "https://github.com/shabanseyad68-netizen",
                LinkedInUrl = "https://www.linkedin.com/in/shaban-sayed-615232382/",
                IsAvailable = true
            });
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded default ProfileSettings.");
        }
        else if (string.IsNullOrWhiteSpace(existingProfile.CvFileUrl) && hasDefaultCvFile)
        {
            existingProfile.CvFileUrl = DefaultCvFileUrl;
            existingProfile.CvUpdatedAt = DateTime.UtcNow;
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Linked default CV file to existing ProfileSettings.");
        }

        // Skills (only when empty)
        if (!await context.Skills.AnyAsync(cancellationToken))
        {
            context.Skills.AddRange(
                new Skill { Name = "C#", Category = SkillCategory.Backend, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "ASP.NET Core 8", Category = SkillCategory.Backend, DisplayOrder = 2, IsVisible = true },
                new Skill { Name = "ASP.NET Core MVC", Category = SkillCategory.Backend, DisplayOrder = 3, IsVisible = true },
                new Skill { Name = "Web API & JWT", Category = SkillCategory.Backend, DisplayOrder = 4, IsVisible = true },
                new Skill { Name = "Entity Framework Core", Category = SkillCategory.Backend, DisplayOrder = 5, IsVisible = true },
                new Skill { Name = "LINQ", Category = SkillCategory.Backend, DisplayOrder = 6, IsVisible = true },
                new Skill { Name = "Clean & N-Tier Architecture", Category = SkillCategory.Backend, DisplayOrder = 7, IsVisible = true },
                new Skill { Name = "SOLID & DI", Category = SkillCategory.Backend, DisplayOrder = 8, IsVisible = true },
                new Skill { Name = "React", Category = SkillCategory.Frontend, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "JavaScript (ES6+)", Category = SkillCategory.Frontend, DisplayOrder = 2, IsVisible = true },
                new Skill { Name = "Tailwind CSS", Category = SkillCategory.Frontend, DisplayOrder = 3, IsVisible = true },
                new Skill { Name = "HTML5 & CSS3", Category = SkillCategory.Frontend, DisplayOrder = 4, IsVisible = true },
                new Skill { Name = "SQL Server & T-SQL", Category = SkillCategory.Database, DisplayOrder = 1, IsVisible = true },
                new Skill { Name = "Git & GitHub", Category = SkillCategory.Tools, DisplayOrder = 1, IsVisible = true }
            );
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded Skills.");
        }

        // Projects (only when empty)
        if (!await context.Projects.AnyAsync(cancellationToken))
        {
            context.Projects.AddRange(
                new Project
                {
                    Title = "Darak — Real Estate Listing & Inquiry Platform",
                    Slug = "darak-real-estate-platform",
                    ShortSummary = "Full-stack real estate listing and inquiry web application featuring property image uploads, map integration, customer inquiries, and an admin approval workflow.",
                    KeyHighlights = "Engineered using ASP.NET Core 8 MVC and N-Tier Architecture with Entity Framework Core and SQL Server.\nBuilt admin approval workflows for property listings, multi-image uploads, and interactive map links.\nDeployed live to production on MonsterASP.NET with structured inquiry routing.",
                    Category = "Full-Stack",
                    TechStack = "ASP.NET Core 8 MVC, N-Tier Architecture, EF Core, SQL Server, Bootstrap",
                    GitHubUrl = null,
                    LiveDemoUrl = "https://darak-eg.runasp.net/",
                    Year = 2026,
                    DisplayOrder = 1,
                    IsVisible = true,
                    Images = new List<ProjectImage>
                    {
                        new ProjectImage
                        {
                            ImageUrl = DefaultProjectCovers["darak-real-estate-platform"],
                            IsCover = true,
                            DisplayOrder = 1
                        }
                    }
                },
                new Project
                {
                    Title = "Personal Developer Portfolio & Mini-CMS",
                    Slug = "personal-developer-portfolio-mini-cms",
                    ShortSummary = "Decoupled personal developer portfolio and admin mini-CMS powered by ASP.NET Core 8 Web API and React, featuring dynamic project/certificate management and CV download tracking.",
                    KeyHighlights = "Architected a decoupled .NET 8 Web API backend with JWT authentication, EF Core, and SQL Server.\nBuilt a custom React + Tailwind CSS frontend with Atmospheric Dark Tech design and smooth section navigation.\nIntegrated dynamic CMS endpoints for managing profile details, projects, skills, certificates, and contact messages.",
                    Category = "Full-Stack",
                    TechStack = "ASP.NET Core 8 API, EF Core, SQL Server, React, Tailwind CSS",
                    GitHubUrl = "https://github.com/shabanseyad68-netizen/portfolio-C-",
                    LiveDemoUrl = null,
                    Year = 2026,
                    DisplayOrder = 2,
                    IsVisible = true,
                    Images = new List<ProjectImage>
                    {
                        new ProjectImage
                        {
                            ImageUrl = DefaultProjectCovers["personal-developer-portfolio-mini-cms"],
                            IsCover = true,
                            DisplayOrder = 1
                        }
                    }
                },
                new Project
                {
                    Title = "Pubg Chicken — QR Table-Ordering & WhatsApp Menu",
                    Slug = "pubg-chicken-qr-whatsapp-menu",
                    ShortSummary = "Arabic RTL QR-code table-ordering restaurant web menu with dynamic table detection, item customization, LocalStorage order history, and direct WhatsApp checkout.",
                    KeyHighlights = "Implemented URL-based dynamic table detection (?table=X), category filtering, and item customization.\nBuilt an interactive cart and checkout flow that formats and routes customer orders directly to WhatsApp.\nAdded client-side LocalStorage order history with one-tap reorder and call-waiter functionality, deployed on Vercel.",
                    Category = "Frontend",
                    TechStack = "HTML5, CSS3, JavaScript (ES6+), LocalStorage, Vercel",
                    GitHubUrl = null,
                    LiveDemoUrl = "https://pubg-chicken-menu.vercel.app/",
                    Year = 2026,
                    DisplayOrder = 3,
                    IsVisible = true,
                    Images = new List<ProjectImage>
                    {
                        new ProjectImage
                        {
                            ImageUrl = DefaultProjectCovers["pubg-chicken-qr-whatsapp-menu"],
                            IsCover = true,
                            DisplayOrder = 1
                        }
                    }
                }
            );
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded Projects.");
        }
        else
        {
            var coverSlugs = DefaultProjectCovers.Keys.ToList();
            var projectsNeedingCovers = await context.Projects
                .Include(p => p.Images)
                .Where(p => coverSlugs.Contains(p.Slug) && !p.Images.Any())
                .ToListAsync(cancellationToken);

            if (projectsNeedingCovers.Count > 0)
            {
                foreach (var project in projectsNeedingCovers)
                {
                    project.Images.Add(new ProjectImage
                    {
                        ImageUrl = DefaultProjectCovers[project.Slug],
                        IsCover = true,
                        DisplayOrder = 1
                    });
                }

                await context.SaveChangesAsync(cancellationToken);
                logger.LogInformation("Seeded default cover images for {Count} existing projects.", projectsNeedingCovers.Count);
            }
        }

        // Certificates (only when empty)
        if (!await context.Certificates.AnyAsync(cancellationToken))
        {
            context.Certificates.AddRange(
                new Certificate
                {
                    Title = "ASP.NET Core: SOLID, Repository & Dependency Injection",
                    Issuer = "DotNetWithElwakeel · Score: 39/40 (98%)",
                    IssueDate = new DateTime(2026, 11, 15, 0, 0, 0, DateTimeKind.Utc),
                    CredentialUrl = null,
                    DisplayOrder = 1,
                    IsVisible = true
                },
                new Certificate
                {
                    Title = "LINQ & ORM (EF Core) in Practice",
                    Issuer = "DotNetWithElwakeel · Score: 40/40 (100%)",
                    IssueDate = new DateTime(2026, 10, 15, 0, 0, 0, DateTimeKind.Utc),
                    CredentialUrl = null,
                    DisplayOrder = 2,
                    IsVisible = true
                },
                new Certificate
                {
                    Title = "C# Advanced Design",
                    Issuer = "DotNetWithElwakeel · Score: 36/40 (90%)",
                    IssueDate = new DateTime(2026, 10, 15, 0, 0, 0, DateTimeKind.Utc),
                    CredentialUrl = null,
                    DisplayOrder = 3,
                    IsVisible = true
                }
            );
            await context.SaveChangesAsync(cancellationToken);
            logger.LogInformation("Seeded Certificates.");
        }
    }

    private static void EnsureSucceeded(IdentityResult result, string action)
    {
        if (!result.Succeeded)
            throw new InvalidOperationException(
                $"Failed to {action}: {string.Join("; ", result.Errors.Select(e => e.Description))}");
    }
}
