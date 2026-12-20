import { useState } from "react";

const IncrementDecrement = () => {
    const [count, setCount] = useState(0);
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Dcecrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
     );
};
export default IncrementDecrement;



