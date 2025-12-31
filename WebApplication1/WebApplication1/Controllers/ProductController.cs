using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;
using DTO;
using AutoMapper;

namespace WebApplication1.Controllers
    {

        [Route("api/[controller]")]
        [ApiController]
        [EnableCors]
        public class ProductController : ControllerBase
        {
            private IProductRepository productRepository;
            private IMapper mapper;
            public ProductController(IProductRepository productRepository,IMapper mapper)
            {
                this.productRepository = productRepository;
                this.mapper = mapper;
            }

            //יש 4 סוגים של פונקציות - אקשנים
            //HttpGet-לקבל
            //HttpPut-לעדכן
            //HttpPost-להוסיף
            //HttpDelete-למחוק

            //כל אקשן יכול להחזיר אחד משלושה סוגים
            //1.טיפוס רגיל / void
            //ב-2 הסוגים הבאים אפשר לטפל גם בסטטוס התשובה המוחזרת
            //2.IActionResult
            //3.ActionResult<T> - אותו דבר כמו הדרך השניה רק מציינים את הסוג

            //----------HttpGet---------------
            [HttpGet("getById/{id}")]
            public IActionResult GetById(int id)
            {
                ProductDTO p = productRepository.GetProductById(id);
                if (p == null)
                    return NotFound("apartment not found");//404 המוצר לא קיים
                return Ok(p);//סטטוס 200
            }
            [HttpGet("getByCity/{city}")]
            public IActionResult GetByCity(string city)
            {
                List<ProductDTO> p = productRepository.GetProductByCity(city);
                if (p == null)
                    return NotFound("there are no apartments in this city");//404 המוצר לא קיים
                return Ok(p);//סטטוס 200
            }
        [HttpGet("getByUserId/{id}")]
        public IActionResult GetByUserId(int id)
        {
            List<ProductDTO> p = productRepository.GetProductByUserId(id);
            if (p == null)
                return NotFound("this user didnt have apartments");//404 המוצר לא קיים
            return Ok(p);//סטטוס 200
        }
        [HttpGet("")]
            public IActionResult GetAllProducts()
            {
                return Ok(productRepository.GetAllProduct());
            }
            //-------HttpPost-------------
            [HttpPost("add")]
            public ActionResult<ProductDTO> AddProduct([FromForm] ProductDTO p)
            {
                if (p == null || !ModelState.IsValid)
                {
                    //מחזירים 400 - בקשה שאינה תקינה
                    return BadRequest(ModelState);
                }
                
            var path = Path.Combine(Environment.CurrentDirectory, "Images\\",p.ImageFile.FileName);
            //שמירת הקובץ בשרת
            using(FileStream fs=new FileStream(path, FileMode.Create))
            {
                p.ImageFile.CopyTo(fs);
                fs.Close();
            }
            p.Image = path.ToString();
                ProductDTO p1 = productRepository.GetProductById(p.Id);
                if (p1 != null)
                    return Conflict();
                productRepository.AddProduct(p);
                //צריך להחזיר קוד 201 שההוספה הצליחה
                return CreatedAtAction(nameof(AddProduct), new { id = p.Id }, p);
            }

            //HttpPut
            //עדכון
            [HttpPut("update/{id}")]
            public IActionResult Update(int id, [FromForm] ProductDTO p)
            {
                if (p == null || !ModelState.IsValid)
                {
                    //מחזירים 400 - בקשה שאינה תקינה
                    return BadRequest(ModelState);
                }
                if (id != p.Id)
                {
                    return Conflict();
                }
            var path = Path.Combine(Environment.CurrentDirectory, "Images\\", p.ImageFile.FileName);
            using (FileStream fs = new FileStream(path, FileMode.Create))
            {
                p.ImageFile.CopyTo(fs);
                fs.Close();
            }
            p.Image = path.ToString();
            productRepository.UpdateProduct(p);
            return Ok(p);
            }
            //---HttpDelete
            [HttpDelete("delete/{id}")]
            public IActionResult Delete(int id)
            {
                ProductDTO p = productRepository.GetProductById(id);
                if (p == null)
                    return NotFound("no apartment for delete");
                productRepository.DeleteProduct(p);
                return NoContent();
            }
        }
    }



