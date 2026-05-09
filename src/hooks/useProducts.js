import { useEffect, useState } from 'react';

function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // FETCH DATA FROM JSON SERVER
    const fetchProducts = () => {
        setLoading(true);

        fetch("http://localhost:3001/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                return response.json();
            })
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    };

    // LOAD ON MOUNT
    useEffect(() => {
        fetchProducts();
    }, []);

    return {
        products,
        setProducts,
        loading,
        error,
        refetch: fetchProducts, 
    };
}

export default useProducts;