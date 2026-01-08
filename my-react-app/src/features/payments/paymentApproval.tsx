import type { Payment } from "./types";

function PaymentApproval({ payments, onUpdate }: { payments: Payment[]; onUpdate: (p: Payment[]) => void; }) {
    const approve = (id: number) => {
        onUpdate(
            payments.map(p =>
                p.id === id ? { ...p, status: "Approved" } : p
            )
        );
    };

    return (
        <ul>
            {payments.map(p => (
                <li key={p.id}>
                    {p.description} - ₹{p.amount} - {p.status}
                    <button onClick={() => approve(p.id)}>Approve</button>
                </li>
            ))}
        </ul>
    );
}

export default PaymentApproval;
