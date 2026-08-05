using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using DineHub.Core.Entities;
using DineHub.Core.Interfaces;
using DineHub.Infrastructure.Data;

namespace DineHub.Infrastructure.Repositories;

public class ReservationRepository : Repository<Reservation>, IReservationRepository
{
    public ReservationRepository(DineHubDbContext context) : base(context) { }

    public async Task<IEnumerable<Reservation>> GetReservationsByUserIdAsync(int userId)
    {
        return await _context.Reservations
            .Include(r => r.Restaurant)
            .Where(r => r.UserId == userId)
            .OrderByDescending(r => r.ReservationDate)
            .ToListAsync();
    }
}
