namespace Portfolio.Domain.Entities;

public class Project
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string ShortSummary { get; set; } = string.Empty;

    /// <summary>Newline-separated list of highlights.</summary>
    public string KeyHighlights { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;

    /// <summary>Comma-separated list of technologies.</summary>
    public string TechStack { get; set; } = string.Empty;
    public string? GitHubUrl { get; set; }
    public string? LiveDemoUrl { get; set; }
    public int Year { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsVisible { get; set; } = true;
    public int ViewCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<ProjectImage> Images { get; set; } = new List<ProjectImage>();
}
