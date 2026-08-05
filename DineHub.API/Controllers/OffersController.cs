using System.Threading.Tasks;
using DineHub.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DineHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OffersController : ControllerBase
{
    private readonly IOfferRepository _repo;

    public OffersController(IOfferRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public async Task<IActionResult> GetOffers()
    {
        return Ok(await _repo.GetActiveOffersAsync());
    }

    public class ApplyOfferRequest { public string Code { get; set; } = string.Empty; public int OrderId { get; set; } }

    [HttpPost("apply")]
    public async Task<IActionResult> ApplyOffer([FromBody] ApplyOfferRequest req)
    {
        var offer = await _repo.GetByCodeAsync(req.Code);
        if (offer == null) return BadRequest(new { message = "Invalid or expired offer code." });
        
        return Ok(offer);
    }
}
