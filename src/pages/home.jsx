import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";

import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import ProductCard from "../components/productCard";



const Home = () => {
  const dispatch = useDispatch();
  const { status, items } = useSelector((state) => state.products);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");

  const productsPerPage = 8;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);


  // Filter products based on search
  const filteredProducts = useMemo(() => {
    if (!searchValue) return items;

    return items.filter((product) =>
      product.title.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [items, searchValue]);

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchValue]);


   // Pagination calculations
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (

    <>

      {/* 🔍 MUI Autocomplete Search */}
      <div style={{ width: "300px", margin: "20px auto" }}>
        <Autocomplete
          freeSolo
            options={items.map((product) => product.title)}
            inputValue={searchValue}
            onInputChange={(event, newInputValue) =>
            setSearchValue(newInputValue)
          }
          renderInput={(params) => (
            <TextField {...params} label="Search products" variant="outlined" />
          )}
        />
      </div>


    <div className="grid">
      {status === "loading" ? (
        <p>Loading products...</p>
      ) : (
        currentProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              id: product.id,
              name: product.title,
              price: product.price,
              image: product.image,
            }}
          />
        ))
      )}
    </div>
    
    <Stack spacing={2} alignItems="center" marginTop={4}>
      <Pagination
        count={totalPages}
         page={currentPage}
         onChange={(event, value) => setCurrentPage(value)}
         color="primary"
     />
    </Stack>

    
  </>
    
  );
};

export default Home;
