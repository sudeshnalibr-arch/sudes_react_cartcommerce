import { useDispatch, useSelector } from "react-redux";
import { checkoutCart, resetStatus } from "../features/cart/cartSlice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography
} from "@mui/material";

const Checkout = () => {
  const dispatch = useDispatch();
  const { items, totalPrice, status } = useSelector(state => state.cart);

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  

  useEffect(() => {
    dispatch(resetStatus());
  }, [dispatch]);

  useEffect(() => {
    if (status === "success") {
      setOpen(true);

      // Auto close modal after 1500ms
    const timer = setTimeout(() => {
      setOpen(false);
      dispatch(resetStatus());
       navigate("/"); 
    }, 1500); // 👈 change this time (1000 = 1s, 2000 = 2s)

    return () => clearTimeout(timer);
  
    }else if (status === "error") {
      alert("Payment failed. Please try again.");
      setOpen(false);
      dispatch(resetStatus());
    }
  }, [status]);



  const handleClose = () => {
    setOpen(false);
    dispatch(resetStatus());
     navigate("/"); 
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Order Summary</h2>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {items.map(item => (
              <div key={item.id} style={styles.itemRow}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Typography variant="subtitle1" fontWeight="600">
                      {item.name}
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{
                          backgroundColor: "#eef2ff",
                          padding: "2px 8px",
                          borderRadius: "12px",
                          fontWeight: 500
                        }}
                    >
                      {item.quantity}
                    </Typography>
                  </div>

                  <Typography variant="subtitle1">
                    ₹{item.price * item.quantity}
                  </Typography>
                </div>
            ))}

            <div style={styles.divider}></div>

            <div style={styles.totalRow}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6">₹{totalPrice}</Typography>
            </div>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              sx={{ marginTop: 3 }}
              onClick={() => dispatch(checkoutCart())}
              disabled={status === "loading"}
            >
              {status === "loading" ? "Processing..." : "Pay Now"}
            </Button>
          </>
        )}
      </div>

      {/* Success Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Payment Successful 🎉</DialogTitle>
        <DialogContent>
          <Typography>
            Your order has been placed successfully.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Checkout;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    backgroundColor: "#f5f6fa",
    minHeight: "80vh"
  },
  card: {
    width: "100%",
    maxWidth: "700px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
  },
  title: {
    marginBottom: "25px"
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "1px solid #eee"
  },
  divider: {
    marginTop: "20px",
    marginBottom: "10px"
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px"
  }
};
