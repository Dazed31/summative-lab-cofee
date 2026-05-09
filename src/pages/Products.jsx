import { useState } from 'react';
import ProductList from '../components/ProductList';
import SearchBar from '../components/SearchBar';
import useProducts from '../hooks/useProducts';

function Products() {
    const { products, setProducts } = useProducts();
    const [searchText, setSearchText] = useState('');

    // DELETE PRODUCT
    function handleDeleteProduct(id) {
        fetch(`http://localhost:3001/products/${id}`, {
            method: 'DELETE',
        }).then(() => {
            setProducts(products.filter(product => product.id !== id));
        });
    }

    // EDIT PRICE
    function handleEditPrice(id) {
        const product = products.find(product => product.id === id);

        const updatedPrice = (Number(product.price) + 1).toFixed(2);

        fetch(`http://localhost:3001/products/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ price: updatedPrice }),
        }).then(() => {
            setProducts(
                products.map(product =>
                    product.id === id ? { ...product, price: updatedPrice } : product
                )
            );
        });
    }

    // SEARCH
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="products-page">
            <h1>Products</h1>

            <SearchBar
                searchText={searchText}
                onSearchChange={setSearchText}
            />

           

            <ProductList
                products={filteredProducts}
                onDeleteProduct={handleDeleteProduct}
                onEditPrice={handleEditPrice}
            />
        </div>
    );
}

export default Products;