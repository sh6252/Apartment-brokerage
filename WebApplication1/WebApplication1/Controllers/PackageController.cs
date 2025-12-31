
using Microsoft.AspNetCore.Mvc;
using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;
using DTO;

namespace WebApplication1.Controllers
    
{
        [Route("api/[controller]")]
    [ApiController]
    [EnableCors]
        public class PackageController : ControllerBase
        {
            private IPackageRepository PackageRepository;

            public PackageController(IPackageRepository PackageRepository)
            {
                this.PackageRepository = PackageRepository;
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
                PackageDTO p = PackageRepository.GetPeckageById(id);
                if (p == null)
                    return NotFound("Package not found");//404 המוצר לא קיים
                return Ok(p);//סטטוס 200
            }
            
            
            [HttpGet("")]
            public IActionResult GetAllPackage()
            {
                return Ok(PackageRepository.GetAllPeckage());
            }
            //-------HttpPost-------------

     
            [HttpPost("add")]
            public ActionResult<PackageDTO> AddPackage(PackageDTO p)
            {
                if (p == null || !ModelState.IsValid)
                {
                    //מחזירים 400 - בקשה שאינה תקינה
                    return BadRequest(ModelState);
                }
                PackageDTO p1 = PackageRepository.GetPeckageById(p.Id);
                if (p1 != null)
                    return Conflict();
                PackageRepository.AddPeckage(p);

                //צריך להחזיר קוד 201 שההוספה הצליחה
                return CreatedAtAction(nameof(AddPackage), new { id = p.Id }, p);
            }

            //HttpPut
            //עדכון
            [HttpPut("update/{id}")]
            public IActionResult Update(int id, PackageDTO p)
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
            PackageRepository.UpdatePeckage(p);
                return Ok(p);
            }
            //---HttpDelete
            [HttpDelete("delete/{id}")]
            public IActionResult Delete(int id)
            {
            PackageDTO p = PackageRepository.GetPeckageById(id);
                if (p == null)
                    return NotFound("no Package for delete");
                PackageRepository.DeletePeckage(p);
                return NoContent();
            }
        }
    }