import React from "react";

type Status = "not-started" | "in-progress" | "shipped";

interface PageShellProps {
  stepIndex: number;
  stepTotal: number;
  status: Status;
  title: string;
  subtitle: string;
  primary: React.ReactNode;
  secondary: React.ReactNode;
}

function StatusBadge({ status }: { status: Status }) {
  let label = "Not Started";
  let statusClass = "";

  if (status === "in-progress") {
    label = "In Progress";
    statusClass = "status-badge--in-progress";
  }

  if (status === "shipped") {
    label = "Shipped";
    statusClass = "status-badge--shipped";
  }

  return <span className={`status-badge ${statusClass}`.trim()}>{label}</span>;
}

export function PageShell({
  stepIndex,
  stepTotal,
  status,
  title,
  subtitle,
  primary,
  secondary,
}: PageShellProps) {
  return (
    <>
      <header className="top-bar">
        <div className="top-bar__app-name">Job Notification App</div>
        <div className="top-bar__center">
          Step {stepIndex} / {stepTotal}
        </div>
        <StatusBadge status={status} />
      </header>

      <main className="app-main">
        <div className="shell-container">
          <section className="context-header">
            <h1 className="context-header__title">{title}</h1>
            <p className="context-header__subtitle">{subtitle}</p>
          </section>

          <section className="layout-row">
            <div className="primary-workspace">{primary}</div>
            <aside className="secondary-panel">{secondary}</aside>
          </section>
        </div>
      </main>

      <footer className="proof-footer">
        <div className="proof-footer__inner">
          <div className="proof-footer__label">Proof of Completion</div>
          <div className="checklist">
            <div className="checklist-item">
              <div className="checklist-item__box" />
              <span className="checklist-item__label">UI Built</span>
            </div>
            <div className="checklist-item">
              <div className="checklist-item__box" />
              <span className="checklist-item__label">Logic Working</span>
            </div>
            <div className="checklist-item">
              <div className="checklist-item__box" />
              <span className="checklist-item__label">Test Passed</span>
            </div>
            <div className="checklist-item">
              <div className="checklist-item__box" />
              <span className="checklist-item__label">Deployed</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

