using Microsoft.EntityFrameworkCore;
using DineHub.Core.Entities;

namespace DineHub.Infrastructure.Data;

public class DineHubDbContext : DbContext
{
    public DineHubDbContext(DbContextOptions<DineHubDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Restaurant> Restaurants => Set<Restaurant>();
    public DbSet<MenuItem> MenuItems => Set<MenuItem>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<Reservation> Reservations => Set<Reservation>();
    public DbSet<Review> Reviews => Set<Review>();
    public DbSet<Offer> Offers => Set<Offer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        // Define precise types/relationships if necessary
        modelBuilder.Entity<Order>()
            .Property(o => o.TotalAmount)
            .HasColumnType("decimal(18,2)");
            
        modelBuilder.Entity<OrderItem>()
            .Property(o => o.UnitPrice)
            .HasColumnType("decimal(18,2)");

        modelBuilder.Entity<MenuItem>()
            .Property(m => m.Price)
            .HasColumnType("decimal(18,2)");

        modelBuilder.Entity<Restaurant>()
            .Property(r => r.Rating)
            .HasColumnType("decimal(4,2)");

        modelBuilder.Entity<Offer>()
            .Property(o => o.DiscountPercentage)
            .HasColumnType("decimal(5,2)");
    }
}
