using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using DineHub.Core.Entities;
using DineHub.Core.Interfaces;
using DineHub.Infrastructure.Data;

namespace DineHub.Infrastructure.Repositories;

public class RestaurantRepository : Repository<Restaurant>, IRestaurantRepository
{
    public RestaurantRepository(DineHubDbContext context) : base(context) { }

    public async Task<IEnumerable<Restaurant>> SearchAsync(string query)
    {
        return await _context.Restaurants
            .Where(r => r.Name.Contains(query) || r.Cuisine.Contains(query))
            .ToListAsync();
    }

    public async Task<IEnumerable<Restaurant>> GetFeaturedAsync()
    {
        return await _context.Restaurants
            .Where(r => r.IsFeatured)
            .ToListAsync();
    }

    public async Task<Restaurant?> GetWithMenuAndReviewsAsync(int id)
    {
        return await _context.Restaurants
            .Include(r => r.MenuItems)
            .Include(r => r.Reviews)
            .ThenInclude(rev => rev.User)
            .FirstOrDefaultAsync(r => r.Id == id);
    }
}
