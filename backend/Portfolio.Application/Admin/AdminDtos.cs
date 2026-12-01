using System.ComponentModel.DataAnnotations;
using Portfolio.Domain.Enums;

namespace Portfolio.Application.Admin;

public record FileUploadInput(Stream Content, string FileName, long Length);

// --- Stats ---
public class AdminStatsDto
{
    public int TotalProjects { get; set; }
    public int UnreadMessages { get; set; }
    public int TotalCvDownloads { get; set; }
    public int TotalProjectViews { get; set; }
    public IReadOnlyList<AdminRecentProjectDto> RecentProjects { get; set; } = Array.Empty<AdminRecentProjectDto>();
    public IReadOnlyList<AdminMessageDto> RecentMessages { get; set; } = Array.Empty<AdminMessageDto>();
}

public class AdminRecentProjectDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public int Year { get; set; }
    public bool IsVisible { get; set; }
    public int ViewCount { get; set; }
    public DateTime CreatedAt { get; set; }
}

// --- Profile ---
public class AdminProfileDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string JobTitle { get; set; } = string.Empty;
    public string Bio { get; set; } = string.Empty;
    public string? HeroImageUrl { get; set; }
    public string? CvFileUrl { get; set; }
    public DateTime? CvUpdatedAt { get; set; }
    public string Email { get; set; } = string.Empty;
    public string? Location { get; set; }
    public string? GitHubUrl { get; set; }
    public string? LinkedInUrl { get; set; }
    public bool IsAvailable { get; set; }
    public int CvDownloadCount { get; set; }
}

public class UpdateProfileDto
{
    [Required, MaxLength(150)]
    public string FullName { get; set; } = string.Empty;

    [Required, MaxLength(150)]
    public string JobTitle { get; set; } = string.Empty;

    [Required, MaxLength(4000)]
    public string Bio { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(150)]
    public string? Location { get; set; }

    [MaxLength(500)]
    public string? GitHubUrl { get; set; }

    [MaxLength(500)]
    public string? LinkedInUrl { get; set; }

    public bool IsAvailable { get; set; }
}

// --- Skills ---
public class AdminSkillDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public SkillCategory Category { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsVisible { get; set; }
}

public class UpsertSkillDto
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public SkillCategory Category { get; set; }

    public int DisplayOrder { get; set; }

    public bool IsVisible { get; set; } = true;
}

public class ReorderItemDto
{
    public int Id { get; set; }
    public int DisplayOrder { get; set; }
}

public class ToggleVisibilityDto
{
    public bool? IsVisible { get; set; }
}

// --- Certificates ---
public class AdminCertificateDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Issuer { get; set; } = string.Empty;
    public DateTime IssueDate { get; set; }
    public string? CredentialUrl { get; set; }
    public string? ImageUrl { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsVisible { get; set; }
}

public class UpsertCertificateDto
{
    [Required, MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    public string Issuer { get; set; } = string.Empty;

    [Required]
    public DateTime IssueDate { get; set; }

    [MaxLength(500)]
    public string? CredentialUrl { get; set; }

    public int DisplayOrder { get; set; }

    public bool IsVisible { get; set; } = true;
}

// --- Projects ---
public class AdminProjectDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string ShortSummary { get; set; } = string.Empty;
    public string KeyHighlights { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string TechStack { get; set; } = string.Empty;
    public string? GitHubUrl { get; set; }
    public string? LiveDemoUrl { get; set; }
    public int Year { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsVisible { get; set; }
    public int ViewCount { get; set; }
    public DateTime CreatedAt { get; set; }
    public string? CoverImageUrl { get; set; }
    public IReadOnlyList<AdminProjectImageDto> Images { get; set; } = Array.Empty<AdminProjectImageDto>();
}

public class AdminProjectImageDto
{
    public int Id { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsCover { get; set; }
    public int DisplayOrder { get; set; }
}

public class UpsertProjectDto
{
    [Required, MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Slug { get; set; }

    [Required, MaxLength(1000)]
    public string ShortSummary { get; set; } = string.Empty;

    [MaxLength(4000)]
    public string? KeyHighlights { get; set; }

    [Required, MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? TechStack { get; set; }

    [MaxLength(500)]
    public string? GitHubUrl { get; set; }

    [MaxLength(500)]
    public string? LiveDemoUrl { get; set; }

    [Range(1990, 2100)]
    public int Year { get; set; }

    public int DisplayOrder { get; set; }

    public bool IsVisible { get; set; } = true;
}

// --- Messages ---
public class AdminMessageDto
{
    public int Id { get; set; }
    public string SenderName { get; set; } = string.Empty;
    public string SenderEmail { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string MessageBody { get; set; } = string.Empty;
    public bool IsRead { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class UpdateMessageReadDto
{
    public bool? IsRead { get; set; }
}
