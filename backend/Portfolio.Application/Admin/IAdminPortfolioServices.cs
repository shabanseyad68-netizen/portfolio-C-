namespace Portfolio.Application.Admin;

public interface IAdminStatsService
{
    Task<AdminStatsDto> GetStatsAsync(CancellationToken cancellationToken = default);
}

public interface IAdminProfileService
{
    Task<AdminProfileDto> GetProfileAsync(CancellationToken cancellationToken = default);
    Task<AdminProfileDto> UpdateProfileAsync(UpdateProfileDto request, CancellationToken cancellationToken = default);
    Task<AdminProfileDto> UploadHeroImageAsync(FileUploadInput file, CancellationToken cancellationToken = default);
    Task<AdminProfileDto> UploadCvAsync(FileUploadInput file, CancellationToken cancellationToken = default);
}

public interface IAdminSkillService
{
    Task<IReadOnlyList<AdminSkillDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<AdminSkillDto> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<AdminSkillDto> CreateAsync(UpsertSkillDto request, CancellationToken cancellationToken = default);
    Task<AdminSkillDto> UpdateAsync(int id, UpsertSkillDto request, CancellationToken cancellationToken = default);
    Task<AdminSkillDto> ToggleVisibilityAsync(int id, bool? isVisible, CancellationToken cancellationToken = default);
    Task ReorderAsync(IReadOnlyList<ReorderItemDto> items, CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}

public interface IAdminCertificateService
{
    Task<IReadOnlyList<AdminCertificateDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<AdminCertificateDto> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<AdminCertificateDto> CreateAsync(UpsertCertificateDto request, FileUploadInput? image, CancellationToken cancellationToken = default);
    Task<AdminCertificateDto> UpdateAsync(int id, UpsertCertificateDto request, FileUploadInput? image, bool removeImage, CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}

public interface IAdminProjectService
{
    Task<IReadOnlyList<AdminProjectDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<AdminProjectDto> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<AdminProjectDto> CreateAsync(UpsertProjectDto request, CancellationToken cancellationToken = default);
    Task<AdminProjectDto> UpdateAsync(int id, UpsertProjectDto request, CancellationToken cancellationToken = default);
    Task<AdminProjectDto> ToggleVisibilityAsync(int id, bool? isVisible, CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
    Task<AdminProjectDto> AddImagesAsync(int projectId, IReadOnlyList<FileUploadInput> files, CancellationToken cancellationToken = default);
    Task<AdminProjectDto> SetCoverImageAsync(int projectId, int imageId, CancellationToken cancellationToken = default);
    Task<AdminProjectDto> DeleteImageAsync(int projectId, int imageId, CancellationToken cancellationToken = default);
}

public interface IAdminMessageService
{
    Task<IReadOnlyList<AdminMessageDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<AdminMessageDto> ToggleReadAsync(int id, bool? isRead, CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}
