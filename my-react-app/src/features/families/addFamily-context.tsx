import { useState } from "react";
import { useSociety } from "../../context/societyContext";

function AddFamily() {
  const { addFamily } = useSociety();

  const [ownerName, setOwnerName] = useState("");
  const [flatNo, setFlatNo] = useState("");
  const [membersCount, setMembersCount] = useState(1);

  const submit = () => {
    if (!ownerName || !flatNo) return;

    addFamily({
      id: Date.now(),
      ownerName,
      flatNo,
      membersCount
    });

    setOwnerName("");
    setFlatNo("");
    setMembersCount(1);
  };

  return (
    <>
      <h3>Add Family</h3>

      <input
        placeholder="Owner Name"
        value={ownerName}
        onChange={e => setOwnerName(e.target.value)}
      />

      <input
        placeholder="Flat No"
        value={flatNo}
        onChange={e => setFlatNo(e.target.value)}
      />

      <input
        type="number"
        min={1}
        value={membersCount}
        onChange={e => setMembersCount(Number(e.target.value))}
      />

      <button onClick={submit}>Add</button>
    </>
  );
}

export default AddFamily;
