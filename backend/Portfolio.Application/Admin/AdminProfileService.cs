using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;

namespace Portfolio.Application.Admin;

public class AdminProfileService : IAdminProfileService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public AdminProfileService(IUnitOfWork unitOfWork, IFileStorageService fileStorageService)
    {
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<AdminProfileDto> GetProfileAsync(CancellationToken cancellationToken = default)
    {
        var profile = await GetSingleProfileAsync(cancellationToken);
        return ToDto(profile);
    }

    public async Task<AdminProfileDto> UpdateProfileAsync(UpdateProfileDto request, CancellationToken cancellationToken = default)
    {
        var profile = await GetSingleProfileAsync(cancellationToken);

        profile.FullName = request.FullName.Trim();
        profile.JobTitle = request.JobTitle.Trim();
        profile.Bio = request.Bio.Trim();
        profile.Email = request.Email.Trim();
        profile.Location = NullIfWhiteSpace(request.Location);
        profile.GitHubUrl = NullIfWhiteSpace(request.GitHubUrl);
        profile.LinkedInUrl = NullIfWhiteSpace(request.LinkedInUrl);
        profile.IsAvailable = request.IsAvailable;

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(profile);
    }

    public async Task<AdminProfileDto> UploadHeroImageAsync(FileUploadInput file, CancellationToken cancellationToken = default)
    {
        var profile = await GetSingleProfileAsync(cancellationToken);
        var oldUrl = profile.HeroImageUrl;

        var newUrl = await _fileStorageService.SaveFileAsync(
            file.Content, file.FileName, file.Length, "profile", UploadFileType.Image, cancellationToken);

        try
        {
            profile.HeroImageUrl = newUrl;
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            _fileStorageService.DeleteFile(newUrl);
            throw;
        }

        _fileStorageService.DeleteFile(oldUrl);
        return ToDto(profile);
    }

    public async Task<AdminProfileDto> UploadCvAsync(FileUploadInput file, CancellationToken cancellationToken = default)
    {
        var profile = await GetSingleProfileAsync(cancellationToken);
        var oldUrl = profile.CvFileUrl;

        var newUrl = await _fileStorageService.SaveFileAsync(
            file.Content, file.FileName, file.Length, "cv", UploadFileType.Pdf, cancellationToken);

        try
        {
            profile.CvFileUrl = newUrl;
            profile.CvUpdatedAt = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            _fileStorageService.DeleteFile(newUrl);
            throw;
        }

        _fileStorageService.DeleteFile(oldUrl);
        return ToDto(profile);
    }

    private async Task<ProfileSettings> GetSingleProfileAsync(CancellationToken cancellationToken)
    {
        return await _unitOfWork.ProfileSettings.FirstOrDefaultAsync(cancellationToken: cancellationToken)
            ?? throw new NotFoundException("Profile settings have not been initialized.");
    }

    private static string? NullIfWhiteSpace(string? value)
        => string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    private static AdminProfileDto ToDto(ProfileSettings p) => new()
    {
        Id = p.Id,
        FullName = p.FullName,
        JobTitle = p.JobTitle,
        Bio = p.Bio,
        HeroImageUrl = p.HeroImageUrl,
        CvFileUrl = p.CvFileUrl,
        CvUpdatedAt = p.CvUpdatedAt,
        Email = p.Email,
        Location = p.Location,
        GitHubUrl = p.GitHubUrl,
        LinkedInUrl = p.LinkedInUrl,
        IsAvailable = p.IsAvailable,
        CvDownloadCount = p.CvDownloadCount
    };
}
