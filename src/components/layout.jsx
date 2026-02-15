import { Outlet } from "react-router-dom";
import Navbar from "./navbar";

const Layout = () => {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>
      <footer style={styles.footer}>
        © {new Date().getFullYear()} MyShop. All rights reserved.
      </footer>
    </>
  );
};

export default Layout;

const styles = {
  footer: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f5f5f5",
    marginTop: "40px"
  }
};
