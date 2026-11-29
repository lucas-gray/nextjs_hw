"use client";

import { useState } from "react";

function CountButton({ increment, color }) {
    const [count, setCount] = useState(0);
    return (
        <>
            <button
                style={{ backgroundColor: color }}
                onClick={() => setCount((previous) => (previous + increment > 10 ? 0 : previous + increment))}>
                +{increment}
            </button>
            <div>{count}</div>
        </>
    );
}

export default function Page() {
    return (
        <>
            <h1>Counter</h1>
            <CountButton increment={1} color="lightgray" />
            <CountButton increment={2} color="darkgray" />
        </>
    );
}
