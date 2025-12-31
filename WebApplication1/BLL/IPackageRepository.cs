using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using DTO;

namespace BLL
{
    public interface IPackageRepository
    {
        void AddPeckage(PackageDTO p);
        PackageDTO GetPeckageById(int id);
        void UpdatePeckage(PackageDTO p);
        void DeletePeckage(PackageDTO p);
        List<PackageDTO> GetAllPeckage();
    }
}
