using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;
using DAL;
using DTO;

namespace BLL.cast
{
    public class MappingProfile:Profile

    {
        public MappingProfile()
        {

            CreateMap<Product, ProductDTO>()            
            .ForMember(dest => dest.Image, opt => opt.MapFrom(src => Convert.ToBase64String(ConvertToBytes(src.Image))));
            CreateMap<ProductDTO, Product>();
            CreateMap<User, UserDTO2>().ReverseMap()
            .ForMember(dest => dest.Email,
                source => source.MapFrom(source => source.Email))
            .ForMember(dest => dest.Password,
                source => source.MapFrom(source => source.Password));
            CreateMap<User, UserDTO>().ReverseMap();
            CreateMap<Package,PackageDTO>().ReverseMap();
            CreateMap<Purchase,PurchaseDTO>().ReverseMap();
           
        }
        public byte[]? ConvertToBytes(string path)
        {
            if (path == null)
                return null;
            return File.ReadAllBytes(path);
        }
    }
}
