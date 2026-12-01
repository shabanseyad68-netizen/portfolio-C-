using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;

namespace Portfolio.Application.Admin;

public class AdminMessageService : IAdminMessageService
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminMessageService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<AdminMessageDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var messages = await _unitOfWork.ContactMessages.GetAllAsync(
            q => q.OrderByDescending(m => m.CreatedAt).ThenByDescending(m => m.Id),
            cancellationToken);

        return messages.Select(ToDto).ToList();
    }

    public async Task<AdminMessageDto> ToggleReadAsync(int id, bool? isRead, CancellationToken cancellationToken = default)
    {
        var message = await _unitOfWork.ContactMessages.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Message with id {id} was not found.");

        message.IsRead = isRead ?? !message.IsRead;
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return ToDto(message);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var message = await _unitOfWork.ContactMessages.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Message with id {id} was not found.");

        _unitOfWork.ContactMessages.Remove(message);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
    }

    private static AdminMessageDto ToDto(ContactMessage m) => new()
    {
        Id = m.Id,
        SenderName = m.SenderName,
        SenderEmail = m.SenderEmail,
        Subject = m.Subject,
        MessageBody = m.MessageBody,
        IsRead = m.IsRead,
        CreatedAt = m.CreatedAt
    };
}
