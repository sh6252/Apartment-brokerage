import { useState, useEffect } from 'react';
import './Auth.css';
import './body.css'
import * as yup from 'yup';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser } from '../features/users/userSlice';
import { useSelector } from 'react-redux';
import { calculateDays } from '../pages/calcDays';

const schema = yup.object().shape({
    email: yup
        .string()
        .required("יש להזין מייל")
        .email('מייל לא תקין'),
    password: yup.string()
        .required("יש להזין סיסמא").matches(/^[A-Za-z\d]{6,}$/, "סיסמא חייבת להכיל 6 תווים עם לפחות תו אחת ולפחות ספרה אחת")
    ,
});

const SignIn = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const { user, error } = useSelector(state => state.users)
    const { purchases } = useSelector(state => state.purchases)
    const { packages } = useSelector(state => state.packages)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { state } = useLocation()
    useEffect(() => {
        if (user) {
            if (user.status == 1) {
                // console.log("purchases", purchases);
                
                if (purchases && purchases.length > 0 && CalcDays() > 0) {
                    navigate('/products');
                }
                else { 
                    navigate('/packages');
                 }
            }
            else
                navigate('/productForm')

        } else {
            if (error)
                navigate('/SignUp', { state: { email: email, password: password } });
        }
    }, [user, error])

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await schema.validate({ email, password });
            setErrors({}); 
            dispatch(loginUser({ email, password }))
        } catch (err) {
            const validationErrors = {};
            if (err.inner) {
                err.inner.forEach((error) => {
                    validationErrors[error.path] = error.message;
                });
            } else if (err.path && err.message) {
                validationErrors[err.path] = err.message;
            }
            setErrors(validationErrors); 
        }
    }

    const CalcDays = () => {
        const lastPurchase = purchases[purchases.length - 1];
        const ammountDays = packages.find(p => p.id === lastPurchase.packageId)?.toTime || 0;
        const days = calculateDays(purchases?.length > 0 ? purchases[purchases.length - 1].buyDate : null, ammountDays)
        return days
    }



    const signup = () => {
        navigate('/SignUp', { state: { email: email, password: password } })
    }
    return (
        <div className="background">

            <form onSubmit={handleSubmit}>
                {state?.massage && <h5>{state.massage}</h5>}
                <h2>כניסה</h2>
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
                {errors.email && <div className='error'>{errors.email}</div>}
                {errors.password && <div className='error'>{errors.password}</div>}
                <button type="submit">התחברות</button>
                <button type="button" onClick={signup}>הרשמה למערכת</button>
            </form>
        </div>
    );
};


export default SignIn;
