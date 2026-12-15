/* eslint-disable react/prop-types */
import clientImage from "../assets/jca-current.jpg";
export default function ProjectVisual({ study, copy }) {
  const markers = {
    integrations: ["{ }", "✓"],
    migration: ["≡", "#"],
    data: ["↓", "✓"],
    messaging: ["…", "↻"],
  };
  const [leftMarker, rightMarker] =
    markers[study.visual] || markers.integrations;
  if (study.visual === "website")
    return (
      <div className="project-visual website-visual">
        <div className="browser-bar" aria-hidden="true">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span>justcoldair.com</span>
        </div>
        <img
          src={clientImage}
          alt={study.title}
          loading="lazy"
          width="1265"
          height="712"
        />
      </div>
    );
  return (
    <div className={`project-visual ${study.visual}-visual`}>
      <div className="visual-topline">
        <span>
          {["migration", "data"].includes(study.visual) ? "DB /" : "API /"}
        </span>
        <span>{copy.ui.conceptual}</span>
      </div>
      {study.visual === "registration" ? (
        <div className="registration-symbol" aria-hidden="true">
          <span>[</span>
          <div className="state-lines">
            <i />
            <i />
            <i />
          </div>
          <span>]</span>
        </div>
      ) : (
        <div className="integration-symbol" aria-hidden="true">
          <span>{leftMarker}</span>
          <i />
          <span>{rightMarker}</span>
        </div>
      )}
      <ol className="flow-steps">
        {study.steps.map((step, index) => (
          <li key={step}>
            <span className="step-number">0{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
