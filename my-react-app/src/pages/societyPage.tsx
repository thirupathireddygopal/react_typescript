import AddFamily from "../features/families/addFamily-context";
import FamilyList from "../features/families/familyList-context";
import { useNavigate } from "react-router-dom";

function SocietyPage() {
    const navigate = useNavigate();
    const goToDash = () => {
        navigate("/dashboard");
    };

    return (
        <>
            <h2>Society Management</h2>

            <button onClick={goToDash}>Dashboard</button>
            <AddFamily />
            <FamilyList />
        </>
    );
}

export default SocietyPage;
