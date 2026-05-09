import {useState } from 'react';

function ProductForm({ onAddProduct }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [origin, setOrigin] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        const newProduct = {
            id: Date.now(),
            name,
            description,
            origin,
            price : Number(price)
        };

        onAddProduct(newProduct);
        setName('');
        setPrice('');
        setDescription('');
        setOrigin('');
    }

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <h2>Add New Product</h2>
            <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />
            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
            />
            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
            />
            <input
                type="text"
                placeholder="Origin"
                value={origin}
                onChange={(event) => setOrigin(event.target.value)}
            />
            <button type="submit">Add Product</button>
        </form>
    );
}

export default ProductForm;
