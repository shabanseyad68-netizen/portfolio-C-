using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Admin;
using Portfolio.Application.Exceptions;

namespace Portfolio.API.Controllers.Admin;

[ApiController]
[Route("api/admin/profile")]
[Authorize(Roles = "Admin")]
public class AdminProfileController : ControllerBase
{
    private readonly IAdminProfileService _profileService;

    public AdminProfileController(IAdminProfileService profileService)
    {
        _profileService = profileService;
    }

    [HttpGet]
    public async Task<ActionResult<AdminProfileDto>> Get(CancellationToken cancellationToken)
    {
        return Ok(await _profileService.GetProfileAsync(cancellationToken));
    }

    [HttpPut]
    public async Task<ActionResult<AdminProfileDto>> Update(
        UpdateProfileDto request,
        CancellationToken cancellationToken)
    {
        return Ok(await _profileService.UpdateProfileAsync(request, cancellationToken));
    }

    [HttpPost("hero-image")]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<AdminProfileDto>> UploadHeroImage(
        IFormFile? file,
        CancellationToken cancellationToken)
    {
        if (file is null || file.Length == 0)
            throw new ValidationException("Please provide an image file.");

        await using var stream = file.OpenReadStream();
        var input = new FileUploadInput(stream, file.FileName, file.Length);
        return Ok(await _profileService.UploadHeroImageAsync(input, cancellationToken));
    }

    [HttpPost("cv")]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<AdminProfileDto>> UploadCv(
        IFormFile? file,
        CancellationToken cancellationToken)
    {
        if (file is null || file.Length == 0)
            throw new ValidationException("Please provide a PDF file.");

        await using var stream = file.OpenReadStream();
        var input = new FileUploadInput(stream, file.FileName, file.Length);
        return Ok(await _profileService.UploadCvAsync(input, cancellationToken));
    }
}
