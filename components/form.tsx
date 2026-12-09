"use client";
import { useState } from "react";
import { useT } from "../lib/i18n";

export type Values = Record<string, string>;
export type FieldDef = { name: string; label: string; type?: string; required?: boolean; options?: [string, string][]; wide?: boolean };

export function useValidate() {
  const t = useT();
  return (defs: FieldDef[], v: Values) => {
    const e: Values = {};
    for (const d of defs) {
      const x = (v[d.name] ?? "").trim();
      if (d.required && !x) e[d.name] = t("This field is required.", "هذا الحقل مطلوب.");
      else if (x && d.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)) e[d.name] = t("Enter a valid email address.", "أدخل بريداً إلكترونياً صحيحاً.");
      else if (x && d.type === "tel" && !/^[+\d][\d\s()-]{6,}$/.test(x)) e[d.name] = t("Enter a valid phone number.", "أدخل رقم هاتف صحيحاً.");
    }
    return e;
  };
}

export function Fields({ defs, v, errors, set }: { defs: FieldDef[]; v: Values; errors: Values; set: (k: string, x: string) => void }) {
  const t = useT();
  return (<div className="grid gap-7 sm:grid-cols-2">
    {defs.map((d) => {
      const common = { id: d.name, name: d.name, value: v[d.name] ?? "", className: "field text-base", "aria-invalid": !!errors[d.name], "aria-describedby": errors[d.name] ? `${d.name}-e` : undefined, onChange: (e: { target: { value: string } }) => set(d.name, e.target.value) };
      return (<div key={d.name} className={d.wide || d.type === "textarea" ? "sm:col-span-2" : ""}>
        <label htmlFor={d.name} className="text-sm font-semibold">{d.label}{d.required && " *"}</label>
        {d.options ? <select {...common}><option value="">{t("Select", "اختر")}</option>{d.options.map(([val, l]) => <option key={val} value={val}>{l}</option>)}</select>
          : d.type === "textarea" ? <textarea {...common} rows={4} maxLength={4000} /> : <input {...common} type={d.type ?? "text"} maxLength={200} />}
        {errors[d.name] && <span id={`${d.name}-e`} className="err text-sm">{errors[d.name]}</span>}
      </div>);
    })}
  </div>);
}


export function useSend(type: "contact" | "project") {
  const t = useT();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "error">("idle");
  const send = async (fields: Values, website: string) => {
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, fields, website }) });
      const j = await r.json();
      setState(j.ok ? "sent" : j.error === "not_configured" || j.error === "rate_limited" ? j.error : "error");
    } catch { setState("error"); }
  };
  const message = {
    idle: "", sending: t("Sending…", "جارٍ الإرسال…"),
    sent: t("Your message has been sent. Thank you.", "تم إرسال رسالتك. شكراً لك."),
    not_configured: t("Not sent: online submission is not set up yet. Please email info@mpro9.com.", "لم يُرسل: الإرسال عبر الموقع غير مُفعّل بعد. يرجى مراسلتنا على info@mpro9.com."),
    rate_limited: t("Not sent: too many attempts. Try again in a few minutes.", "لم يُرسل: محاولات كثيرة. أعد المحاولة بعد دقائق."),
    error: t("Not sent. Please try again or email info@mpro9.com.", "لم يُرسل. أعد المحاولة أو راسلنا على info@mpro9.com."),
  }[state];
  return { state, send, message };
}
export const Honeypot = () => <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-0 w-0 opacity-0" />;
