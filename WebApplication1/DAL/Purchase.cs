using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace DAL
{
    public class Purchase
    {
        public int Id { get; set; }
       
        public DateTime BuyDate { get; set; }
       
        public int UserId { get; set; }
        public virtual User User { get; set; }
        public int PackageId { get; set; }
        public virtual Package Package { get; set; }
    }
}
