using Portfolio.Application.Exceptions;
using Portfolio.Application.Interfaces;
using Portfolio.Domain.Entities;

namespace Portfolio.Application.Admin;

public class AdminSkillService : IAdminSkillService
{
    private readonly IUnitOfWork _unitOfWork;

    public AdminSkillService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<AdminSkillDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var skills = await _unitOfWork.Skills.GetAllAsync(
            q => q.OrderBy(s => s.Category).ThenBy(s => s.DisplayOrder).ThenBy(s => s.Name),
            cancellationToken);

        return skills.Select(ToDto).ToList();
    }

    public async Task<AdminSkillDto> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var skill = await _unitOfWork.Skills.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Skill with id {id} was not found.");

        return ToDto(skill);
    }

    public async Task<AdminSkillDto> CreateAsync(UpsertSkillDto request, CancellationToken cancellationToken = default)
    {
        var skill = new Skill
        {
            Name = request.Name.Trim(),
            Category = request.Category,
            DisplayOrder = request.DisplayOrder,
            IsVisible = request.IsVisible
        };

        await _unitOfWork.Skills.AddAsync(skill, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(skill);
    }

    public async Task<AdminSkillDto> UpdateAsync(int id, UpsertSkillDto request, CancellationToken cancellationToken = default)
    {
        var skill = await _unitOfWork.Skills.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Skill with id {id} was not found.");

        skill.Name = request.Name.Trim();
        skill.Category = request.Category;
        skill.DisplayOrder = request.DisplayOrder;
        skill.IsVisible = request.IsVisible;

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(skill);
    }

    public async Task<AdminSkillDto> ToggleVisibilityAsync(int id, bool? isVisible, CancellationToken cancellationToken = default)
    {
        var skill = await _unitOfWork.Skills.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Skill with id {id} was not found.");

        skill.IsVisible = isVisible ?? !skill.IsVisible;
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return ToDto(skill);
    }

    public async Task ReorderAsync(IReadOnlyList<ReorderItemDto> items, CancellationToken cancellationToken = default)
    {
        if (items is null || items.Count == 0)
            throw new ValidationException("At least one skill item is required for reordering.");

        foreach (var item in items)
        {
            var skill = await _unitOfWork.Skills.GetByIdAsync(item.Id, cancellationToken);
            if (skill is not null)
                skill.DisplayOrder = item.DisplayOrder;
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var skill = await _unitOfWork.Skills.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"Skill with id {id} was not found.");

        _unitOfWork.Skills.Remove(skill);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
    }

    private static AdminSkillDto ToDto(Skill s) => new()
    {
        Id = s.Id,
        Name = s.Name,
        Category = s.Category,
        DisplayOrder = s.DisplayOrder,
        IsVisible = s.IsVisible
    };
}
