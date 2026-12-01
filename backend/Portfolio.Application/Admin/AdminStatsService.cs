using Portfolio.Application.Interfaces;

namespace Portfolio.Application.Admin;

public class AdminStatsService : IAdminStatsService
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminStatsService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<AdminStatsDto> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var totalProjects = await _unitOfWork.Projects.CountAsync(cancellationToken: cancellationToken);
        var unreadMessages = await _unitOfWork.ContactMessages.CountAsync(m => !m.IsRead, cancellationToken);
        var totalProjectViews = await _unitOfWork.Projects.GetTotalViewCountAsync(cancellationToken);
        var profile = await _unitOfWork.ProfileSettings.FirstOrDefaultAsync(cancellationToken: cancellationToken);

        var allProjects = await _unitOfWork.Projects.GetAllAsync(
            q => q.OrderByDescending(p => p.CreatedAt).ThenByDescending(p => p.Id),
            cancellationToken);

        var allMessages = await _unitOfWork.ContactMessages.GetAllAsync(
            q => q.OrderByDescending(m => m.CreatedAt).ThenByDescending(m => m.Id),
            cancellationToken);

        return new AdminStatsDto
        {
            TotalProjects = totalProjects,
            UnreadMessages = unreadMessages,
            TotalCvDownloads = profile?.CvDownloadCount ?? 0,
            TotalProjectViews = totalProjectViews,
            RecentProjects = allProjects.Take(5).Select(p => new AdminRecentProjectDto
            {
                Id = p.Id,
                Title = p.Title,
                Slug = p.Slug,
                Category = p.Category,
                Year = p.Year,
                IsVisible = p.IsVisible,
                ViewCount = p.ViewCount,
                CreatedAt = p.CreatedAt
            }).ToList(),
            RecentMessages = allMessages.Take(5).Select(m => new AdminMessageDto
            {
                Id = m.Id,
                SenderName = m.SenderName,
                SenderEmail = m.SenderEmail,
                Subject = m.Subject,
                MessageBody = m.MessageBody,
                IsRead = m.IsRead,
                CreatedAt = m.CreatedAt
            }).ToList()
        };
    }
}
