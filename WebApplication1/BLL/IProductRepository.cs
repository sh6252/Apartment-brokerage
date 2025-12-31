using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using DTO;
namespace BLL
{
    public interface IProductRepository
    {
        void AddProduct(ProductDTO p);
        ProductDTO GetProductById(int id);
        List<ProductDTO> GetProductByUserId(int id);
        void UpdateProduct(ProductDTO p);
        List<ProductDTO> GetProductByCity(string city);
        void DeleteProduct(ProductDTO p);
        List<ProductDTO> GetAllProduct();
    }
}
