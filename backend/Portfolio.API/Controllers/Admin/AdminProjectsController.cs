using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Admin;
using Portfolio.Application.Exceptions;

namespace Portfolio.API.Controllers.Admin;

[ApiController]
[Route("api/admin/projects")]
[Authorize(Roles = "Admin")]
public class AdminProjectsController : ControllerBase
{
    private readonly IAdminProjectService _projectService;

    public AdminProjectsController(IAdminProjectService projectService)
    {
        _projectService = projectService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<AdminProjectDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _projectService.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AdminProjectDto>> GetById(int id, CancellationToken cancellationToken)
    {
        return Ok(await _projectService.GetByIdAsync(id, cancellationToken));
    }

    [HttpPost]
    public async Task<ActionResult<AdminProjectDto>> Create(
        UpsertProjectDto request,
        CancellationToken cancellationToken)
    {
        var created = await _projectService.CreateAsync(request, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<AdminProjectDto>> Update(
        int id,
        UpsertProjectDto request,
        CancellationToken cancellationToken)
    {
        return Ok(await _projectService.UpdateAsync(id, request, cancellationToken));
    }

    [HttpPatch("{id:int}/visibility")]
    public async Task<ActionResult<AdminProjectDto>> ToggleVisibility(
        int id,
        [FromBody] ToggleVisibilityDto? request,
        CancellationToken cancellationToken)
    {
        return Ok(await _projectService.ToggleVisibilityAsync(id, request?.IsVisible, cancellationToken));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        await _projectService.DeleteAsync(id, cancellationToken);
        return NoContent();
    }

    [HttpPost("{id:int}/images")]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<AdminProjectDto>> UploadImages(
        int id,
        [FromForm] List<IFormFile>? files,
        CancellationToken cancellationToken)
    {
        if (files is null || files.Count == 0)
            throw new ValidationException("Please provide at least one image file.");

        var streams = new List<Stream>(files.Count);
        var inputs = new List<FileUploadInput>(files.Count);

        try
        {
            foreach (var file in files)
            {
                var stream = file.OpenReadStream();
                streams.Add(stream);
                inputs.Add(new FileUploadInput(stream, file.FileName, file.Length));
            }

            return Ok(await _projectService.AddImagesAsync(id, inputs, cancellationToken));
        }
        finally
        {
            foreach (var stream in streams)
                await stream.DisposeAsync();
        }
    }

    [HttpPatch("{id:int}/images/{imageId:int}/cover")]
    public async Task<ActionResult<AdminProjectDto>> SetCoverImage(
        int id,
        int imageId,
        CancellationToken cancellationToken)
    {
        return Ok(await _projectService.SetCoverImageAsync(id, imageId, cancellationToken));
    }

    [HttpDelete("{id:int}/images/{imageId:int}")]
    public async Task<ActionResult<AdminProjectDto>> DeleteImage(
        int id,
        int imageId,
        CancellationToken cancellationToken)
    {
        return Ok(await _projectService.DeleteImageAsync(id, imageId, cancellationToken));
    }
}
