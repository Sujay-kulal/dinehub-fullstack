using System.Linq;
using System.Threading.Tasks;
using DineHub.Core.Entities;
using DineHub.Infrastructure.Data;

namespace DineHub.Infrastructure.Data;

public static class DatabaseSeeder
{
    public static async Task SeedAsync(DineHubDbContext context)
    {
        await context.Database.EnsureCreatedAsync();

        if (!context.Restaurants.Any())
        {
            var r1 = new Restaurant { Name = "Spice Symphony", Cuisine = "Indian", Rating = 4.8m, ReviewCount = 342, IsFeatured = true, ImageUrl = "/assets/images/restaurant_1.jpg", PriceRange = "₹₹", Address = "Indiranagar, Bangalore" };
            var r2 = new Restaurant { Name = "Bella Italia", Cuisine = "Italian", Rating = 4.6m, ReviewCount = 210, IsFeatured = true, ImageUrl = "/assets/images/restaurant_2.jpg", PriceRange = "₹₹₹", Address = "Koramangala, Bangalore" };
            
            await context.Restaurants.AddRangeAsync(r1, r2);
            await context.SaveChangesAsync();

            var m1 = new MenuItem { Name = "Butter Chicken", Price = 350, Category = "Mains", RestaurantId = r1.Id, IsVegetarian = false, ImageUrl = "/assets/images/hero_food_bg.jpg" };
            var m2 = new MenuItem { Name = "Paneer Tikka", Price = 280, Category = "Starters", RestaurantId = r1.Id, IsVegetarian = true, ImageUrl = "/assets/images/hero_food_bg.jpg" };
            var m3 = new MenuItem { Name = "Margherita Pizza", Price = 450, Category = "Pizza", RestaurantId = r2.Id, IsVegetarian = true, ImageUrl = "/assets/images/hero_food_bg.jpg" };
            
            await context.MenuItems.AddRangeAsync(m1, m2, m3);
            await context.SaveChangesAsync();
        }

        if (!context.Offers.Any())
        {
            await context.Offers.AddRangeAsync(
                new Offer { Code = "DINE20", Title = "20% off first order", DiscountPercentage = 20, IsActive = true, ExpiryDate = System.DateTime.UtcNow.AddDays(30) },
                new Offer { Code = "LUNCH30", Title = "30% off lunch", DiscountPercentage = 30, IsActive = true, ExpiryDate = System.DateTime.UtcNow.AddDays(30) }
            );
            await context.SaveChangesAsync();
        }
    }
}
