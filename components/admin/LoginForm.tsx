"use client";

import { useActionState } from "react";
import type { LoginState } from "@/app/[lang]/admin/actions";
import { useDict } from "@/lib/i18n/client";

export const inputClass =
  "mt-1 block w-full rounded-xl border border-forest-900/20 bg-white px-3 py-2 text-forest-900 outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20";

export default function LoginForm({
  action,
}: {
  action: (prev: LoginState, form: FormData) => Promise<LoginState>;
}) {
  const t = useDict().admin.login;
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <label className="block text-sm font-medium text-forest-900">
        {t.email}
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue={state.email}
          className={inputClass}
        />
      </label>
      <label className="block text-sm font-medium text-forest-900">
        {t.password}
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </label>

      {state.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-forest-800 px-6 py-3 font-semibold text-white transition hover:bg-forest-700 disabled:opacity-60"
      >
        {pending ? t.submitting : t.submit}
      </button>
    </form>
  );
}
