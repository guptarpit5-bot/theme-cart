import { useCart } from '../context/CartContext'

export default function Home({ products }){
    const { cart, setCart } = useCart()
    return (
        <>
        <div className="container">

            {products.map(prod => {
                return(
                    <div className="card" key={prod.id}>
                        <img src={prod.img} alt={prod.name}></img>
                        <h3>{prod.name}</h3>
                        <p>{prod.price}</p>
                        <button onClick={() => {
                            console.log("click")
                            setCart([...cart, prod] )
                        }}>Add to Cart</button>
                    </div>
                )
            })}
        </div>
        </>
    )
}






function App() {
  const [counter, setCounter] = useState(0);

  
  
  const addvalue = () => {
    setCounter(counter + 1);
    console.log("add value clicked" , setCounter);
  }
  const removalue = () => {
    setCounter(counter - 1);
    console.log("remove value clicked" , setCounter);
  }
  return (
    <>
      <h1>hello world</h1>
      <h4>counter value : {counter}</h4>
      <button onClick={(addvalue)}>add value  {counter}</button>
      <br></br>
      <button onClick={(removalue)}>remove value{counter}</button> 
    </>
  )
}



