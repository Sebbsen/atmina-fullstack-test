using Backend.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Postgres")
    ?? throw new InvalidOperationException("ConnectionStrings:Postgres fehlt.");

builder.Services.AddDbContext<AppDbContext>(
    options => options.UseNpgsql(connectionString));

builder.Services.AddAuthorization();
builder.Services.AddIdentityApiEndpoints<ApplicationUser>() // use custom ApplicationUser with name field
    .AddEntityFrameworkStores<AppDbContext>();

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddControllers();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json", "Backend API v1");
    });
}
else
{
    app.UseHttpsRedirection();
}

app.MapControllers();

app.MapGroup("/api/auth").MapIdentityApi<ApplicationUser>()
    .Add(endpoint =>
    {
        if (endpoint is RouteEndpointBuilder route &&
            route.RoutePattern.RawText?.Trim('/') == "api/auth/register")
        {
            endpoint.Metadata.Add(new SuppressMatchingMetadata()); // lässt ASP.NET Core die Route übenrspringen, damit er meine custom nimmt
            endpoint.Metadata.Add(new ExcludeFromDescriptionAttribute()); // blendet es auch Swagger & OpenAPI aus
        }
    });

app.Run();
