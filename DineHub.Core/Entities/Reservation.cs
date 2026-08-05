using System;

namespace DineHub.Core.Entities;

public class Reservation
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public User? User { get; set; }

    public int RestaurantId { get; set; }
    public Restaurant? Restaurant { get; set; }

    public DateTime ReservationDate { get; set; }
    public string TimeSlot { get; set; } = string.Empty;
    public int PartySize { get; set; }
    public string SpecialRequests { get; set; } = string.Empty;
    public string Status { get; set; } = "Confirmed"; // Confirmed, Cancelled
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
