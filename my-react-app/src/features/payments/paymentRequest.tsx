import { useState } from "react";
import type { Payment } from "./types";

function PaymentRequest({ onAdd }: { onAdd: (p: Payment) => void }) {
    const [desc, setDesc] = useState("");
    const [amount, setAmount] = useState(0);

    const submit = () => {
        onAdd({ id: Date.now(), description: desc, amount, status: "Pending" });
    };

    return (
        <>
            <input placeholder="Description" onChange={e => setDesc(e.target.value)} />
            <input type="number" onChange={e => setAmount(+e.target.value)} />
            <button onClick={submit}>Request Payment</button>
        </>
    );
}

export default PaymentRequest;
