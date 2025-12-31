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
    public class ProductRepository:IProductRepository
    {
        private Home home;
        private IMapper mapper;
        public ProductRepository(Home home, IMapper mapper)
        {
            this.home = home;
            this.mapper = mapper;
        }

        public void AddProduct(ProductDTO p)
        {
           home.Products.Add(mapper.Map<Product>(p));
            home.SaveChanges(); 
        }

        public void DeleteProduct(ProductDTO p)
        {
            Product p1 = home.Products.Find(p.Id);
            home.Products.AsNoTracking().ToList().Remove(p1);
            home.SaveChanges();
        }

        public List<ProductDTO> GetAllProduct()
        {
            return mapper.Map<List<ProductDTO>>(home.Products.ToList());
        }

        public ProductDTO GetProductById(int id)
        {
            return mapper.Map<ProductDTO>(home.Products.Find(id));
        }

        public List<ProductDTO> GetProductByCity(string city)
        {
            return mapper.Map <List<ProductDTO>> (home.Products.Where(x => x.City == city).ToList());
        }

        public void UpdateProduct(ProductDTO p)
        {
            home.Products.Update(mapper.Map<Product>(p));
            home.SaveChanges();
        }

        public List<ProductDTO> GetProductByUserId(int id)
        {
           return mapper.Map<List<ProductDTO>>(home.Products.Where(x => x.UserId == id).ToList());
        }
    }
}
