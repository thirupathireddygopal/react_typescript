import { useSociety } from "../../context/societyContext"; 

function FamilyList() {
  const { families, deleteFamily } = useSociety();

  if (families.length === 0) {
    return <p>No families added yet</p>;
  }

  return (
    <>
      <h3>Families</h3>
      <ul>
        {families.map(f => (
          <li key={f.id}>
            {f.ownerName} | Flat: {f.flatNo} | Members: {f.membersCount}
            <button onClick={() => deleteFamily(f.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default FamilyList;
