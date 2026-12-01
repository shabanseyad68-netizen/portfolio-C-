namespace Portfolio.Application.Interfaces;

public enum UploadFileType
{
    Image,
    Pdf
}

public interface IFileStorageService
{
    Task<string> SaveFileAsync(
        Stream fileStream,
        string originalFileName,
        long fileSize,
        string folder,
        UploadFileType fileType,
        CancellationToken cancellationToken = default);

    void DeleteFile(string? relativeUrl);

    string? GetPhysicalPath(string? relativeUrl);
}
