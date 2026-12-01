using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Admin;

namespace Portfolio.API.Controllers.Admin;

public class CertificateFormRequest
{
    [Required, MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    public string Issuer { get; set; } = string.Empty;

    [Required]
    public DateTime IssueDate { get; set; }

    [MaxLength(500)]
    public string? CredentialUrl { get; set; }

    public int DisplayOrder { get; set; }

    public bool IsVisible { get; set; } = true;

    public IFormFile? Image { get; set; }

    public bool RemoveImage { get; set; }
}

[ApiController]
[Route("api/admin/certificates")]
[Authorize(Roles = "Admin")]
public class AdminCertificatesController : ControllerBase
{
    private readonly IAdminCertificateService _certificateService;

    public AdminCertificatesController(IAdminCertificateService certificateService)
    {
        _certificateService = certificateService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<AdminCertificateDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _certificateService.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AdminCertificateDto>> GetById(int id, CancellationToken cancellationToken)
    {
        return Ok(await _certificateService.GetByIdAsync(id, cancellationToken));
    }

    [HttpPost]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<AdminCertificateDto>> Create(
        [FromForm] CertificateFormRequest form,
        CancellationToken cancellationToken)
    {
        var dto = ToUpsertDto(form);
        FileUploadInput? imageInput = null;
        Stream? stream = null;

        try
        {
            if (form.Image is not null && form.Image.Length > 0)
            {
                stream = form.Image.OpenReadStream();
                imageInput = new FileUploadInput(stream, form.Image.FileName, form.Image.Length);
            }

            var created = await _certificateService.CreateAsync(dto, imageInput, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }
        finally
        {
            if (stream is not null)
                await stream.DisposeAsync();
        }
    }

    [HttpPut("{id:int}")]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<AdminCertificateDto>> Update(
        int id,
        [FromForm] CertificateFormRequest form,
        CancellationToken cancellationToken)
    {
        var dto = ToUpsertDto(form);
        FileUploadInput? imageInput = null;
        Stream? stream = null;

        try
        {
            if (form.Image is not null && form.Image.Length > 0)
            {
                stream = form.Image.OpenReadStream();
                imageInput = new FileUploadInput(stream, form.Image.FileName, form.Image.Length);
            }

            var updated = await _certificateService.UpdateAsync(id, dto, imageInput, form.RemoveImage, cancellationToken);
            return Ok(updated);
        }
        finally
        {
            if (stream is not null)
                await stream.DisposeAsync();
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        await _certificateService.DeleteAsync(id, cancellationToken);
        return NoContent();
    }

    private static UpsertCertificateDto ToUpsertDto(CertificateFormRequest form) => new()
    {
        Title = form.Title,
        Issuer = form.Issuer,
        IssueDate = form.IssueDate,
        CredentialUrl = form.CredentialUrl,
        DisplayOrder = form.DisplayOrder,
        IsVisible = form.IsVisible
    };
}
