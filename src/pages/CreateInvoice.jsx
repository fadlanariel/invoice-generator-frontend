import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function CreateInvoice() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [customerName, setCustomerName] = useState("");
    const [items, setItems] = useState({});

    useEffect(() => {
        API.get("products/")
            .then((res) => setProducts(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handleQuantityChange = (productId, quantity) => {
        setItems({
            ...items,
            [productId]: Number(quantity),
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formattedItems = Object.entries(items)
            .filter(([_, qty]) => qty > 0)
            .map(([productId, qty]) => ({
                product_id: Number(productId),
                quantity: qty,
            }));
        
        if (formattedItems.length === 0) {
            alert("Please add at least one item.");
            return;
        }

        try {
            const response = await API.post("invoices/",{
                customer_name: customerName,
                date: new Date().toISOString().split("T")[0],
                items: formattedItems,
            });

            navigate(`/invoice/${response.data.id}`);
        } catch (error) {
            console.error(error.response?.data);
            alert("Failed to create invoice.");
        }
    };

    return (
        <div style={{ padding: "40px" }}>
            <h2>Create Invoice</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Customer Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                />

                <h3>Products</h3>
                <p>Products count: {products.length}</p>
                
                {products.map((product) => (
                    <div key={product.id}>
                        {product.name} - {product.price}
                        <input
                            type="number"
                            min="0"
                            onChange={(e) =>
                                handleQuantityChange(product.id, e.target.value)
                        }
                        />
                    </div>
                ))}

                <button type="submit">Generate Invoice</button>
            </form>
        </div>
    );
}

export default CreateInvoice;