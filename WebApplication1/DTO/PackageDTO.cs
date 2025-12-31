using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class PackageDTO
    {
        public int Id { get; set; }
        public int ToTime { get; set; }
        public double Price { get; set; }
        public string Description { get; set; }
    }
}
