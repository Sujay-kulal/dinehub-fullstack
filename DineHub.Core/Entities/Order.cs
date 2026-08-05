using System;
using System.Collections.Generic;

namespace DineHub.Core.Entities;

public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public User? User { get; set; }

    public int RestaurantId { get; set; }
    public Restaurant? Restaurant { get; set; }

    public decimal TotalAmount { get; set; }
    public string Status { get; set; } = "Pending"; // Pending, Preparing, OutForDelivery, Delivered, Cancelled
    public DateTime OrderDate { get; set; } = DateTime.UtcNow;

    public string DeliveryAddress { get; set; } = string.Empty;
    
    public ICollection<OrderItem> Items { get; set; } = new List<OrderItem>();
}
