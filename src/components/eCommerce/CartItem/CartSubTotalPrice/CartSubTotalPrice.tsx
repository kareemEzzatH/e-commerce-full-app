import type { Product } from 'models/Product'
import { useAppDispatch } from '@store/hooks'
import { actPlaceOrderItems } from '@store/Orders/act/actPlaceOrderItems'
import { cleanUpCartAfterClickOnPlaceOrderButton } from '@store/Cart/cartSlice'
import { useState } from 'react'
import { Button, Modal, Spinner } from 'react-bootstrap'
import styles from './style.module.css'
import { useNavigate } from 'react-router-dom'
type TProps = {
  products: Product[];
  accessToken?: string | null
};

const CartSubTotalPrice = ({ products, accessToken }: TProps) => {

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate=useNavigate()

  const handleClose = () => {
    setShow(!show)


  }
  const subTotal = products.reduce((acc, el) => {
    return acc + el.price * (el.quntity as number);
  }, 0);
  const dispatch = useAppDispatch()
  const handlePlaceOrder = () => {
    setLoading(true)
    dispatch(actPlaceOrderItems(subTotal)).unwrap().
      then(() => {
        dispatch(cleanUpCartAfterClickOnPlaceOrderButton())
        setLoading(false)
        navigate('/profile')
      }).
      catch((error) => setError(error)).
      finally(() => setLoading(false))
  }



  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Place Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to place order with Subtotal:
          {subTotal.toFixed(2)} EGP
          {!loading && error && (
            <p style={{ color: "#DC3545", marginTop: "10px" }}>{error}</p>
          )}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handlePlaceOrder}>
            {loading ? (<><Spinner size='sm' variant='info' /> "loading..."</>) :
              "Confirm"}
          </Button>
        </Modal.Footer>
      </Modal>




      <div className={styles.container}>
        <span>Subtotal:</span>
        <span>{subTotal.toFixed(2)} EGP</span>
      </div>
      {accessToken && (<div className={styles.container}>
        <span></span>

        <span><Button variant='info' onClick={handleClose}>place order</Button></span>
      </div>)}
    </>

  );
};


export default CartSubTotalPrice
