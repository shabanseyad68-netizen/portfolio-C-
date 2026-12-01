using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;

namespace Portfolio.Application.Admin;

public class AdminCertificateService : IAdminCertificateService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public AdminCertificateService(IUnitOfWork unitOfWork, IFileStorageService fileStorageService)
    {
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<IReadOnlyList<AdminCertificateDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var certs = await _unitOfWork.Certificates.GetAllAsync(
            q => q.OrderBy(c => c.DisplayOrder).ThenByDescending(c => c.IssueDate),
            cancellationToken);

        return certs.Select(ToDto).ToList();
    }

    public async Task<AdminCertificateDto> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var cert = await _unitOfWork.Certificates.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Certificate with id {id} was not found.");

        return ToDto(cert);
    }

    public async Task<AdminCertificateDto> CreateAsync(
        UpsertCertificateDto request,
        FileUploadInput? image,
        CancellationToken cancellationToken = default)
    {
        string? imageUrl = null;
        if (image is not null)
        {
            imageUrl = await _fileStorageService.SaveFileAsync(
                image.Content, image.FileName, image.Length, "certificates", UploadFileType.Image, cancellationToken);
        }

        var cert = new Certificate
        {
            Title = request.Title.Trim(),
            Issuer = request.Issuer.Trim(),
            IssueDate = request.IssueDate,
            CredentialUrl = string.IsNullOrWhiteSpace(request.CredentialUrl) ? null : request.CredentialUrl.Trim(),
            ImageUrl = imageUrl,
            DisplayOrder = request.DisplayOrder,
            IsVisible = request.IsVisible
        };

        try
        {
            await _unitOfWork.Certificates.AddAsync(cert, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            _fileStorageService.DeleteFile(imageUrl);
            throw;
        }

        return ToDto(cert);
    }

    public async Task<AdminCertificateDto> UpdateAsync(
        int id,
        UpsertCertificateDto request,
        FileUploadInput? image,
        bool removeImage,
        CancellationToken cancellationToken = default)
    {
        var cert = await _unitOfWork.Certificates.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Certificate with id {id} was not found.");

        var oldImageUrl = cert.ImageUrl;
        string? newImageUrl = null;

        if (image is not null)
        {
            newImageUrl = await _fileStorageService.SaveFileAsync(
                image.Content, image.FileName, image.Length, "certificates", UploadFileType.Image, cancellationToken);
        }

        try
        {
            cert.Title = request.Title.Trim();
            cert.Issuer = request.Issuer.Trim();
            cert.IssueDate = request.IssueDate;
            cert.CredentialUrl = string.IsNullOrWhiteSpace(request.CredentialUrl) ? null : request.CredentialUrl.Trim();
            cert.DisplayOrder = request.DisplayOrder;
            cert.IsVisible = request.IsVisible;

            if (newImageUrl is not null)
                cert.ImageUrl = newImageUrl;
            else if (removeImage)
                cert.ImageUrl = null;

            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            _fileStorageService.DeleteFile(newImageUrl);
            throw;
        }

        if (newImageUrl is not null || removeImage)
            _fileStorageService.DeleteFile(oldImageUrl);

        return ToDto(cert);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var cert = await _unitOfWork.Certificates.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Certificate with id {id} was not found.");

        var oldImageUrl = cert.ImageUrl;
        _unitOfWork.Certificates.Remove(cert);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        _fileStorageService.DeleteFile(oldImageUrl);
    }

    private static AdminCertificateDto ToDto(Certificate c) => new()
    {
        Id = c.Id,
        Title = c.Title,
        Issuer = c.Issuer,
        IssueDate = c.IssueDate,
        CredentialUrl = c.CredentialUrl,
        ImageUrl = c.ImageUrl,
        DisplayOrder = c.DisplayOrder,
        IsVisible = c.IsVisible
    };
}
