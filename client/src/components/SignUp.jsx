import { useState } from 'react';
import * as yup from 'yup'
import './Auth.css';
import './body.css'
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUser } from '../features/users/userSlice';

const schema = yup.object().shape({
    email: yup
        .string()
        .required("יש להזין מייל")
        .email('מייל לא תקין'),
    password: yup.string()
        .required("יש להזין סיסמה")
        .matches(/^[A-Za-z\d]{6,}$/, "סיסמא חייבת להכיל 6 תווים עם לפחות תו אחת ולפחות ספרה אחת"),
    name: yup.string().required('יש להזין שם משתמש'),
    tz: yup.string().required('יש להזין תעודת זהות'),
    phone: yup.string().required('יש להזין מספר טלפון'),
     password2: yup.string().oneOf(
        [yup.ref("password"), null],
        "אימות הסיסמא נכשל")
});
const SignUp = () => {
    const { state } = useLocation();
    const [email, setEmail] = useState(state?.email);
    const [password, setPassword] = useState(state?.password);
    const [password2, setPassword2] = useState('');
    const [name, setName] = useState('');
    const [tz, setTz] = useState('');
    const [phone, setPhone] = useState('');
    const [status, setStatus] = useState(1);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            await schema.validate({ email, password ,name,tz,phone,password2});
            setErrors({}); 
            dispatch(registerUser({  tz,email, password ,name,phone,status }))
            navigate('/packages');
        } catch (err) {
            const validationErrors = {};
            err.inner.forEach((error) => {
                validationErrors[error.path] = error.message;
                setErrors(validationErrors); 

            });
            setErrors(validationErrors); 

        }
    };

    return (
        <div className='background'>
            <form onSubmit={handleSubmit}>
                <h2>רישום</h2>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="שם משתמש"
                    
                />
                <input
                    type="text"
                    value={tz}
                    onChange={(e) => setTz(e.target.value)}
                    placeholder='תעודת זהות'
                    
                />
                <input
                    type='phone'
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder='טלפון'
                    
                />
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="אימייל"
                    
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="סיסמה"
                    
                />
                <input
                    type="password"
                    value={password2}
                    onChange={(e) => setPassword2(e.target.value)}
                    placeholder="אימות סיסמא"
                    
                />
                <div className="radio">
                    <label>בחר סטטוס:</label>
                    <input type="radio" name="status" value={0} onChange={(e) => setStatus(e.target.value)} />לפרסום
                    <input type="radio" name="status" value={1} onChange={(e) => setStatus(e.target.value)} />לצפייה
                </div>
                <button type="submit">הרשמה</button>
            </form>
        </div>
    );
};

export default SignUp;