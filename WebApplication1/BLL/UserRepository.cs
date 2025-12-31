using AutoMapper;
using DAL;
using DTO;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BLL
{
    public class UserRepository : IUserRepository
    {
        private Home home;
        private IMapper mapper;

        public UserRepository(Home home, IMapper mapper)
        {
            this.home = home;
            this.mapper = mapper;
        }
        public void AddUser(User u)
        {
            home.Users.Add(u);
            home.SaveChanges();
        }
        public void DeleteUser(UserDTO u)
        {
            home.Users.AsNoTracking().ToList().Remove(mapper.Map<User>(u));
            home.SaveChanges();
        }

        public UserDTO GetUserById(int id)
        {
            User u = home.Users.Find(id);
            return mapper.Map<UserDTO>(u);
        }

        public void UpdateUser(User u)
        {
            home.Users.Update(u);
            home.SaveChanges();
        }

        public UserDTO GetUserByName(string name)
        {
            return mapper.Map<UserDTO>(home.Users.Where(x => x.Name == name));
        }

        public List<UserDTO> GetAllUsers()
        {
            return mapper.Map<List<UserDTO>>(home.Users.ToList());
        }

        public UserDTO GetByEmail(string email)
        {
            return mapper.Map<UserDTO>(home.Users.Where(x => x.Email == email).FirstOrDefault());
        }

       
        public UserDTO2 checkIsUser(string email, string password)
        {
            return mapper.Map<UserDTO2>(home.Users.FirstOrDefault(x => x.Email == email && x.Password == password));
        }
    }
}
