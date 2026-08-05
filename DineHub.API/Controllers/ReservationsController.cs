using System.Threading.Tasks;
using DineHub.Core.Entities;
using DineHub.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System;

namespace DineHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ReservationsController : ControllerBase
{
    private readonly IReservationRepository _repo;

    public ReservationsController(IReservationRepository repo)
    {
        _repo = repo;
    }

    [HttpGet("my")]
    public async Task<IActionResult> GetMyReservations()
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
        return Ok(await _repo.GetReservationsByUserIdAsync(userId));
    }

    [HttpPost]
    public async Task<IActionResult> CreateReservation([FromBody] Reservation reservation)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
        reservation.UserId = userId;
        reservation.CreatedAt = DateTime.UtcNow;
        reservation.Status = "Confirmed";
        
        await _repo.AddAsync(reservation);
        return Ok(reservation);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> CancelReservation(int id)
    {
        var res = await _repo.GetByIdAsync(id);
        if (res == null) return NotFound();

        res.Status = "Cancelled";
        await _repo.UpdateAsync(res);
        return NoContent();
    }
}
