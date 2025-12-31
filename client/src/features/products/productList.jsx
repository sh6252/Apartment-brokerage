import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { allProducts, productsByCity, myProducts } from "./productSlice";
import { useLocation } from "react-router-dom";
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { useState } from "react";

const ProductList = () => {
  const { products } = useSelector(state => state.products)
  const { error } = useSelector(state => state.products)
  const { user } = useSelector(state => state.users)
  const dispatch = useDispatch()
  const { state } = useLocation()
  const [city, setCity] = useState('')
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
    }),
  }));

  useEffect(() => {
    fetchProducts()
  }, [])
  const fetchProducts = () => {
    if (user?.status == 1) {
      dispatch(allProducts())
    }
    else {
      dispatch(myProducts(user?.id))
    }
  }
  const searchByCity = () => {
    dispatch(productsByCity(city))
    console.log(error);
  }
  return (
    <>
      {state?.massage && <h3>{state.massage}</h3>}

      {user?.status == 1 && <><input placeholder="חפש עיר" onChange={(e) => setCity(e.target.value)}></input>
        <button onClick={searchByCity}>חפש</button></>}

      {error && <p className="error">{error.message ? error.message : "שגיאה לא ידועה."}</p>}
      <Grid container spacing={10}>
        {products && products.map((product) =>
          <Item key={product.id}>
            <ProductCard product={product} />
          </Item>)}
      </Grid>

    </>
  );
};
export default ProductList
