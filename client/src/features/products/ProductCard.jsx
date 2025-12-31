import { useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import AspectRatio from '@mui/joy/AspectRatio';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { deleteProduct } from './productSlice';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CallIcon from '@mui/icons-material/Call';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import { useNavigate } from 'react-router-dom';
import { calculateDays } from '../../pages/calcDays';


export default function ProductCard({ product }) {
    const [openSure, setOpenSure] = useState(false);
    const handleOpenSure = () => setOpenSure(true);
    const handleCloseSure = () => setOpenSure(false);

    const { user } = useSelector(state => state.users)
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 200,
        bgcolor: '#dbb747',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        color: 'black',
    };
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const remove = () => {
        dispatch(deleteProduct(product.id))
    }
    const edit = () => {
        navigate('/productForm', {
            state: {
                description: product.description,
                city: product.city,
                cost: product.cost,
                imageFile: product.imageFile,
                published: product.published,
                userId: product.userId,
                userEmail: product.userEmail,
                userPhone: product.userPhone,
                id: product.id
            }
        });
    }
    const editPublished = () => {
        navigate('/productForm', {
            state: {
                description: product.description,
                city: product.city,
                cost: product.cost,
                imageFile: product.imageFile,
                published: new Date().toISOString(),
                userId: product.userId,
                userEmail: product.userEmail,
                userPhone: product.userPhone,
                id: product.id
            }
        });
    }
    return (
        <Card sx={{ Width: 1555 }}>

            <CardContent>
                {user?.status == 0 && <>
                    <div onClick={handleOpenSure}>
                        <DeleteIcon></DeleteIcon></div>
                    <div onClick={edit}><EditIcon></EditIcon></div>
                    {
                        (!product.published || calculateDays(product.published, 7) == 0) && <>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                <span style={{ color: 'red' }}>תוקף פרסום הדירה פג</span>
                            </Typography>
                            <Button variant="contained" color="primary" onClick={editPublished} sx={{ mt: 2 }}>
                                לפרסום חוזר
                            </Button>
                        </>
                    }
                </>
                }
                <AspectRatio ratio="2">
                    <img src={`data:image/jpeg;base64,${product.image}`} alt="Uploaded" />
                </AspectRatio>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    תיאור הדירה:  {product.description}
                </Typography>
                <br />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    עיר:   {product.city}
                </Typography>
                <br />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    מחיר: {product.cost}
                </Typography>
            </CardContent>
            <CardActions>
            </CardActions>
            <div>
                <Button onClick={handleOpen}>פרטי מפרסם</Button>
                <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={open}
                    onClose={handleClose}
                    closeAfterTransition
                    slots={{ backdrop: Backdrop }}
                    slotProps={{
                        backdrop: {
                            timeout: 500,
                        },
                    }}
                >
                    <Fade in={open}>
                        <Box sx={style}>

                            <Typography className="transition-modal-description" sx={{ mt: 2 }}>
                                <CallIcon></CallIcon> {product.userPhone}
                            </Typography>
                            <Typography className="transition-modal-description" sx={{ mt: 2 }}>
                                <AlternateEmailIcon></AlternateEmailIcon> {product.userEmail}
                            </Typography>
                        </Box>
                    </Fade>
                </Modal>

                <div>

                    <Modal
                        open={openSure}
                        onClose={handleCloseSure}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                    >
                        <Box sx={style}>
                            <Typography id="modal-modal-title" variant="h6" component="h2">
                                האם אתה בטוח?
                            </Typography>
                            <Button onClick={remove} variant="contained" color="error" sx={{ mt: 2 }}>
                                כן, אני בטוח    </Button>
                            <Button onClick={handleCloseSure} variant="contained" color="primary" sx={{ mt: 2 }}>לביטול</Button>
                        </Box>
                    </Modal>
                </div>

            </div>
        </Card>
    );
}
