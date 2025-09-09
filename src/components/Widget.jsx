import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Plus, X, ChartNoAxesCombined } from "lucide-react";

const DonutChart = ({ data }) => {
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize="12"
        fontWeight="500"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div
      className="donut-chart-container"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Donut Chart */}
      <div style={{ width: 150, height: 150, position: "relative" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data.segments}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={50}
              innerRadius={25}
              dataKey="value"
            >
              {data.segments.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div
          className="chart-center-text"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          <div className="total-number">{data.total}</div>
          <div className="total-label">Total</div>
        </div>
      </div>

      {/* Legend on Right Side */}
      <div style={{ marginLeft: "20px" }}>
        {data.segments.map((segment, index) => (
          <div
            key={index}
            className="legend-item"
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <span
              className="legend-color"
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: segment.color,
                display: "inline-block",
                marginRight: "8px",
              }}
            ></span>
            {segment.label} ({segment.value})
          </div>
        ))}
      </div>
    </div>
  );
};

// ✅ Added ProgressBar for Registry Scan
const ProgressBar = ({ data }) => {
  const total = data.segments.reduce((sum, segment) => sum + segment.value, 0);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-total">
          {data.total} {data.label}
        </span>
      </div>
      <div
        className="progress-bar"
        style={{ display: "flex", height: "10px", marginTop: "8px" }}
      >
        {data.segments.map((segment, index) => (
          <div
            key={index}
            className="progress-segment"
            style={{
              width: `${(segment.value / total) * 100}%`,
              backgroundColor: segment.color,
            }}
          />
        ))}
      </div>
      <div className="progress-legend" style={{ marginTop: "10px" }}>
        {data.segments.map((segment, index) => (
          <div
            key={index}
            className="legend-item"
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "6px",
            }}
          >
            <div
              className="legend-color"
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: segment.color,
                marginRight: "8px",
              }}
            />
            <span className="legend-label">
              {segment.label} ({segment.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const EmptyWidget = ({ data }) => (
  <div
    className="empty-widget"
    style={{ textAlign: "center", padding: "20px" }}
  >
    <ChartNoAxesCombined className="empty-icon" size={48} />
    <p className="empty-message">{data.message}</p>
  </div>
);

const AddWidgetButton = ({ onClick }) => (
  <div
    className="add-widget-button"
    onClick={onClick}
    style={{ cursor: "pointer", textAlign: "center" }}
  >
    <Plus size={24} />
    <span>Add Widget</span>
  </div>
);

const Widget = ({ widget, onRemove, onAddWidget, isAddButton = false }) => {
  if (isAddButton) {
    return (
      <div className="widget-card add-widget-card">
        <AddWidgetButton onClick={onAddWidget} />
      </div>
    );
  }

  const renderContent = () => {
    switch (widget.type) {
      case "donut":
        return <DonutChart data={widget.data} />;
      case "progress": // ✅ Added this for Registry Scan
        return <ProgressBar data={widget.data} />;
      case "empty":
        return <EmptyWidget data={widget.data} />;
      default:
        return <div className="text-widget">{widget.text || widget.name}</div>;
    }
  };

  return (
    <div
      className="widget-card"
      style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px" }}
    >
      <div
        className="widget-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3 className="widget-title">{widget.name}</h3>
        {onRemove && (
          <button
            className="remove-widget-btn"
            onClick={() => onRemove(widget.id)}
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <X size={16} />
          </button>
        )}
      </div>
      <div className="widget-content">{renderContent()}</div>
    </div>
  );
};

export default Widget;
