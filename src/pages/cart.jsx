import { useCart } from '../context/CartContext'

export default function Cartpage(){
    const { cart, setCart } = useCart()
    return (
        <>

        {cart.length !== 0 ? 
        <div className="cart-container">
             <h1>Your Cart</h1>
        {
            cart.map(pr => {
                return (
                    <div className="cart-item" key={pr.id}>
                        <img src={pr.img} alt="Product"></img>

                        <div className="details">
                            <h3>{pr.name}</h3>
                            <p>{pr.price}</p>
                        </div>

                        <button onClick={() => {
                        const index = cart.findIndex(i => i.id === pr.id);
                        const newCart = [...cart];
                        newCart.splice(index, 1);
                    setCart(newCart);
                    }}>Remove</button>
                    </div>
                )
            })
        }
        </div> : 
        <div className="empty">Cart is empty</div>
        }   
        </>
    )
}