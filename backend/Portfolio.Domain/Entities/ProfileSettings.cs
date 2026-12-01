namespace Portfolio.Domain.Entities;

/// <summary>Single-row table holding the owner's public profile.</summary>
public class ProfileSettings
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
