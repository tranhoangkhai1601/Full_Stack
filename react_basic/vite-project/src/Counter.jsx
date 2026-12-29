import { useState } from "react";

const Counter = () => {
    const [x, setX] = useState(0);

    const handleClick = () => {
        setX(prev => prev + 1);
    }

    return (
        <>
            <div>Number of click: {x}</div>
            <button onClick={handleClick}>Click me</button>
        </>
    )
}

export default Counter;