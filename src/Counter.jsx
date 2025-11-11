import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);
    const addClick = () => {
        const newCount = count + 1;
        setCount(newCount)
    }
    const addReduce = () => {
        const newCount = count - 1;
        setCount(newCount);
    }
    return (
        <div style={{ border: '2px solid yellow' }}>
            <h3>Counter:{count}</h3>
            <button onClick={addClick}>Add</button>
            <button onClick={addReduce}>Reduce</button>
        </div>
    )
}