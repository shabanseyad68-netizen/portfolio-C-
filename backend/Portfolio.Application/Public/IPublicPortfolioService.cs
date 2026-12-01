namespace Portfolio.Application.Public;

public interface IPublicPortfolioService
{
    Task<HomePortfolioDto> GetHomeAsync(CancellationToken cancellationToken = default);
    Task<PublicProjectDetailDto> GetProjectBySlugAsync(string slug, CancellationToken cancellationToken = default);
    Task<CvDownloadResultDto> GetCvForDownloadAsync(CancellationToken cancellationToken = default);
    Task<ContactMessageResponseDto> SubmitContactMessageAsync(CreateContactMessageDto request, CancellationToken cancellationToken = default);
}
