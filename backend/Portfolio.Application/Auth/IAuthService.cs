namespace Portfolio.Application.Auth;

public interface IAuthService
{
    Task<LoginResponseDto> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default);
    Task<UserInfoDto> GetCurrentUserAsync(string userId, CancellationToken cancellationToken = default);
}
