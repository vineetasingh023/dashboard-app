import React, { useState } from "react";
import Widget from "./Widget";
import AddWidgetSidebar from "./AddWidgetSidebar";

const Dashboard = ({ categories, availableWidgets, onUpdateCategories }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleAddWidget = (categoryId) => {
    setSelectedCategory(categoryId);
    setSidebarOpen(true);
  };

  const handleAddWidgetToCategory = (categoryId, widget) => {
    const updatedCategories = categories.map((category) => {
      if (category.id === categoryId) {
        return {
          ...category,
          widgets: [...category.widgets, widget],
        };
      }
      return category;
    });
    onUpdateCategories(updatedCategories);
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    const updatedCategories = categories.map((category) => {
      if (category.id === categoryId) {
        return {
          ...category,
          widgets: category.widgets.filter((widget) => widget.id !== widgetId),
        };
      }
      return category;
    });
    onUpdateCategories(updatedCategories);
  };

  return (
    <div className="dashboard">
      {categories.map((category) => (
        <div key={category.id} className="category-section">
          <h2 className="category-title">{category.name}</h2>
          <div className="widgets-grid">
            {category.widgets.map((widget) => (
              <Widget
                key={widget.id}
                widget={widget}
                onRemove={(widgetId) =>
                  handleRemoveWidget(category.id, widgetId)
                }
              />
            ))}
            <Widget
              isAddButton={true}
              onAddWidget={() => handleAddWidget(category.id)}
            />
          </div>
        </div>
      ))}

      <AddWidgetSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        categories={categories}
        availableWidgets={availableWidgets}
        onAddWidget={handleAddWidgetToCategory}
        onRemoveWidget={handleRemoveWidget}
        selectedCategory={selectedCategory}
      />
    </div>
  );
};

export default Dashboard;
