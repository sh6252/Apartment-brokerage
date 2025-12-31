using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;
using DAL;
using DTO;
using Microsoft.EntityFrameworkCore;

namespace BLL
{
    public class PurchaseRepository : IPurchaseRepository
    {
        private Home home;
        private IMapper mapper;
        public PurchaseRepository(Home home,IMapper mapper)
        {
            this.home = home;
            this.mapper = mapper;
        }
        public void AddPurchase(PurchaseDTO p)
        {
            home.Purchases.Add(mapper.Map<Purchase>(p));
            home.SaveChanges();
        }

        public void DeletePurchase(PurchaseDTO p)
        {
            home.Purchases.AsNoTracking().ToList().Remove(mapper.Map<Purchase>(p));
            home.SaveChanges();
        }

        public List<PurchaseDTO> GetAllPurchase()
        {
            return mapper.Map<List<PurchaseDTO>>( home.Purchases.ToList());
        }

        public PurchaseDTO GetPurchaseById(int id)
        {
            PurchaseDTO p= mapper.Map<PurchaseDTO>(home.Purchases.Find(id));
          
            return p; 
        }

        public List<PurchaseDTO> GetPurchasesByUserId(int userId)
        {
            return mapper.Map < List < PurchaseDTO >> (home.Purchases.Where(x => x.UserId == userId).ToList());
        }

        public void UpdatePurchase(PurchaseDTO p)
        {
            home.Purchases.Update(mapper.Map<Purchase>(p));
            home.SaveChanges();
        }
    }
}
