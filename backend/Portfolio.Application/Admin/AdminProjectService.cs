using System.Text.RegularExpressions;
using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;

namespace Portfolio.Application.Admin;

public class AdminProjectService : IAdminProjectService
{
    private static readonly Regex SlugInvalidCharsRegex = new(@"[^a-z0-9]+", RegexOptions.Compiled);

    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public AdminProjectService(IUnitOfWork unitOfWork, IFileStorageService fileStorageService)
    {
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<IReadOnlyList<AdminProjectDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var projects = await _unitOfWork.Projects.GetAllWithImagesOrderedAsync(cancellationToken);
        return projects.Select(ToDto).ToList();
    }

    public async Task<AdminProjectDto> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Project with id {id} was not found.");

        return ToDto(project);
    }

    public async Task<AdminProjectDto> CreateAsync(UpsertProjectDto request, CancellationToken cancellationToken = default)
    {
        var baseSlug = GenerateSlug(string.IsNullOrWhiteSpace(request.Slug) ? request.Title : request.Slug);
        var uniqueSlug = await EnsureUniqueSlugAsync(baseSlug, excludeProjectId: null, cancellationToken);

        var project = new Project
        {
            Title = request.Title.Trim(),
            Slug = uniqueSlug,
            ShortSummary = request.ShortSummary.Trim(),
            KeyHighlights = (request.KeyHighlights ?? string.Empty).Trim(),
            Category = request.Category.Trim(),
            TechStack = (request.TechStack ?? string.Empty).Trim(),
            GitHubUrl = NullIfWhiteSpace(request.GitHubUrl),
            LiveDemoUrl = NullIfWhiteSpace(request.LiveDemoUrl),
            Year = request.Year,
            DisplayOrder = request.DisplayOrder,
            IsVisible = request.IsVisible,
            CreatedAt = DateTime.UtcNow
        };

        await _unitOfWork.Projects.AddAsync(project, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ToDto(project);
    }

    public async Task<AdminProjectDto> UpdateAsync(int id, UpsertProjectDto request, CancellationToken cancellationToken = default)
    {
        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Project with id {id} was not found.");

        var desiredSlug = GenerateSlug(string.IsNullOrWhiteSpace(request.Slug) ? request.Title : request.Slug);
        if (!string.Equals(project.Slug, desiredSlug, StringComparison.OrdinalIgnoreCase))
            project.Slug = await EnsureUniqueSlugAsync(desiredSlug, excludeProjectId: project.Id, cancellationToken);

        project.Title = request.Title.Trim();
        project.ShortSummary = request.ShortSummary.Trim();
        project.KeyHighlights = (request.KeyHighlights ?? string.Empty).Trim();
        project.Category = request.Category.Trim();
        project.TechStack = (request.TechStack ?? string.Empty).Trim();
        project.GitHubUrl = NullIfWhiteSpace(request.GitHubUrl);
        project.LiveDemoUrl = NullIfWhiteSpace(request.LiveDemoUrl);
        project.Year = request.Year;
        project.DisplayOrder = request.DisplayOrder;
        project.IsVisible = request.IsVisible;

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(project);
    }

    public async Task<AdminProjectDto> ToggleVisibilityAsync(int id, bool? isVisible, CancellationToken cancellationToken = default)
    {
        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Project with id {id} was not found.");

        project.IsVisible = isVisible ?? !project.IsVisible;
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(project);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Project with id {id} was not found.");

        var imageUrls = project.Images.Select(i => i.ImageUrl).ToList();

        _unitOfWork.Projects.Remove(project);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        foreach (var url in imageUrls)
            _fileStorageService.DeleteFile(url);
    }

    public async Task<AdminProjectDto> AddImagesAsync(
        int projectId,
        IReadOnlyList<FileUploadInput> files,
        CancellationToken cancellationToken = default)
    {
        if (files is null || files.Count == 0)
            throw new ValidationException("At least one image file is required.");

        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(projectId, cancellationToken)
            ?? throw new NotFoundException($"Project with id {projectId} was not found.");

        var savedUrls = new List<string>();
        var hasCover = project.Images.Any(i => i.IsCover);
        var nextOrder = project.Images.Count > 0 ? project.Images.Max(i => i.DisplayOrder) + 1 : 0;

        try
        {
            foreach (var file in files)
            {
                var url = await _fileStorageService.SaveFileAsync(
                    file.Content, file.FileName, file.Length, "projects", UploadFileType.Image, cancellationToken);
                savedUrls.Add(url);

                var image = new ProjectImage
                {
                    ProjectId = project.Id,
                    ImageUrl = url,
                    IsCover = !hasCover,
                    DisplayOrder = nextOrder++
                };
                hasCover = true;
                project.Images.Add(image);
            }

            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            foreach (var url in savedUrls)
                _fileStorageService.DeleteFile(url);
            throw;
        }

        return ToDto(project);
    }

    public async Task<AdminProjectDto> SetCoverImageAsync(
        int projectId,
        int imageId,
        CancellationToken cancellationToken = default)
    {
        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(projectId, cancellationToken)
            ?? throw new NotFoundException($"Project with id {projectId} was not found.");

        var target = project.Images.FirstOrDefault(i => i.Id == imageId)
            ?? throw new NotFoundException($"Image with id {imageId} was not found for project {projectId}.");

        foreach (var img in project.Images)
            img.IsCover = img.Id == target.Id;

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(project);
    }

    public async Task<AdminProjectDto> DeleteImageAsync(
        int projectId,
        int imageId,
        CancellationToken cancellationToken = default)
    {
        var project = await _unitOfWork.Projects.GetByIdWithImagesAsync(projectId, cancellationToken)
            ?? throw new NotFoundException($"Project with id {projectId} was not found.");

        var target = project.Images.FirstOrDefault(i => i.Id == imageId)
            ?? throw new NotFoundException($"Image with id {imageId} was not found for project {projectId}.");

        var deletedUrl = target.ImageUrl;
        var wasCover = target.IsCover;

        project.Images.Remove(target);
        _unitOfWork.ProjectImages.Remove(target);

        if (wasCover && project.Images.Count > 0)
        {
            var nextCover = project.Images.OrderBy(i => i.DisplayOrder).ThenBy(i => i.Id).First();
            nextCover.IsCover = true;
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        _fileStorageService.DeleteFile(deletedUrl);

        return ToDto(project);
    }

    private async Task<string> EnsureUniqueSlugAsync(string baseSlug, int? excludeProjectId, CancellationToken cancellationToken)
    {
        var candidate = baseSlug;
        var suffix = 2;

        while (await _unitOfWork.Projects.AnyAsync(
                   p => p.Slug == candidate && (!excludeProjectId.HasValue || p.Id != excludeProjectId.Value),
                   cancellationToken))
        {
            candidate = $"{baseSlug}-{suffix++}";
        }

        return candidate;
    }

    private static string GenerateSlug(string input)
    {
        var lower = input.Trim().ToLowerInvariant();
        var slug = SlugInvalidCharsRegex.Replace(lower, "-").Trim('-');
        return string.IsNullOrWhiteSpace(slug) ? "project" : slug;
    }

    private static string? NullIfWhiteSpace(string? value)
        => string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    private static AdminProjectDto ToDto(Project p)
    {
        var orderedImages = p.Images
            .OrderByDescending(i => i.IsCover)
            .ThenBy(i => i.DisplayOrder)
            .ThenBy(i => i.Id)
            .Select(i => new AdminProjectImageDto
            {
                Id = i.Id,
                ImageUrl = i.ImageUrl,
                IsCover = i.IsCover,
                DisplayOrder = i.DisplayOrder
            })
            .ToList();

        return new AdminProjectDto
        {
            Id = p.Id,
            Title = p.Title,
            Slug = p.Slug,
            ShortSummary = p.ShortSummary,
            KeyHighlights = p.KeyHighlights,
            Category = p.Category,
            TechStack = p.TechStack,
            GitHubUrl = p.GitHubUrl,
            LiveDemoUrl = p.LiveDemoUrl,
            Year = p.Year,
            DisplayOrder = p.DisplayOrder,
            IsVisible = p.IsVisible,
            ViewCount = p.ViewCount,
            CreatedAt = p.CreatedAt,
            CoverImageUrl = orderedImages.FirstOrDefault(i => i.IsCover)?.ImageUrl ?? orderedImages.FirstOrDefault()?.ImageUrl,
            Images = orderedImages
        };
    }
}
