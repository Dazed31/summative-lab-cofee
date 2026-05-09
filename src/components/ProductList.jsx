import ProductCard from "./ProductCard";

function ProductList({ products, onDeleteProduct, onEditPrice }) {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDeleteProduct={onDeleteProduct}
                    onEditPrice={onEditPrice}
                />
            ))}
        </div>
    );
}

export default ProductList;