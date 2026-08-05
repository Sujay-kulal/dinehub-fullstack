using System.Threading.Tasks;
using DineHub.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DineHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RestaurantsController : ControllerBase
{
    private readonly IRestaurantRepository _repo;

    public RestaurantsController(IRestaurantRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public async Task<IActionResult> GetRestaurants()
    {
        return Ok(await _repo.GetAllAsync());
    }

    [HttpGet("featured")]
    public async Task<IActionResult> GetFeatured()
    {
        return Ok(await _repo.GetFeaturedAsync());
    }

    [HttpGet("search")]
    public async Task<IActionResult> Search([FromQuery] string q)
    {
        return Ok(await _repo.SearchAsync(q));
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var restaurant = await _repo.GetWithMenuAndReviewsAsync(id);
        if (restaurant == null) return NotFound();
        return Ok(restaurant);
    }
    
    [HttpGet("{id}/menu")]
    public async Task<IActionResult> GetMenu(int id)
    {
        var restaurant = await _repo.GetWithMenuAndReviewsAsync(id);
        if (restaurant == null) return NotFound();
        return Ok(restaurant.MenuItems);
    }
}
