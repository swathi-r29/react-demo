import {useState} from "react";
function App() {
    const [count, setCount] = useState(0);
    return (
        
        <div style={{textAlign: "center", marginTop: "2rem"}}>
        <h1> hello</h1>
        <p>count is {count}</p>
        <button onClick={() => setCount(count + 1)}>increase</button>
        </div>
    );
}