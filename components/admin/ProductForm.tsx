"use client";

import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import type { ProductFormState } from "@/app/[lang]/admin/actions";
import { getDictionary, LOCALE_NAMES, LOCALES, localePath } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n/client";
import type { ProductFormValues } from "@/lib/product-form";
import { CATEGORIES, STAGES } from "@/lib/products";
import { inputClass } from "./LoginForm";
import PhotoField from "./PhotoField";

type Props = {
  action: (prev: ProductFormState, form: FormData) => Promise<ProductFormState>;
  initial: ProductFormValues;
  isNew: boolean;
};

export default function ProductForm({ action, initial, isNew }: Props) {
  const locale = useLocale();
  const dict = getDictionary(locale);
  const t = dict.admin.form;
  const [state, formAction, pending] = useActionState(action, {});
  const [photoBusy, setPhotoBusy] = useState(false);

  // 出错时显示刚才填的内容；key 改变会让栏位用新的 defaultValue 重新显示
  const v = state.values ?? initial;
  const bad = (name: string) => state.invalid?.includes(name) ?? false;

  return (
    <form action={formAction} className="mt-8 space-y-8">
      <div key={state.attempt ?? 0} className="space-y-8">
        <Section title={t.basics}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.id} hint={t.idHint} invalid={bad("id")} className="sm:col-span-2">
              <input
                name="id"
                defaultValue={v.id}
                required
                readOnly={!isNew}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                className={`${inputClass} font-mono ${isNew ? "" : "cursor-not-allowed bg-gray-100 text-gray-500"}`}
              />
            </Field>
            <Field label={t.category} invalid={bad("category")}>
              <select name="category" defaultValue={v.category} className={inputClass}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {dict.categories[c]}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t.npk} invalid={bad("npk")}>
              <input name="npk" defaultValue={v.npk} placeholder="15-15-15" className={inputClass} />
            </Field>
            <Field label={t.price} invalid={bad("price")}>
              <input
                name="price"
                defaultValue={v.price}
                required
                inputMode="decimal"
                pattern="\d{1,6}(\.\d{1,2})?"
                placeholder="85.00"
                className={inputClass}
              />
            </Field>
            <Field label={t.stock} invalid={bad("stock")}>
              <input name="stock" type="number" min={0} step={1} defaultValue={v.stock} required className={inputClass} />
            </Field>
            <Field label={t.sortOrder} invalid={bad("sortOrder")}>
              <input name="sortOrder" type="number" step={1} defaultValue={v.sortOrder} className={inputClass} />
            </Field>
            <PhotoField
              labels={t}
              defaultValue={v.image}
              invalid={bad("image")}
              productId={v.id}
              onBusyChange={setPhotoBusy}
            />
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium text-forest-900">{t.stages}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {STAGES.map((s) => (
                <label
                  key={s}
                  className="flex cursor-pointer items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-forest-900/15 has-checked:bg-forest-100 has-checked:ring-forest-600"
                >
                  <input type="checkbox" name="stages" value={s} defaultChecked={v.stages.includes(s)} />
                  {dict.stages[s].label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 space-y-2">
            <Checkbox name="published" label={t.published} defaultChecked={v.published} />
            <Checkbox name="featured" label={t.featured} defaultChecked={v.featured} />
          </div>
        </Section>

        {LOCALES.map((l) => (
          <Section key={l} title={t.content(LOCALE_NAMES[l])} lang={l}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.name} invalid={bad(`name.${l}`)}>
                <input name={`name.${l}`} defaultValue={v.name[l]} required className={inputClass} />
              </Field>
              <Field label={t.weight} invalid={bad(`weight.${l}`)}>
                <input name={`weight.${l}`} defaultValue={v.weight[l]} required className={inputClass} />
              </Field>
              <Field label={t.shortDesc} invalid={bad(`shortDesc.${l}`)} className="sm:col-span-2">
                <input name={`shortDesc.${l}`} defaultValue={v.shortDesc[l]} required className={inputClass} />
              </Field>
              <Field label={t.description} invalid={bad(`description.${l}`)} className="sm:col-span-2">
                <textarea
                  name={`description.${l}`}
                  defaultValue={v.description[l]}
                  required
                  rows={3}
                  className={inputClass}
                />
              </Field>
              <Field label={t.usage} invalid={bad(`usage.${l}`)} className="sm:col-span-2">
                <textarea
                  name={`usage.${l}`}
                  defaultValue={v.usage[l].join("\n")}
                  required
                  rows={4}
                  className={inputClass}
                />
              </Field>
            </div>
          </Section>
        ))}
      </div>

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center justify-end gap-3 border-t border-forest-900/10 bg-cream/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        {state.error && (
          <p role="alert" className="mr-auto text-sm font-medium text-red-700">
            {state.error}
          </p>
        )}
        <Link
          href={localePath(locale, "/admin")}
          className="rounded-full px-6 py-2.5 font-semibold text-forest-800 ring-1 ring-forest-900/20 hover:bg-forest-50"
        >
          {t.cancel}
        </Link>
        <button
          type="submit"
          disabled={pending || photoBusy}
          className="rounded-full bg-forest-800 px-8 py-2.5 font-semibold text-white transition hover:bg-forest-700 disabled:opacity-60"
        >
          {pending ? t.saving : t.save}
        </button>
      </div>
    </form>
  );
}

function Section({ title, lang, children }: { title: string; lang?: string; children: ReactNode }) {
  return (
    <section lang={lang} className="rounded-2xl border border-forest-900/10 bg-white p-6">
      <h2 className="mb-4 font-bold text-forest-900">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  hint,
  invalid,
  className = "",
  children,
}: {
  label: string;
  hint?: string;
  invalid: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label
      className={`block text-sm font-medium text-forest-900 ${className} ${
        invalid ? "[&_input]:border-red-500 [&_select]:border-red-500 [&_textarea]:border-red-500 text-red-700" : ""
      }`}
    >
      {label}
      {children}
      {hint && <span className="mt-1 block text-xs font-normal text-gray-500">{hint}</span>}
    </label>
  );
}

function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked: boolean }) {
  return (
    <label className="flex items-center gap-2 text-sm text-forest-900">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-4 w-4 accent-forest-700" />
      {label}
    </label>
  );
}
