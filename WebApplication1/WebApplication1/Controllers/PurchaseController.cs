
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
    public class PurchaseController : ControllerBase
    {
        private IPurchaseRepository purchaseRepository;

        public PurchaseController(IPurchaseRepository purchaseRepository)
        {
            this.purchaseRepository = purchaseRepository;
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
            PurchaseDTO p = purchaseRepository.GetPurchaseById(id);
            if (p == null)
                return NotFound("purchase not found");//404 המוצר לא קיים
            return Ok(p);//סטטוס 200
        }


        [HttpGet("getAllPurchase")]
        public IActionResult GetAllPurchase()
        {
            return Ok(purchaseRepository.GetAllPurchase());
        }

        [HttpGet("getByUser/{id}")]
        public IActionResult GetByUser(int id)
        {
            return Ok(purchaseRepository.GetPurchasesByUserId(id));
        }
        //-------HttpPost-------------


        [HttpPost("add")]
        public ActionResult<Purchase> AddPurchase(PurchaseDTO p)
        {
            if (p == null || !ModelState.IsValid)
            {
                //מחזירים 400 - בקשה שאינה תקינה
                return BadRequest(ModelState);
            }
            PurchaseDTO p1 = purchaseRepository.GetPurchaseById(p.Id);
            if (p1 != null)
                return Conflict();
            purchaseRepository.AddPurchase(p);

            //צריך להחזיר קוד 201 שההוספה הצליחה
            return CreatedAtAction(nameof(AddPurchase), new { id = p.Id }, p);
        }
       
        //HttpPut
        //עדכון
        [HttpPut("update/{id}")]
        public IActionResult Update(int id,PurchaseDTO p)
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
            purchaseRepository.UpdatePurchase(p);
            return Ok(p);
        }
        //---HttpDelete
        [HttpDelete("delete/{id}")]
        public IActionResult Delete(int id)
        {
            PurchaseDTO p = purchaseRepository.GetPurchaseById(id);
            if (p == null)
                return NotFound("no purchase for delete");
            purchaseRepository.DeletePurchase(p);
            return NoContent();
        }
    }
}

