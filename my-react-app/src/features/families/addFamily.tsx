import { useState } from "react";
import type { IFamily } from "./types";

function AddFamily({ onAdd }: { onAdd: (family: IFamily) => void }) {
    const [ownerName, setOwnerName] = useState("");
    const [flatNo, setFlatNo] = useState("");
    const [membersCount, setMembersCount] = useState(1);

    const submit = () => {
        onAdd({ id: Date.now(), ownerName, flatNo, membersCount });
        setOwnerName("");
        setFlatNo("");
        setMembersCount(1);
    };

    return (
        <>
            <input placeholder="Owner Name" value={ownerName}
                onChange={e => setOwnerName(e.target.value)} />

            <input placeholder="Flat No" value={flatNo}
                onChange={e => setFlatNo(e.target.value)} />

            <button onClick={submit}>Add Family</button>
        </>
    );
}

export default AddFamily;
