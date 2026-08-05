using System.Threading.Tasks;
using DineHub.Application.DTOs;
using DineHub.Application.Interfaces;
using DineHub.Core.Entities;
using DineHub.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DineHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IUserRepository _userRepo;
    private readonly ITokenService _tokenService;

    public AuthController(IUserRepository userRepo, ITokenService tokenService)
    {
        _userRepo = userRepo;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        var user = await _userRepo.GetByEmailAsync(req.Email);
        if (user == null || user.PasswordHash != req.Password) // Plaintext for demo, in reality use hasher
            return Unauthorized(new { message = "Invalid email or password" });

        var token = _tokenService.GenerateToken(user);
        return Ok(new AuthResponse { Token = token, Name = user.Name, Email = user.Email, Role = user.Role });
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest req)
    {
        if (await _userRepo.GetByEmailAsync(req.Email) != null)
            return BadRequest(new { message = "Email already exists" });

        var user = new User
        {
            Name = req.Name,
            Email = req.Email,
            PasswordHash = req.Password, // Demo only
            Role = req.Role
        };

        await _userRepo.AddAsync(user);
        var token = _tokenService.GenerateToken(user);

        return Ok(new AuthResponse { Token = token, Name = user.Name, Email = user.Email, Role = user.Role });
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetCurrentUser()
    {
        var email = User.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value;
        if (email == null) return Unauthorized();

        var user = await _userRepo.GetByEmailAsync(email);
        if (user == null) return NotFound();

        return Ok(new { user.Name, user.Email, user.Role });
    }
}
