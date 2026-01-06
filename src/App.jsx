import { Suspense } from "react";
import "./App.css";
import Users from "./Users";
const fetchUsers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};
const fetchPromise = fetchUsers();

function App() {
  return (
    <div>
      <Suspense fallback={<h4>Loading cards...</h4>}>
        <Users fetchPromise={fetchPromise}></Users>
      </Suspense>
    </div>
  );
}

export default App;
