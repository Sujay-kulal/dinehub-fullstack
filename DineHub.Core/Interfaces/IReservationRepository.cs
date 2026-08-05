using System.Collections.Generic;
using System.Threading.Tasks;
using DineHub.Core.Entities;

namespace DineHub.Core.Interfaces;

public interface IReservationRepository : IRepository<Reservation>
{
    Task<IEnumerable<Reservation>> GetReservationsByUserIdAsync(int userId);
}
