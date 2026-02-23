import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/Button";

const promptExample = `You are helping configure a calm, reliable job notification experience.

- Focus on clarity over volume of notifications.
- Avoid hype or urgency language.
- Ensure every notification has a clear purpose.`;

export default function HomePage() {
  const primary = (
    <>
      <section className="card">
        <div className="card__header">
          <h2 className="card__title">Notification Channels</h2>
        </div>
        <div className="card__body">
          <div className="field-group">
            <label className="field-label" htmlFor="email-address">
              Default email for notifications
            </label>
            <input
              id="email-address"
              className="text-input"
              placeholder="name@company.com"
            />
            <p className="helper-text">
              This is where system notifications will be sent when enabled. You can
              change or disable specific rules later.
            </p>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="notes">
              Internal notes (optional)
            </label>
            <textarea
              id="notes"
              className="textarea-input"
              placeholder="Capture any constraints or expectations about notifications for this workspace."
            />
          </div>

          <div className="btn-row">
            <Button>Continue</Button>
            <Button variant="secondary">Back</Button>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card__header">
          <h2 className="card__title">Empty State Example</h2>
        </div>
        <div className="card__body">
          <p>
            No notification rules have been configured yet. When you add rules,
            they will appear here with a clear summary of what they do and when
            they run.
          </p>
          <p>
            Start by deciding which channels you trust for important updates, and
            how often you want candidates to hear from you.
          </p>
          <div className="btn-row">
            <Button>Create first rule</Button>
            <Button variant="secondary">Learn more</Button>
          </div>
        </div>
      </section>
    </>
  );

  const secondary = (
    <>
      <section>
        <h3 className="secondary-panel__section-title">About This Step</h3>
        <p className="secondary-panel__body">
          Use this layout as the foundation for configuring each part of the Job
          Notification App. The goal is a calm, predictable experience where every
          element has a clear purpose.
        </p>
      </section>

      <section className="prompt-box">
        <div className="prompt-box__header">
          <div className="prompt-box__label">Prompt</div>
          <Button variant="secondary">Copy</Button>
        </div>
        <div className="prompt-box__content">{promptExample}</div>
      </section>

      <section>
        <h3 className="secondary-panel__section-title">Design Notes</h3>
        <p className="secondary-panel__body">
          Keep changes within the established spacing, color, and typography
          system. Avoid adding new visual treatments unless they serve a clear and
          repeatable purpose across the product.
        </p>
      </section>
    </>
  );

  return (
    <PageShell
      stepIndex={1}
      stepTotal={4}
      status="not-started"
      title="Configure Job Notifications"
      subtitle="Define the structure and behavior of notifications before you add any product-specific logic."
      primary={primary}
      secondary={secondary}
    />
  );
}

