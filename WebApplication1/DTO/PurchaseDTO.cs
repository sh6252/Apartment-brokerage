using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class PurchaseDTO
    {
        public int Id { get; set; }
        public DateTime BuyDate { get; set; }
        public int UserId { get; set; }
        public int PackageId { get; set; }
       
    }
}
