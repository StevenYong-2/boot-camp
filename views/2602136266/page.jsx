'use client';
import React, { useState, useEffect, useRef, useMemo } from "react";

const MyPage = () => {
  const [count, setCount] = useState(0);
  const inputRef = useRef(null);

  const doubled = useMemo(() => count * 2, [count]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h1>Steven Yong - 2602136266</h1>

      <p>
        I am an Computer Science student at Bina Nusantara University. 
        I am interested in web development and software engineering.
      </p>

      <input ref={inputRef} placeholder="Type something..." />

      <br />
      <br />

      <button onClick={() => setCount(count + 1)}>
        Click {count} times
      </button>

      <p>Doubled: {doubled}</p>
    </div>
  );
};

export default MyPage;