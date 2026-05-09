function ProductCard({ product, onDeleteProduct, onEditPrice }) {
    return (
        <div className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>
                <strong>Origin:</strong> {product.origin}
            </p>

            <p>
                <strong>Price:</strong> ${product.price}
            </p>

            <button onClick={() => onDeleteProduct(product.id)}>Delete</button>
            <button onClick={() => onEditPrice(product.id)}>Edit Price</button>
        </div>
    );
}

export default ProductCard;