using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using DineHub.Core.Entities;
using DineHub.Core.Interfaces;
using DineHub.Infrastructure.Data;

namespace DineHub.Infrastructure.Repositories;

public class UserRepository : Repository<User>, IUserRepository
{
    public UserRepository(DineHubDbContext context) : base(context) { }

    public async Task<User?> GetByEmailAsync(string email)
    {
        return await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
    }
}
