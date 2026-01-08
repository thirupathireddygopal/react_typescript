// 2️⃣ Props in React with TypeScript (Very Important)

// With TypeScript (✅ correct way)
// Step 1: Define Props type
type greetingProps = {
    name: string;
    age?:number; // optional
}

// Step 2: Use Props
function Greeting({name, age}:greetingProps){
    return <div>
        <h2>Hello, {name}!</h2>
        {age && <p>Your age is {age}</p>}
    </div>
}

export default Greeting