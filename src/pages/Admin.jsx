import ProductForm from "../components/ProductForm";

function Admin() {

    function handleAddProduct(newProduct) {
        fetch("http://localhost:3001/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newProduct),
        })
        .then(() => {
            alert("Product added successfully");
        })
        .catch((err) => {
            console.error("Error adding product:", err);
        });
    }

    return (
        <div className="admin-page">
            <h1>Admin Panel</h1>

            <ProductForm onAddProduct={handleAddProduct} />
        </div>
    );
}

export default Admin;