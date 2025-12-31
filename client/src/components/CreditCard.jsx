import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import CardContent from '@mui/joy/CardContent';
import Divider from '@mui/joy/Divider';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Typography from '@mui/joy/Typography';
// import Button from '@mui/joy/Button';
 import Button from '@mui/material/Button';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import './Auth.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { buy } from '../features/purchases/purchaseSlice';
import { useState } from 'react';

const validateCreditCard = (cardNumber, expiryDate, cvv) => {
    const cardNumberRegex = /^\d{16}$/; // בדיקת מספר כרטיס של 16 ספרות
    const expiryDateRegex = /^(0[1-9]|1[0-2])\/?(\d{2})$/; // בדיקת תאריך תפוגה בפורמט MM/YY
    const cvvRegex = /^\d{3}$/; // בדיקת CVV של 3 ספרות

    const isCardNumberValid = cardNumberRegex.test(cardNumber);
    const isExpiryDateValid = expiryDateRegex.test(expiryDate);
    const isCvvValid = cvvRegex.test(cvv);
    console.log("isCardNumberValid",isCardNumberValid)
console.log("isExpiryDateValid",isExpiryDateValid)
console.log("isCvvValid",isCvvValid)
    if (typeof expiryDate == 'string') {
        const [expiryMonth, expiryYear] = expiryDate.split('/').map(Number);
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100; // לקבל את השנה האחרונה בשניים
        const currentMonth = currentDate.getMonth() + 1; // חודשים מתחילים מ-0

        const isExpiryDateValidSecondCheck = (expiryYear > currentYear) ||
            (expiryYear === currentYear && expiryMonth >= currentMonth);

            return isCardNumberValid && isExpiryDateValid && isCvvValid && isExpiryDateValidSecondCheck;
    }

    return isCardNumberValid && isExpiryDateValid && isCvvValid
};


export default function CreditCardForm() {
    const user = useSelector(state => state.users.user)
    const { errors } = useSelector(state => state.purchases)
    const { state } = useLocation()
    const [number, setNumber] = useState()
    const [date, setDate] = useState()
    const [cvv, setCVV] = useState()
    const [holder, setHolder] = useState()
    const [err, setErr] = useState()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const pay = () => {
        if (validateCreditCard(number, date, cvv) && holder) {
            dispatch(buy({userId:user?.id, packageId:state?.packageId}))
            if (!errors)
                navigate('/products', { state: { massage: 'הרכישה התבצעה בהצלחה' } })
            else
                navigate('/packages', { state: { massage: 'הרכישה נכשלה, נסה שוב' } })
        }
        else
            setErr("עליך למלא את כל השדות")
    }
    return (
        <Card
            variant="outlined"
            sx={{
                maxHeight: 'max-content',
                maxWidth: '100%',
                mx: 'auto',
                // to make the demo resizable
                overflow: 'auto',
                resize: 'horizontal',
            }}
        >
            <Typography level="title-lg" startDecorator={<InfoOutlined />}>
                payment {state?.pay}
            </Typography>
            <Divider inset="none" />
            <CardContent
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(80px, 1fr))',
                    gap: 1.5,
                }}
            >
                <FormControl sx={{ gridColumn: '1/-1' }}>
                    <FormLabel>Card number</FormLabel>
                    <Input endDecorator={<CreditCardIcon />}
                        required
                        onChange={(e) => setNumber(e.target.value)}
                        value={number} />
                </FormControl>
                <FormControl>
                    <FormLabel>Expiry date</FormLabel>
                    <Input endDecorator={<CreditCardIcon />}

                        required
                        onChange={(e) => setDate(e.target.value)}
                        value={date} />
                </FormControl>
                <FormControl>
                    <FormLabel>CVC/CVV</FormLabel>
                    <Input endDecorator={<InfoOutlined />}
                        required
                        onChange={(e) => setCVV(e.target.value)}
                        value={cvv} />
                </FormControl>
                <FormControl sx={{ gridColumn: '1/-1' }}>
                    <FormLabel>Card holder id</FormLabel>
                    <Input placeholder="Enter cardholder's Id"
                        required
                        onChange={(e) => setHolder(e.target.value)}
                        value={holder} />
                </FormControl>
                <CardActions sx={{ gridColumn: '1/-1' }}>
                    {err && <p>{err}</p>}
                    {/* <Button variant="solid" color="primary" >
                        O.K.
                    </Button> */}
                   <Button variant="outlined" onClick={pay}>O.K.</Button>
                </CardActions>
            </CardContent>
        </Card>
    );
}
