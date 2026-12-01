using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Admin;

namespace Portfolio.API.Controllers.Admin;

[ApiController]
[Route("api/admin/messages")]
[Authorize(Roles = "Admin")]
public class AdminMessagesController : ControllerBase
{
    private readonly IAdminMessageService _messageService;

    public AdminMessagesController(IAdminMessageService messageService)
    {
        _messageService = messageService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<AdminMessageDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _messageService.GetAllAsync(cancellationToken));
    }

    [HttpPatch("{id:int}/read")]
    public async Task<ActionResult<AdminMessageDto>> ToggleRead(
        int id,
        [FromBody] UpdateMessageReadDto? request,
        CancellationToken cancellationToken)
    {
        return Ok(await _messageService.ToggleReadAsync(id, request?.IsRead, cancellationToken));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        await _messageService.DeleteAsync(id, cancellationToken);
        return NoContent();
    }
}
