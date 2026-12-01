using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Portfolio.Application.Public;

namespace Portfolio.API.Controllers;

[ApiController]
[Route("api")]
[AllowAnonymous]
public class PublicPortfolioController : ControllerBase
{
    private readonly IPublicPortfolioService _portfolioService;

    public PublicPortfolioController(IPublicPortfolioService portfolioService)
    {
        _portfolioService = portfolioService;
    }

    [HttpGet("portfolio/home")]
    public async Task<ActionResult<HomePortfolioDto>> GetHome(CancellationToken cancellationToken)
    {
        return Ok(await _portfolioService.GetHomeAsync(cancellationToken));
    }

    [HttpGet("projects/{slug}")]
    public async Task<ActionResult<PublicProjectDetailDto>> GetProjectBySlug(
        string slug,
        CancellationToken cancellationToken)
    {
        return Ok(await _portfolioService.GetProjectBySlugAsync(slug, cancellationToken));
    }

    [HttpGet("profile/cv")]
    public async Task<IActionResult> DownloadCv(CancellationToken cancellationToken)
    {
        var result = await _portfolioService.GetCvForDownloadAsync(cancellationToken);
        return PhysicalFile(result.PhysicalPath, result.ContentType, result.DownloadFileName);
    }

    [HttpPost("contact")]
    public async Task<ActionResult<ContactMessageResponseDto>> SubmitContact(
        CreateContactMessageDto request,
        CancellationToken cancellationToken)
    {
        var created = await _portfolioService.SubmitContactMessageAsync(request, cancellationToken);
        return StatusCode(StatusCodes.Status201Created, created);
    }
}
