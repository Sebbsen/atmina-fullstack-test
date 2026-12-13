using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Backend.Data;
using Microsoft.AspNetCore.Identity.Data;
using System.ComponentModel.DataAnnotations;

namespace Backend.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(SignInManager<ApplicationUser> signInManager) : ControllerBase
{
    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout([FromBody] JsonElement body)
    {
        await signInManager.SignOutAsync();
        return NoContent();
    }

    [AllowAnonymous]
    [HttpPost("register")]
    public async Task<IActionResult> Register(
        [FromBody] RegisterWithNameRequest request,
        [FromServices] UserManager<ApplicationUser> userManager)
    {
        var user = new ApplicationUser
        {
            Name = request.Name.Trim(),
            Email = request.Email,
            UserName = request.Email
        };

        var result = await userManager.CreateAsync(user, request.Password); // user wird erstellt
        if (result.Succeeded)
        {
            return Ok();
        }

        foreach (var error in result.Errors)
        {
            ModelState.AddModelError(error.Code, error.Description);
        }

        return ValidationProblem(ModelState); // wenn es Fehler gibt, werden die hier zurückgegeben
    }

    [Authorize]
    [HttpGet("userdata")]
    public async Task<IActionResult> Userdata(
        [FromServices] UserManager<ApplicationUser> userManager)
    {
        var user = await userManager.GetUserAsync(User);

        if (user is null)
            return Unauthorized();

        var userdata = new
        {
           name = user.Name,
           email = user.Email
        };

        return Ok(userdata);
    }

}

public sealed record RegisterWithNameRequest(
    [Required] string Name,
    [Required, EmailAddress] string Email,
    [Required] string Password);
