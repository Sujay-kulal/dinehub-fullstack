using System.Collections.Generic;
using System.Threading.Tasks;
using DineHub.Core.Entities;

namespace DineHub.Core.Interfaces;

public interface IRestaurantRepository : IRepository<Restaurant>
{
    Task<IEnumerable<Restaurant>> SearchAsync(string query);
    Task<IEnumerable<Restaurant>> GetFeaturedAsync();
    Task<Restaurant?> GetWithMenuAndReviewsAsync(int id);
}
