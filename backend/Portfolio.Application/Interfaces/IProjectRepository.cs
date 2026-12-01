using Portfolio.Domain.Entities;

namespace Portfolio.Application.Interfaces;

public interface IProjectRepository : IGenericRepository<Project>
{
    Task<IReadOnlyList<Project>> GetAllWithImagesOrderedAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Project>> GetVisibleWithImagesOrderedAsync(CancellationToken cancellationToken = default);
    Task<Project?> GetBySlugWithImagesAsync(string slug, bool visibleOnly = true, CancellationToken cancellationToken = default);
    Task<Project?> GetByIdWithImagesAsync(int id, CancellationToken cancellationToken = default);
    Task<int> GetTotalViewCountAsync(CancellationToken cancellationToken = default);
}
