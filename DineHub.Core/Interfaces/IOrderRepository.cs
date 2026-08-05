using System.Collections.Generic;
using System.Threading.Tasks;
using DineHub.Core.Entities;

namespace DineHub.Core.Interfaces;

public interface IOrderRepository : IRepository<Order>
{
    Task<IEnumerable<Order>> GetOrdersByUserIdAsync(int userId);
    Task<Order?> GetOrderWithItemsAsync(int id);
}
