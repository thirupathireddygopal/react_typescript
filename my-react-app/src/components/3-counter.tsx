// 3️⃣ useState with TypeScript (Beginner Friendly)
import { useState } from "react";
function Counter(){
    // Step 1: Define state type
    const [count, setCount] = useState<number>(0);
    return <div>
        <h2>Counter Component</h2>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
}
export default Counter;