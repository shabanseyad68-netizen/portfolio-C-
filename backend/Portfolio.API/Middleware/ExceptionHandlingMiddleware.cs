using System.Net;
using System.Text.Json;
using Portfolio.Application.Exceptions;

namespace Portfolio.API.Middleware;

public class ExceptionHandlingMiddleware
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);

    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionHandlingMiddleware> _logger;
    private readonly IHostEnvironment _environment;

    public ExceptionHandlingMiddleware(
        RequestDelegate next,
        ILogger<ExceptionHandlingMiddleware> logger,
        IHostEnvironment environment)
    {
        _next = next;
        _logger = logger;
        _environment = environment;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (OperationCanceledException) when (context.RequestAborted.IsCancellationRequested)
        {
            // Client disconnected; nothing to write.
            context.Response.StatusCode = 499;
        }
        catch (Exception ex)
        {
            await HandleAsync(context, ex);
        }
    }

    private async Task HandleAsync(HttpContext context, Exception ex)
    {
        IDictionary<string, string[]>? errors = null;

        var (status, message) = ex switch
        {
            UnauthorizedException => (HttpStatusCode.Unauthorized, ex.Message),
            NotFoundException => (HttpStatusCode.NotFound, ex.Message),
            ValidationException ve => (HttpStatusCode.BadRequest, ve.Message),
            _ => (HttpStatusCode.InternalServerError, "An unexpected error occurred.")
        };

        if (ex is ValidationException validation)
            errors = validation.Errors;

        if (status == HttpStatusCode.InternalServerError)
        {
            _logger.LogError(ex, "Unhandled exception");
            if (_environment.IsDevelopment())
                errors = new Dictionary<string, string[]> { ["exception"] = new[] { ex.ToString() } };
        }

        if (context.Response.HasStarted)
            return;

        context.Response.Clear();
        context.Response.StatusCode = (int)status;
        context.Response.ContentType = "application/json";

        var body = new
        {
            statusCode = (int)status,
            message,
            errors = errors ?? new Dictionary<string, string[]>()
        };

        await context.Response.WriteAsync(JsonSerializer.Serialize(body, JsonOptions));
    }
}
