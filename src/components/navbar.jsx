import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ecommerce from "../assets/ecommerce.png";

const Navbar = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo"><img src={ecommerce} height="26" width="30" alt="ecommerce-logo" /> MyShop</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart" className="cart-link">
            Cart
            {totalQuantity > 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </Link>
          <Link to="/checkout">Checkout</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
