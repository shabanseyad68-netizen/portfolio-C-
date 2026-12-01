using Portfolio.Domain.Entities;

namespace Portfolio.Application.Interfaces;

public interface IUnitOfWork
{
    IGenericRepository<ProfileSettings> ProfileSettings { get; }
    IGenericRepository<Skill> Skills { get; }
    IProjectRepository Projects { get; }
    IGenericRepository<ProjectImage> ProjectImages { get; }
    IGenericRepository<Certificate> Certificates { get; }
    IGenericRepository<ContactMessage> ContactMessages { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
