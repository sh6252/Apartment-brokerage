using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using DTO;

namespace BLL
{
    public interface IPurchaseRepository
    {
        void AddPurchase(PurchaseDTO p);
        PurchaseDTO GetPurchaseById(int id);
        void UpdatePurchase(PurchaseDTO p);
        void DeletePurchase(PurchaseDTO p);
        List<PurchaseDTO> GetAllPurchase();
        List<PurchaseDTO> GetPurchasesByUserId(int userId);
    }
}
