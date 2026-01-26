import React from "react";
import "./Guide.css";

export default function RiceGuide() {
  return (
    <div className="guide-container">

      {/* Header Section */}
      <div
        className="guide-hero"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/concept-growing-crops-using-ai-farming-system-uses-artificial-intelligence-optimize-work_1006821-4087.jpg?w=2000')",
        }}
      >
        <div className="guide-overlay">
          <h1><center>Rice Farming Guide</center></h1>
          <p><center>Complete step-by-step modern cultivation guide</center></p>
        </div>
      </div>

      {/* Content Section */}
      <div className="guide-content">
        <h2>Overview</h2>
        <p>
          Rice is one of the most widely consumed staple foods. Proper soil,
          irrigation, and fertilizer decisions directly impact yield.
        </p>
        
        <div className="guide-card">
          <h3>1. Soil Requirements</h3>
          <p>
            • Prefers <strong>clayey soil</strong> with high water retention. <br />
            • Soil must be leveled to ensure uniform water distribution.
          </p>
        </div>

        <div className="guide-card">
          <h3>2. Climate</h3>
          <p>
            • Requires <strong>hot and humid</strong> climate. <br />
            • Best growth at <strong>21°C – 37°C</strong>.
          </p>
        </div>

        <div className="guide-card">
          <h3>3. Irrigation</h3>
          <p>
            • Maintain <strong>5–10 cm water level</strong> during early stages. <br />
            • Continuous flooding is recommended for better tillering.
          </p>
        </div>

        <div className="guide-card">
          <h3>4. Fertilizers</h3>
          <p>
            • Apply <strong>NPK (10-26-26)</strong> before planting. <br />
            • Use urea at early tillering and panicle initiation stages.
          </p>
        </div>

        <div className="guide-card">
          <h3>5. Harvesting</h3>
          <p>
            • Harvest when grains turn <strong>golden yellow</strong>. <br />
            • Ideal moisture content: <strong>20–22%</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
