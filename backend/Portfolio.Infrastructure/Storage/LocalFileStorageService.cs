using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Logging;
using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;

namespace Portfolio.Infrastructure.Storage;

public class LocalFileStorageService : IFileStorageService
{
    private const long MaxImageBytes = 5 * 1024 * 1024; // 5 MB
    private const long MaxPdfBytes = 10 * 1024 * 1024;  // 10 MB

    private static readonly HashSet<string> AllowedImageExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".jpg", ".jpeg", ".png", ".webp"
    };

    private static readonly HashSet<string> AllowedPdfExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".pdf"
    };

    private static readonly Regex SafeFolderRegex = new(@"^[a-zA-Z0-9_-]+$", RegexOptions.Compiled);

    private readonly IWebHostEnvironment _environment;
    private readonly ILogger<LocalFileStorageService> _logger;

    public LocalFileStorageService(IWebHostEnvironment environment, ILogger<LocalFileStorageService> logger)
    {
        _environment = environment;
        _logger = logger;
    }

    public async Task<string> SaveFileAsync(
        Stream fileStream,
        string originalFileName,
        long fileSize,
        string folder,
        UploadFileType fileType,
        CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(folder) || !SafeFolderRegex.IsMatch(folder))
            throw new ValidationException("Invalid upload folder specified.");

        if (fileStream is null || fileSize <= 0)
            throw new ValidationException("File is empty.");

        var extension = Path.GetExtension(originalFileName ?? string.Empty).ToLowerInvariant();
        ValidateFile(extension, fileSize, fileType);

        var webRoot = GetWebRootPath();
        var targetDirectory = Path.Combine(webRoot, "uploads", folder);
        Directory.CreateDirectory(targetDirectory);

        var fileName = $"{Guid.NewGuid():N}{extension}";
        var physicalPath = Path.Combine(targetDirectory, fileName);

        await using var output = new FileStream(physicalPath, FileMode.CreateNew, FileAccess.Write, FileShare.None, 81920, useAsync: true);
        await fileStream.CopyToAsync(output, cancellationToken);

        return $"/uploads/{folder}/{fileName}";
    }

    public void DeleteFile(string? relativeUrl)
    {
        var physicalPath = GetPhysicalPath(relativeUrl);
        if (string.IsNullOrWhiteSpace(physicalPath) || !File.Exists(physicalPath))
            return;

        try
        {
            File.Delete(physicalPath);
        }
        catch (IOException ex)
        {
            _logger.LogWarning(ex, "Could not delete file at {Path}.", physicalPath);
        }
    }

    public string? GetPhysicalPath(string? relativeUrl)
    {
        if (string.IsNullOrWhiteSpace(relativeUrl))
            return null;

        var webRoot = GetWebRootPath();
        var uploadsRoot = Path.GetFullPath(Path.Combine(webRoot, "uploads"));
        if (!uploadsRoot.EndsWith(Path.DirectorySeparatorChar))
            uploadsRoot += Path.DirectorySeparatorChar;

        var trimmed = relativeUrl.Trim().TrimStart('/', '\\').Replace('/', Path.DirectorySeparatorChar);
        var fullPath = Path.GetFullPath(Path.Combine(webRoot, trimmed));

        // Ensure resolved path stays inside wwwroot/uploads/
        if (!fullPath.StartsWith(uploadsRoot, StringComparison.OrdinalIgnoreCase))
            return null;

        return fullPath;
    }

    private string GetWebRootPath()
    {
        return string.IsNullOrWhiteSpace(_environment.WebRootPath)
            ? Path.Combine(_environment.ContentRootPath, "wwwroot")
            : _environment.WebRootPath;
    }

    private static void ValidateFile(string extension, long fileSize, UploadFileType fileType)
    {
        if (fileType == UploadFileType.Image)
        {
            if (!AllowedImageExtensions.Contains(extension))
                throw new ValidationException("Invalid image format. Allowed formats: .jpg, .jpeg, .png, .webp.");

            if (fileSize > MaxImageBytes)
                throw new ValidationException("Image exceeds the maximum allowed size of 5 MB.");
        }
        else if (fileType == UploadFileType.Pdf)
        {
            if (!AllowedPdfExtensions.Contains(extension))
                throw new ValidationException("Invalid file format. Only .pdf files are allowed.");

            if (fileSize > MaxPdfBytes)
                throw new ValidationException("PDF exceeds the maximum allowed size of 10 MB.");
        }
    }
}
