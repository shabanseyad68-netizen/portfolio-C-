using Microsoft.EntityFrameworkCore;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;
using Portfolio.Infrastructure.Persistence;

namespace Portfolio.Infrastructure.Repositories;

public class ProjectRepository : GenericRepository<Project>, IProjectRepository
{
    public ProjectRepository(AppDbContext context) : base(context)
    {
    }

    public async Task<IReadOnlyList<Project>> GetAllWithImagesOrderedAsync(CancellationToken cancellationToken = default)
    {
        return await DbSet
            .AsNoTracking()
            .Include(p => p.Images)
            .OrderBy(p => p.DisplayOrder)
            .ThenByDescending(p => p.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Project>> GetVisibleWithImagesOrderedAsync(CancellationToken cancellationToken = default)
    {
        return await DbSet
            .AsNoTracking()
            .Where(p => p.IsVisible)
            .Include(p => p.Images)
            .OrderBy(p => p.DisplayOrder)
            .ThenByDescending(p => p.Year)
            .ThenByDescending(p => p.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task<Project?> GetBySlugWithImagesAsync(
        string slug,
        bool visibleOnly = true,
        CancellationToken cancellationToken = default)
    {
        IQueryable<Project> query = DbSet.Include(p => p.Images);
        if (visibleOnly)
            query = query.Where(p => p.IsVisible);

        return await query.FirstOrDefaultAsync(p => p.Slug == slug, cancellationToken);
    }

    public async Task<Project?> GetByIdWithImagesAsync(int id, CancellationToken cancellationToken = default)
    {
        return await DbSet
            .Include(p => p.Images)
            .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);
    }

    public async Task<int> GetTotalViewCountAsync(CancellationToken cancellationToken = default)
    {
        return await DbSet.SumAsync(p => p.ViewCount, cancellationToken);
    }
}
