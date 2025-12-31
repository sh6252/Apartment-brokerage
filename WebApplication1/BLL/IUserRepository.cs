using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using DTO;

namespace BLL
{
    public interface IUserRepository
    {
        void AddUser(User u);
        UserDTO GetUserById(int id);
        void UpdateUser(User u);
        UserDTO GetUserByName(string name);
        UserDTO GetByEmail(string email);
        void DeleteUser(UserDTO u); 
        List<UserDTO> GetAllUsers();
        UserDTO2 checkIsUser(string email,string password);
    }
}
