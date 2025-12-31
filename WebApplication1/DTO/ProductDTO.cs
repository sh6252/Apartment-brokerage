using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class ProductDTO
    {
        public int Id { get; set; }
        public int Cost { get; set; }
        public string? Description { get; set; }
        public string? City { get; set; }
        public IFormFile? ImageFile { get; set; }
        public string? Image { get; set; }
        public DateTime? Published { get; set; }
        public int UserId { get; set; } 
        public string? userPhone { get; set; }
        public string? userEmail { get; set; }
    }
}
