using System.Threading.Tasks;
using DineHub.Core.Entities;

namespace DineHub.Core.Interfaces;

public interface IUserRepository : IRepository<User>
{
    Task<User?> GetByEmailAsync(string email);
}
