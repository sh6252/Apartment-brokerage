using Microsoft.AspNetCore.Mvc;
using BLL;
using DAL;
using DTO;
using Microsoft.AspNetCore.Cors;

namespace WebApplication1.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    [EnableCors]
    public class UserController : ControllerBase
    {
        private IUserRepository userRepository;

        public UserController(IUserRepository userRepository)
        {
            this.userRepository = userRepository;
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
            UserDTO u = userRepository.GetUserById(id);
            if (u == null)
                return NotFound("user not found");//404 המוצר לא קיים
            return Ok(u);//סטטוס 200
        }
        [HttpGet("getByName/{name}")]
        public IActionResult GetByName(string name)
        {
            UserDTO u=userRepository.GetUserByName(name);
            if (u == null)
                return NotFound("user not found");//404 המוצר לא קיים
            return Ok(u);//סטטוס 200
        }
        [HttpGet("getAllUsers")]
        public IActionResult GetAllUsers()
        {
            return Ok(userRepository.GetAllUsers());
        }
        [HttpGet("getByEmail/{email}")]
        public IActionResult GetByEmail(string email)
        {
            UserDTO u=userRepository.GetByEmail(email);
            if (u == null)
                return NotFound("user not found");//404 המוצר לא קיים
            return Ok(u);
        }
        //-------HttpPost-------------
        [HttpPost("validate")]
        public IActionResult ValidateUser(UserDTO2 u1)
        {
            UserDTO2 u = userRepository.checkIsUser(u1.Email, u1.Password);
            if (u == null)
                return NotFound("user not found");
            return Ok(u);
        }
        [HttpPost("add")]
        public ActionResult<User> AddUser(User u)
        {
            if (u == null || !ModelState.IsValid)
            {
                //מחזירים 400 - בקשה שאינה תקינה
                return BadRequest(ModelState);
            }
            UserDTO u1 = userRepository.GetUserById(u.Id);
            if (u1 != null)
                return Conflict();
            userRepository.AddUser(u);

            //צריך להחזיר קוד 201 שההוספה הצליחה
            return CreatedAtAction(nameof(AddUser), new { id = u.Id }, u);
        }
        

        //HttpPut
        //עדכון
        [HttpPut("update/{id}")]
        public IActionResult Update(int id, User u)
        {
            if (u == null || !ModelState.IsValid)
            {
                //מחזירים 400 - בקשה שאינה תקינה
                return BadRequest(ModelState);
            }
            if (id != u.Id)
            {
                return Conflict();
            }
           userRepository.UpdateUser(u);
            return Ok(u);
        }
        //---HttpDelete
        [HttpDelete("delete/{id}")]
        public IActionResult Delete(int id)
        {
            UserDTO u = userRepository.GetUserById(id);
            if (u == null)
                return NotFound("no user for delete");
            userRepository.DeleteUser(u);
            return NoContent();
        }
    }
}
