using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Admin;

namespace Portfolio.API.Controllers.Admin;

[ApiController]
[Route("api/admin/skills")]
[Authorize(Roles = "Admin")]
public class AdminSkillsController : ControllerBase
{
    private readonly IAdminSkillService _skillService;

    public AdminSkillsController(IAdminSkillService skillService)
    {
        _skillService = skillService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<AdminSkillDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _skillService.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AdminSkillDto>> GetById(int id, CancellationToken cancellationToken)
    {
        return Ok(await _skillService.GetByIdAsync(id, cancellationToken));
    }

    [HttpPost]
    public async Task<ActionResult<AdminSkillDto>> Create(
        UpsertSkillDto request,
        CancellationToken cancellationToken)
    {
        var created = await _skillService.CreateAsync(request, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<AdminSkillDto>> Update(
        int id,
        UpsertSkillDto request,
        CancellationToken cancellationToken)
    {
        return Ok(await _skillService.UpdateAsync(id, request, cancellationToken));
    }

    [HttpPatch("{id:int}/visibility")]
    public async Task<ActionResult<AdminSkillDto>> ToggleVisibility(
        int id,
        [FromBody] ToggleVisibilityDto? request,
        CancellationToken cancellationToken)
    {
        return Ok(await _skillService.ToggleVisibilityAsync(id, request?.IsVisible, cancellationToken));
    }

    [HttpPatch("reorder")]
    public async Task<IActionResult> Reorder(
        [FromBody] IReadOnlyList<ReorderItemDto> items,
        CancellationToken cancellationToken)
    {
        await _skillService.ReorderAsync(items, cancellationToken);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        await _skillService.DeleteAsync(id, cancellationToken);
        return NoContent();
    }
}
