import { useCart } from '../context/CartContext'

export default function BeautyProducts() {
    const { cart, setCart } = useCart()
    const beautyItems = [
        { id: 101,
             name: "Moisturizing Face Cream",
              price: "₹349", 
              img: "/img/lotion.webp" },

        { id: 102,
             name: "Vitamin C Serum",
              price: "₹599",
            img: "/img/serum.webp" 
            },
        { id: 103,
            name: "Rose Lip Balm",
             price: "₹149", 
             img: "/img/balm.webp" },
        { id: 104,
             name: "Sunscreen SPF 50",
              price: "₹449",
               img: "/img/spf.jpg" },
        { id: 105,
             name: "Hair Nourishing Oil",
              price: "₹299",
              img: "/img/clear.webp" },
        { id: 106,
             name: "Brightening Face Wash",
              price: "₹249",
               img: "/img/wash.webp" },
    ]

    return (
        <>
            <div className="beauty-header">
                <h1>💄 Beauty Products</h1>
                <p>Discover our curated collection of premium beauty essentials</p>
            </div>
            <div className="container">
                {beautyItems.map(item => (
                    <div className="card" key={item.id}>
                <img src={item.img} alt={item.name} /> 
                <h3>{item.name}</h3>
                <p>{item.price}</p>
                <button onClick={() => setCart([...cart, item])}>Add to Cart</button>
                    </div>
                    
                ))}
            </div>
        </>
    )
}
