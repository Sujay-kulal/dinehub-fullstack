using DineHub.Core.Entities;

namespace DineHub.Application.Interfaces;

public interface ITokenService
{
    string GenerateToken(User user);
}
