import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Settings</h1>

      <form>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" placeholder="Enter password" />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default App;