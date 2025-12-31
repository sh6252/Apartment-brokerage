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
    public class PackageRepository : IPackageRepository
    {
        private Home home;
        private IMapper mapper;
        public PackageRepository(Home home,IMapper mapper)
        {
            this.home = home;
            this.mapper = mapper;
        }

        public void AddPeckage(PackageDTO p)
        {
            home.Packages.Add(mapper.Map<Package>(p));
            home.SaveChanges();
        }

        public void DeletePeckage(PackageDTO p)
        {
            home.Packages.AsNoTracking().ToList().Remove(mapper.Map<Package>(p));
            home.SaveChanges();
        }

        public List<PackageDTO> GetAllPeckage()
        {
            return mapper.Map<List<PackageDTO>>(home.Packages.ToList());
        }

        public PackageDTO GetPeckageById(int id)
        {
            Package p = home.Packages.Find(id);
            return mapper.Map<PackageDTO>(p);
        }

       

        public void UpdatePeckage(PackageDTO p)
        {
            home.Packages.Update(mapper.Map<Package>(p));
            home.SaveChanges();
        }
    }
}
