using System;
using System.Collections.Generic;

namespace DineHub.Core.Entities;

public class Restaurant
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Cuisine { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public decimal Rating { get; set; }
    public int ReviewCount { get; set; }
    public string PriceRange { get; set; } = string.Empty; // e.g. "₹₹"
    public string OpeningHours { get; set; } = string.Empty;
    public bool IsFeatured { get; set; }
    
    // Owner
    public int? OwnerId { get; set; }
    public User? Owner { get; set; }

    public ICollection<MenuItem> MenuItems { get; set; } = new List<MenuItem>();
    public ICollection<Review> Reviews { get; set; } = new List<Review>();
}
