import { useEffect, useRef, useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Test from "./pages/Test";

import EmployeeList from "./pages/EmployeeList";
import Login1 from "./pages/Login1";


function App() {
  const [count, setCount] = useState(0);
  const refCount = useRef(0);
  const previousCount = useRef(null);
  const [primaryNumber, setPrimaryNumber] = useState([1, 2, 3, 4, 5]);

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  return (
    <div className="App tw-grid tw-grid-cols-4 tw-gap-2 tw-p-2">
      <div className="tw-border tw-border-gray-300 tw-rounded tw-p-2 tw-gap-2 tw-space-x-2 tw-space-y-1">
        <h3>State Count: {count}</h3>
        <h3>Ref Count: {refCount.current}</h3>
        <h3>Previous Count: {previousCount.current}</h3>
        <button className="tw-bg-blue-500 tw-text-white tw-px-5 tw-py-1 tw-rounded-xl" onClick={() => setCount(count + 1)}>
          Update State
        </button>

        <button className="tw-bg-green-500 tw-text-white tw-px-5 tw-py-1 tw-rounded-xl" onClick={() => {
          refCount.current++;
          console.log(refCount.current);
        }}>
          Update Ref
        </button>
      </div>
      <div className="tw-items-top tw-border tw-border-gray-300 tw-p-2">
        <div className="tw-space-x-4">
          <button className="tw-bg-blue-500 tw-text-white tw-rounded-xl tw-px-5 tw-py-1" onClick={() => setPrimaryNumber([...primaryNumber, primaryNumber.length > 0 ? primaryNumber[primaryNumber.length - 1] + 1 : 1])}>Plus + 1</button>
          <button className="tw-bg-red-500 tw-text-white tw-rounded-xl tw-px-5 tw-py-1" onClick={() => setPrimaryNumber(primaryNumber.slice(0, -1))}>Minus - 1</button>
        </div>
        <ul className="tw-h-[360px] tw-overflow-y-auto tw-text-gray-700 tw-mt-4">
          {primaryNumber.map((item, index) => (
            <li key={index} style={{ "padding": "2px", "height": "30px", "backgroundColor": index % 2 === 0 ? "#f2f2f2" : "#ffffff" }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <EmployeeList />
      <Login />
      <Login1 />
    </div>
  );
}

export default App;


