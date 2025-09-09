import { useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import dashboardConfig from "./data/dashboardConfig.json";
import "./App.css";

function App() {
  const [categories, setCategories] = useState(dashboardConfig.categories);
  const [availableWidgets] = useState(dashboardConfig.availableWidgets);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleAddWidget = () => {
    setSidebarOpen(true);
  };

  const handleUpdateCategories = (updatedCategories) => {
    setCategories(updatedCategories);
  };

  return (
    <div className="app">
      <Header onAddWidget={handleAddWidget} />
      <Dashboard
        categories={categories}
        availableWidgets={availableWidgets}
        onUpdateCategories={handleUpdateCategories}
      />
    </div>
  );
}

export default App;
