using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;
using Portfolio.Infrastructure.Persistence;

namespace Portfolio.Infrastructure.Repositories;

public class UnitOfWork : IUnitOfWork
{
    private readonly AppDbContext _context;

    private IGenericRepository<ProfileSettings>? _profileSettings;
    private IGenericRepository<Skill>? _skills;
    private IProjectRepository? _projects;
    private IGenericRepository<ProjectImage>? _projectImages;
    private IGenericRepository<Certificate>? _certificates;
    private IGenericRepository<ContactMessage>? _contactMessages;

    public UnitOfWork(AppDbContext context)
    {
        _context = context;
    }

    public IGenericRepository<ProfileSettings> ProfileSettings =>
        _profileSettings ??= new GenericRepository<ProfileSettings>(_context);

    public IGenericRepository<Skill> Skills =>
        _skills ??= new GenericRepository<Skill>(_context);

    public IProjectRepository Projects =>
        _projects ??= new ProjectRepository(_context);

    public IGenericRepository<ProjectImage> ProjectImages =>
        _projectImages ??= new GenericRepository<ProjectImage>(_context);

    public IGenericRepository<Certificate> Certificates =>
        _certificates ??= new GenericRepository<Certificate>(_context);

    public IGenericRepository<ContactMessage> ContactMessages =>
        _contactMessages ??= new GenericRepository<ContactMessage>(_context);

    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        => _context.SaveChangesAsync(cancellationToken);
}
