import React, { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Content from "./components/Content/Content";
import "./App.css";

const App: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState("Home");

  const items = ["Home", "Profile", "Settings", "About"];

  return (
    <div className="app">
      <Sidebar
        items={items}
        selectedItem={selectedItem}
        onSelect={setSelectedItem}
      />
      <Content selectedItem={selectedItem} />
    </div>
  );
};

export default App;