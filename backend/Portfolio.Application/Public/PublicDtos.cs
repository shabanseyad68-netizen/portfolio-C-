using System.ComponentModel.DataAnnotations;

namespace Portfolio.Application.Public;

public class HomePortfolioDto
{
    public PublicProfileDto Profile { get; set; } = new();
    public IReadOnlyList<PublicSkillDto> Skills { get; set; } = Array.Empty<PublicSkillDto>();
    public IReadOnlyList<PublicProjectSummaryDto> Projects { get; set; } = Array.Empty<PublicProjectSummaryDto>();
    public IReadOnlyList<PublicCertificateDto> Certificates { get; set; } = Array.Empty<PublicCertificateDto>();
}

public class PublicProfileDto
{
    public string FullName { get; set; } = string.Empty;
    public string JobTitle { get; set; } = string.Empty;
    public string Bio { get; set; } = string.Empty;
    public string? HeroImageUrl { get; set; }
    public bool HasCv { get; set; }
    public DateTime? CvUpdatedAt { get; set; }
    public string Email { get; set; } = string.Empty;
    public string? Location { get; set; }
    public string? GitHubUrl { get; set; }
    public string? LinkedInUrl { get; set; }
    public bool IsAvailable { get; set; }
}

public class PublicSkillDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
}

public class PublicProjectSummaryDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string ShortSummary { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public IReadOnlyList<string> TechStack { get; set; } = Array.Empty<string>();
    public string? GitHubUrl { get; set; }
    public string? LiveDemoUrl { get; set; }
    public int Year { get; set; }
    public int DisplayOrder { get; set; }
    public int ViewCount { get; set; }
    public string? CoverImageUrl { get; set; }
}

public class PublicProjectDetailDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string ShortSummary { get; set; } = string.Empty;
    public IReadOnlyList<string> KeyHighlights { get; set; } = Array.Empty<string>();
    public string Category { get; set; } = string.Empty;
    public IReadOnlyList<string> TechStack { get; set; } = Array.Empty<string>();
    public string? GitHubUrl { get; set; }
    public string? LiveDemoUrl { get; set; }
    public int Year { get; set; }
    public int ViewCount { get; set; }
    public DateTime CreatedAt { get; set; }
    public IReadOnlyList<PublicProjectImageDto> Images { get; set; } = Array.Empty<PublicProjectImageDto>();
}

public class PublicProjectImageDto
{
    public int Id { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsCover { get; set; }
    public int DisplayOrder { get; set; }
}

public class PublicCertificateDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Issuer { get; set; } = string.Empty;
    public DateTime IssueDate { get; set; }
    public string? CredentialUrl { get; set; }
    public string? ImageUrl { get; set; }
    public int DisplayOrder { get; set; }
}

public class CreateContactMessageDto
{
    [Required, MaxLength(150)]
    public string SenderName { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(256)]
    public string SenderEmail { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    public string Subject { get; set; } = string.Empty;

    [Required, MaxLength(4000)]
    public string MessageBody { get; set; } = string.Empty;
}

public class ContactMessageResponseDto
{
    public int Id { get; set; }
    public string Message { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

public class CvDownloadResultDto
{
    public string PhysicalPath { get; set; } = string.Empty;
    public string ContentType { get; set; } = "application/pdf";
    public string DownloadFileName { get; set; } = "CV.pdf";
}
