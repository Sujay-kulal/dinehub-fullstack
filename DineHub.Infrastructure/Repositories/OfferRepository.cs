using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using DineHub.Core.Entities;
using DineHub.Core.Interfaces;
using DineHub.Infrastructure.Data;

namespace DineHub.Infrastructure.Repositories;

public class OfferRepository : Repository<Offer>, IOfferRepository
{
    public OfferRepository(DineHubDbContext context) : base(context) { }

    public async Task<Offer?> GetByCodeAsync(string code)
    {
        return await _context.Offers.FirstOrDefaultAsync(o => o.Code.ToLower() == code.ToLower() && o.IsActive);
    }

    public async Task<IEnumerable<Offer>> GetActiveOffersAsync()
    {
        return await _context.Offers.Where(o => o.IsActive).ToListAsync();
    }
}
