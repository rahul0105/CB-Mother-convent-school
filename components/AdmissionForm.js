"use client";
// Client Component: controlled inputs, validation and a success state.

import { useState } from "react";
import Icon from "./Icons";
import { site, t, whatsappLink } from "@/lib/site";

const emptyForm = { student: "", grade: "", parent: "", mobile: "", area: "", note: "" };

function validate(form, ui, lang) {
  const errors = {};
  if (form.student.trim().length < 2) errors.student = t(ui.errName, lang);
  if (!form.grade) errors.grade = t(ui.errClass, lang);
  if (form.parent.trim().length < 2) errors.parent = t(ui.errParent, lang);
  if (!/^[6-9]\d{9}$/.test(form.mobile)) errors.mobile = t(ui.errMobile, lang);
  return errors;
}

export default function AdmissionForm({ lang }) {
  const ui = site.ui;
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(form, ui, lang);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const lines =
      lang === "hi"
        ? [
            `नमस्ते, ${t(site.name, "hi")} में प्रवेश के लिए पूछताछ:`,
            `बच्चे का नाम: ${form.student}`,
            `कक्षा: ${form.grade}`,
            `अभिभावक: ${form.parent}`,
            `मोबाइल: ${form.mobile}`,
            form.area && `गाँव/मोहल्ला: ${form.area}`,
            form.note && `संदेश: ${form.note}`,
          ]
        : [
            `Hello, admission enquiry for ${t(site.name, "en")}:`,
            `Child: ${form.student}`,
            `Class: ${form.grade}`,
            `Parent: ${form.parent}`,
            `Mobile: ${form.mobile}`,
            form.area && `Area: ${form.area}`,
            form.note && `Message: ${form.note}`,
          ];

    window.open(whatsappLink(lines.filter(Boolean).join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const inputClass = (field) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-base outline-none transition focus:border-plum focus:ring-4 focus:ring-plum/15 ${
      errors[field] ? "border-plum" : "border-ink/15"
    }`;

  const Error = ({ field }) =>
    errors[field] ? <span className="mt-1 block font-medium text-plum">{errors[field]}</span> : null;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl shadow-plum/10 sm:p-8">
      <h3 className="font-display text-2xl font-semibold">{t(ui.formTitle, lang)}</h3>
      <p className="mt-2 text-ink/65">{t(ui.formText, lang)}</p>

      {sent ? (
        <div className="py-10 text-center" role="status">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sun-soft text-plum">
            <Icon name="check" className="h-7 w-7" />
          </span>
          <p className="mt-5 text-xl font-bold">{t(ui.sentTitle, lang)}</p>
          <p className="mt-2 text-ink/70">{t(ui.sentText, lang)}</p>
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setSent(false);
            }}
            className="mt-6 font-semibold text-plum underline underline-offset-4"
          >
            {t(ui.again, lang)}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            {t(ui.studentName, lang)}
            <input name="student" value={form.student} onChange={handleChange} className={inputClass("student")} />
            <Error field="student" />
          </label>

          <label className="text-sm font-semibold">
            {t(ui.classLabel, lang)}
            <select name="grade" value={form.grade} onChange={handleChange} className={inputClass("grade")}>
              <option value="">{t(ui.classSelect, lang)}</option>
              {site.admission.classOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <Error field="grade" />
          </label>

          <label className="text-sm font-semibold">
            {t(ui.parentName, lang)}
            <input name="parent" value={form.parent} onChange={handleChange} className={inputClass("parent")} autoComplete="name" />
            <Error field="parent" />
          </label>

          <label className="text-sm font-semibold">
            {t(ui.mobile, lang)}
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              inputMode="numeric"
              maxLength={10}
              className={inputClass("mobile")}
              autoComplete="tel-national"
            />
            <Error field="mobile" />
          </label>

          <label className="text-sm font-semibold sm:col-span-2">
            {t(ui.area, lang)}
            <input name="area" value={form.area} onChange={handleChange} className={inputClass("area")} />
          </label>

          <label className="text-sm font-semibold sm:col-span-2">
            {t(ui.note, lang)}
            <textarea name="note" rows={3} value={form.note} onChange={handleChange} className={inputClass("note")} />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-4 font-semibold text-white transition hover:bg-plum-dark sm:col-span-2"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            {t(ui.submit, lang)}
          </button>
        </form>
      )}
    </div>
  );
}
