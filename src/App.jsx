import Filter from "./components/Filter";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Users </h1>
      <Filter />
      <UserList />
    </div>
  );
}

export default App;
