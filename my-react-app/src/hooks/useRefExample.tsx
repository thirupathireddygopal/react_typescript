import { useRef } from "react";

/**
 * ✅ C) React Hooks Explained (Beginner Friendly)
    Most Important Hooks
    >> Hooks and its Purpose
    useState -->    Store component state
    useEffect -->   Side effects (API, timers)
    useContext -->	Global state
    useRef	-->     Access DOM
    useMemo	-->     Performance
    useCallback -->	Prevent re-renders
 */

function UseRefExample() {
    // Step 1: Create a ref
    const inputRef = useRef<HTMLInputElement>(null);
    // Step 2: Use the ref
    const focusInput = () => {
        inputRef.current?.focus();
    }
    return <div>
        <h2>useRef Hook Example</h2>
        <input ref={inputRef} type="text" placeholder="Focus me with the button" />
        <button onClick={focusInput}>Focus Input</button>
    </div>
}
export default UseRefExample;