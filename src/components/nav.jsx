import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
    const { cart } = useCart()

    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
    }, [isDark])

    const toggleTheme = () => setIsDark(prev => !prev)

    return (
        <>
        <nav className="navbar">
            <h2>Urban store</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/beauty">Beauty Products</Link>
                <Link to="/cart">Cart {cart.length}</Link>
            </div>

            <button className="theme-toggle" onClick={toggleTheme}>
                Dark: {isDark ? 'true' : 'false'}
            </button>
        </nav>
        </>
    )
}