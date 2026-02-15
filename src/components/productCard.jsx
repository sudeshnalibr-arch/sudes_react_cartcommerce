// import { useDispatch, useSelector } from "react-redux";
// import { addToCart, removeFromCart,  } from "../features/cart/cartSlice";

// const ProductCard = ({ product }) => {
//   const dispatch = useDispatch();
//   const {items} = useSelector(state => state.cart);
//   const inCart = items.some(i => i.id === product.id);

//   const handleClickCart = () => {
//     if (!inCart) {
//       dispatch(addToCart(product));
//     }else {
//       dispatch(removeFromCart(product.id));
//     }
//   }
//   return (

//     <div className="card">
//         <img src={product.image} alt={product.name} />
//       <h3>{product.name}</h3>
//       <p>₹{product.price}</p>
//       <button onClick={handleClickCart}
      
//       style={{
//         backgroundColor: inCart ? "#f87171" : "#076ce7",
//         color: "#fff",
//         border: "none",
//         padding: "8px 16px",
//         borderRadius: "6px",
//         cursor: "pointer",
//       }}>
//         {inCart ? "Remove from Cart" : "Add to Cart"}
//       </button>
//     </div>
//   );
// };

// export default ProductCard;


import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../features/cart/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const isInCart = items.some((item) => item.id === product.id);

  const handleClick = () => {
    if (isInCart) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(addToCart(product));
    }
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h4>{product.name}</h4>
      <p className="price">₹{product.price}</p>

      <button
        className={isInCart ? "remove-btn" : "add-btn"}
        onClick={handleClick}
      >
        {isInCart ? "Remove From Cart" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;
