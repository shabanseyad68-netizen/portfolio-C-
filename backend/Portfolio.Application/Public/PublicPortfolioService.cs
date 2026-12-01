using System.Text.RegularExpressions;
using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;

namespace Portfolio.Application.Public;

public class PublicPortfolioService : IPublicPortfolioService
{
    private static readonly Regex NonAlphaNumericRegex = new(@"[^a-zA-Z0-9]+", RegexOptions.Compiled);

    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public PublicPortfolioService(IUnitOfWork unitOfWork, IFileStorageService fileStorageService)
    {
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<HomePortfolioDto> GetHomeAsync(CancellationToken cancellationToken = default)
    {
        var profile = await _unitOfWork.ProfileSettings.FirstOrDefaultAsync(cancellationToken: cancellationToken)
            ?? throw new NotFoundException("Profile settings have not been initialized.");

        var skills = await _unitOfWork.Skills.FindAsync(
            s => s.IsVisible,
            q => q.OrderBy(s => s.Category).ThenBy(s => s.DisplayOrder).ThenBy(s => s.Name),
            cancellationToken);

        var projects = await _unitOfWork.Projects.GetVisibleWithImagesOrderedAsync(cancellationToken);

        var certificates = await _unitOfWork.Certificates.FindAsync(
            c => c.IsVisible,
            q => q.OrderBy(c => c.DisplayOrder).ThenByDescending(c => c.IssueDate),
            cancellationToken);

        return new HomePortfolioDto
        {
            Profile = new PublicProfileDto
            {
                FullName = profile.FullName,
                JobTitle = profile.JobTitle,
                Bio = profile.Bio,
                HeroImageUrl = profile.HeroImageUrl,
                HasCv = !string.IsNullOrWhiteSpace(profile.CvFileUrl),
                CvUpdatedAt = profile.CvUpdatedAt,
                Email = profile.Email,
                Location = profile.Location,
                GitHubUrl = profile.GitHubUrl,
                LinkedInUrl = profile.LinkedInUrl,
                IsAvailable = profile.IsAvailable
            },
            Skills = skills.Select(s => new PublicSkillDto
            {
                Id = s.Id,
                Name = s.Name,
                Category = s.Category.ToString(),
                DisplayOrder = s.DisplayOrder
            }).ToList(),
            Projects = projects.Select(p => new PublicProjectSummaryDto
            {
                Id = p.Id,
                Title = p.Title,
                Slug = p.Slug,
                ShortSummary = p.ShortSummary,
                Category = p.Category,
                TechStack = SplitCommaList(p.TechStack),
                GitHubUrl = p.GitHubUrl,
                LiveDemoUrl = p.LiveDemoUrl,
                Year = p.Year,
                DisplayOrder = p.DisplayOrder,
                ViewCount = p.ViewCount,
                CoverImageUrl = p.Images.FirstOrDefault(i => i.IsCover)?.ImageUrl
                    ?? p.Images.OrderBy(i => i.DisplayOrder).ThenBy(i => i.Id).FirstOrDefault()?.ImageUrl
            }).ToList(),
            Certificates = certificates.Select(c => new PublicCertificateDto
            {
                Id = c.Id,
                Title = c.Title,
                Issuer = c.Issuer,
                IssueDate = c.IssueDate,
                CredentialUrl = c.CredentialUrl,
                ImageUrl = c.ImageUrl,
                DisplayOrder = c.DisplayOrder
            }).ToList()
        };
    }

    public async Task<PublicProjectDetailDto> GetProjectBySlugAsync(string slug, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(slug))
            throw new NotFoundException("Project not found.");

        var normalizedSlug = slug.Trim();
        var project = await _unitOfWork.Projects.GetBySlugWithImagesAsync(normalizedSlug, visibleOnly: true, cancellationToken)
            ?? throw new NotFoundException($"Project '{normalizedSlug}' was not found.");

        project.ViewCount += 1;
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return new PublicProjectDetailDto
        {
            Id = project.Id,
            Title = project.Title,
            Slug = project.Slug,
            ShortSummary = project.ShortSummary,
            KeyHighlights = SplitLines(project.KeyHighlights),
            Category = project.Category,
            TechStack = SplitCommaList(project.TechStack),
            GitHubUrl = project.GitHubUrl,
            LiveDemoUrl = project.LiveDemoUrl,
            Year = project.Year,
            ViewCount = project.ViewCount,
            CreatedAt = project.CreatedAt,
            Images = project.Images
                .OrderByDescending(i => i.IsCover)
                .ThenBy(i => i.DisplayOrder)
                .ThenBy(i => i.Id)
                .Select(i => new PublicProjectImageDto
                {
                    Id = i.Id,
                    ImageUrl = i.ImageUrl,
                    IsCover = i.IsCover,
                    DisplayOrder = i.DisplayOrder
                })
                .ToList()
        };
    }

    public async Task<CvDownloadResultDto> GetCvForDownloadAsync(CancellationToken cancellationToken = default)
    {
        var profile = await _unitOfWork.ProfileSettings.FirstOrDefaultAsync(cancellationToken: cancellationToken)
            ?? throw new NotFoundException("Profile settings have not been initialized.");

        if (string.IsNullOrWhiteSpace(profile.CvFileUrl))
            throw new NotFoundException("CV has not been uploaded yet.");

        var physicalPath = _fileStorageService.GetPhysicalPath(profile.CvFileUrl);
        if (string.IsNullOrWhiteSpace(physicalPath) || !File.Exists(physicalPath))
            throw new NotFoundException("CV file could not be found on the server.");

        profile.CvDownloadCount += 1;
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var safeName = NonAlphaNumericRegex.Replace(profile.FullName ?? string.Empty, "_").Trim('_');
        var downloadName = string.IsNullOrWhiteSpace(safeName) ? "CV.pdf" : $"{safeName}_CV.pdf";

        return new CvDownloadResultDto
        {
            PhysicalPath = physicalPath,
            ContentType = "application/pdf",
            DownloadFileName = downloadName
        };
    }

    public async Task<ContactMessageResponseDto> SubmitContactMessageAsync(
        CreateContactMessageDto request,
        CancellationToken cancellationToken = default)
    {
        var message = new ContactMessage
        {
            SenderName = request.SenderName.Trim(),
            SenderEmail = request.SenderEmail.Trim(),
            Subject = request.Subject.Trim(),
            MessageBody = request.MessageBody.Trim(),
            IsRead = false,
            CreatedAt = DateTime.UtcNow
        };

        await _unitOfWork.ContactMessages.AddAsync(message, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return new ContactMessageResponseDto
        {
            Id = message.Id,
            Message = "Your message has been sent successfully.",
            CreatedAt = message.CreatedAt
        };
    }

    private static IReadOnlyList<string> SplitCommaList(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
            return Array.Empty<string>();

        return value
            .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .ToList();
    }

    private static IReadOnlyList<string> SplitLines(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
            return Array.Empty<string>();

        return value
            .Split(new[] { "\r\n", "\n" }, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .ToList();
    }
}
