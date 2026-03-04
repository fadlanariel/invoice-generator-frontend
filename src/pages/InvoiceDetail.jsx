import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

function InvoiceDetail() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    API.get(`invoices/${id}/`)
      .then((res) => setInvoice(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!invoice) return <div>Loading...</div>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>Invoice {invoice.invoice_number}</h2>
      <p>Date: {invoice.date}</p>
      <p>Customer: {invoice.customer_name}</p>

      <table border="1">
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, index) => (
            <tr key={index}>
              <td>{item.product_name}</td>
              <td>{item.quantity}</td>
              <td>{item.subtotal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: {invoice.total}</h3>
    </div>
  );
}

export default InvoiceDetail;