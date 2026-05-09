import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Coffee R us</h2>

            <div className="links">
                <Link to="/">Home</Link>

                <Link to="/products">Products</Link>

                <Link to="/admin">Admin</Link> 
            </div>
        </nav>
    );
}

export default Navbar;