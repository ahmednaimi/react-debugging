import React, { useState } from "react";
import Profile from "./Profile";
import Counter from "./Counter";

function App() {
  // ✅ useState must be inside the component
  const [user] = useState({ name: "Ahmed", age: 20 });
  const [showProfile, setShowProfile] = useState(true);

  return (
    <div className="App">
      <h1>React Debug Sample</h1>
      <button onClick={() => setShowProfile(!showProfile)}>
        Toggle Profile
      </button>

      {showProfile && <Profile user={user} />}
      <Counter />
    </div>
  );
}

export default App;
