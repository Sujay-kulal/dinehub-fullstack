using System.Collections.Generic;
using System.Threading.Tasks;
using DineHub.Core.Entities;

namespace DineHub.Core.Interfaces;

public interface IOfferRepository : IRepository<Offer>
{
    Task<Offer?> GetByCodeAsync(string code);
    Task<IEnumerable<Offer>> GetActiveOffersAsync();
}
