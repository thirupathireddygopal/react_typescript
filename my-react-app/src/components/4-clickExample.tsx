// 4️⃣ Handling Events (TypeScript way)
import type React from "react";

function clickExample(){
    const handleClick = (event:React.MouseEvent<HTMLButtonElement>) => {
        console.log('Clicked');
        // alert("Button clicked!");
    };
    return <button onClick={handleClick}>Click Me</button>
}
/**
 * 🧠 Key TypeScript Rules to Remember
✔ Always type props
✔ Use .tsx for JSX
✔ type or interface for props
✔ Optional props use ?
✔ Let TS infer when possible
 */