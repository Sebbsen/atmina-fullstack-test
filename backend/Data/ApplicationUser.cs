using Microsoft.AspNetCore.Identity;

namespace Backend.Data;

public class ApplicationUser : IdentityUser
{
    public string Name { get; set; }
}