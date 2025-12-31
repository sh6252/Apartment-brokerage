using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace DAL
{
    public class Product
    {
        public int Id { get; set; }
        public int Cost { get; set; }
        public string Description { get; set; }
        public string City { get; set; }
        public string? Image { get; set; }
        public DateTime? Published { get; set; }
        public int UserId { get; set; }
        public virtual User? User { get; set; }
    }
}
