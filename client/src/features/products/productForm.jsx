
import { useState } from 'react';
import './MyForm.css';
import { useDispatch } from 'react-redux';
import { addProduct, editProduct } from './productSlice';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

const MyForm = () => {
    const { state } = useLocation()
    const dispatch = useDispatch()
    const { user } = useSelector(state => state.users)
    const { error } = useSelector(state => state.products)
    const navigate = useNavigate()
    const [Cost, setCost] = useState(state?.cost || 0);
    const [Description, setDescription] = useState(state?.description || '');
    const [City, setCity] = useState(state?.city || '');
    const [ImageFile, setImageFile] = useState(state?.imageFile || '');
    const [published, setPublished] = useState(state?.published || new Date().toISOString());
    const [userId, setUserId] = useState(state?.userId || user?.id);
    const [userEmail, setUserEmail] = useState(state?.userEmail || user?.email);
    const [userPhone, setUserPhone] = useState(state?.userPhone || user?.phone);


  
    const handleSubmit = (e) => {

        e.preventDefault();

        if (!user) {

            navigate('/', { state: { massage: "עליך להתחבר לאתר לפני פרסום דירה" } });

        }


        const formData = new FormData();

        formData.append('id', state?.id||0);

        formData.append('cost', Cost);

        formData.append('description', Description);

        formData.append('city', City);

        formData.append('imageFile', ImageFile);

        formData.append('published', published);

        formData.append('userId', userId);

        formData.append('userEmail', userEmail);

        formData.append('userPhone', userPhone);


        if (!state) {

            dispatch(addProduct(formData));

            navigate('/products', { state: { massage: 'הדירה שלך נכנסה למאגר' } });

        } else {

            dispatch(editProduct({ id: state.id, product: formData }));

            navigate('/products', { state: { massage: 'הדירה התעדכנה בהצלחה' } });

        }

    };

    return (
        <div className="background">

            <form className="form-container" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label >description:</label>
                    <input
                        type="text"
                        name="description"
                        value={Description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>City:</label>
                    <input
                        type="text"
                        name="city"
                        value={City}
                        onChange={(e) => setCity(e.target.value)}
                        required
                    />

                </div>
                <div className="form-group">
                    <label>Cost:</label>
                    <input
                        type="number"
                        name="cost"
                        value={Cost}
                        onChange={(e) => setCost(e.target.value)}
                        required
                    />

                </div>
                <div className="form-group">
                    <label>image:</label>
                    <input type="file"
                        name='imageFile'
                        accept="*.jpg"
                        onChange={(e) => setImageFile(e.target.files[0])}

                    />

                </div>
                {error && <p className="error">{error}</p>}
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default MyForm;






