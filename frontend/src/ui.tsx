import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ArrowUpRight, Loader2, X } from "lucide-react";
import { errorMessage } from "./api";
import { useI18n } from "./i18n";

export function Badge({
  children,
  tone = "",
}: {
  children: ReactNode;
  tone?: string;
}) {
  const { t } = useI18n();
  const content = typeof children === "string" ? t(children) : children;
  return <span className={`badge ${tone}`}>{content}</span>;
}
export function Empty({
  title = "Nothing here yet",
  detail = "Create your first record to get started.",
}: {
  title?: string;
  detail?: string;
}) {
  const { t } = useI18n();
  return (
    <div className="empty">
      <span className="empty-icon">✦</span>
      <h3>{t(title)}</h3>
      <p>{t(detail)}</p>
    </div>
  );
}
export function Field({
  label,
  children,
  full = false,
}: {
  label: string;
  children: ReactNode;
  full?: boolean;
}) {
  const { t } = useI18n();
  return (
    <label className={`field ${full ? "full" : ""}`}>
      <span>{t(label)}</span>
      {children}
    </label>
  );
}
export function Stat({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string;
  hint: string;
  icon: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <article className="stat">
      <div className="stat-top">
        <span>{t(label)}</span>
        <div className="stat-icon">{icon}</div>
      </div>
      <strong>{value}</strong>
      <div className="stat-hint">
        <ArrowUpRight size={14} />
        {t(hint)}
      </div>
    </article>
  );
}
export function Modal({
  title,
  subtitle,
  children,
  close,
  save,
  submitLabel = "Save",
  wide = false,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  close: () => void;
  save?: (form: FormData) => Promise<void>;
  submitLabel?: string;
  wide?: boolean;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current
      ?.querySelector<HTMLElement>("input, select, textarea, button")
      ?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape" && !busy) close();
      if (event.key === "Tab") {
        const items = [
          ...(ref.current?.querySelectorAll<HTMLElement>(
            "button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]",
          ) ?? []),
        ];
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      before?.focus();
    };
  }, [close, busy]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!save || busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      await save(form);
      close();
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="modal-backdrop">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={t(title)}
        className={`modal ${wide ? "wide" : ""}`}
      >
        <header>
          <div>
            <h2>{t(title)}</h2>
            {subtitle && <p>{t(subtitle)}</p>}
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label={t("Close dialog")}
            disabled={busy}
            onClick={close}
          >
            <X size={20} />
          </button>
        </header>
        <form onSubmit={submit}>
          <fieldset disabled={busy} className="modal-fields">
            <div className="modal-body">
              {children}
              {error && (
                <div className="error" role="alert">
                  {error}
                </div>
              )}
            </div>
          </fieldset>
          {save && (
            <footer>
              <button
                type="button"
                className="button secondary"
                disabled={busy}
                onClick={close}
              >
                {t("Cancel")}
              </button>
              <button className="button" disabled={busy}>
                {busy && <Loader2 className="spin" size={16} />}
                {busy ? t("Saving…") : t(submitLabel)}
              </button>
            </footer>
          )}
        </form>
      </div>
    </div>
  );
}
