import React, { useState } from "react";
import { X, Search } from "lucide-react";

const AddWidgetSidebar = ({
  isOpen,
  onClose,
  categories,
  availableWidgets,
  onAddWidget,
  onRemoveWidget,
  selectedCategory,
}) => {
  const [activeTab, setActiveTab] = useState("CSPM");
  const [searchTerm, setSearchTerm] = useState("");
  const [newWidgetName, setNewWidgetName] = useState("");
  const [newWidgetText, setNewWidgetText] = useState("");

  const tabs = ["CSPM", "CWPP", "Image", "Ticket"];

  const handleAddCustomWidget = () => {
    if (newWidgetName && newWidgetText && selectedCategory) {
      const newWidget = {
        id: `custom-${Date.now()}`,
        name: newWidgetName,
        text: newWidgetText,
        type: "text",
      };
      onAddWidget(selectedCategory, newWidget);
      setNewWidgetName("");
      setNewWidgetText("");
    }
  };

  const filteredWidgets = availableWidgets.filter((widget) =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCurrentCategoryWidgets = () => {
    const category = categories.find((cat) => cat.id === selectedCategory);
    return category ? category.widgets : [];
  };

  if (!isOpen) return null;

  return (
    <div className="sidebar-overlay">
      <div className="add-widget-sidebar">
        <div className="sidebar-header">
          <h2>Add Widget</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-content">
          <p className="sidebar-description">
            Personalise your dashboard by adding the following widget
          </p>

          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="widget-list">
            {getCurrentCategoryWidgets().map((widget) => (
              <div key={widget.id} className="widget-item">
                <label className="widget-checkbox">
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={(e) => {
                      if (!e.target.checked) {
                        onRemoveWidget(selectedCategory, widget.id);
                      }
                    }}
                  />
                  <span className="widget-name">{widget.name}</span>
                </label>
              </div>
            ))}

            {filteredWidgets.map((widget) => (
              <div key={widget.id} className="widget-item">
                <label className="widget-checkbox">
                  <input
                    type="checkbox"
                    checked={false}
                    onChange={(e) => {
                      if (e.target.checked) {
                        onAddWidget(selectedCategory, widget);
                      }
                    }}
                  />
                  <span className="widget-name">{widget.name}</span>
                </label>
              </div>
            ))}
          </div>

          <div className="add-custom-widget">
            <h3>Add Custom Widget</h3>
            <input
              type="text"
              placeholder="Widget Name"
              value={newWidgetName}
              onChange={(e) => setNewWidgetName(e.target.value)}
              className="custom-widget-input"
            />
            <textarea
              placeholder="Widget Text"
              value={newWidgetText}
              onChange={(e) => setNewWidgetText(e.target.value)}
              className="custom-widget-textarea"
            />
            <button
              className="add-custom-btn"
              onClick={handleAddCustomWidget}
              disabled={!newWidgetName || !newWidgetText}
            >
              Add Widget
            </button>
          </div>
        </div>

        <div className="sidebar-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="confirm-btn" onClick={onClose}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetSidebar;
