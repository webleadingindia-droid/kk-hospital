"use client";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Eye, EyeOff } from "lucide-react";
import { login } from "@/app/admin/actions";
import { button, input } from "./ui";

function Submit() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className={`${button} mt-6 w-full py-3`}>{pending ? "Logging in…" : "Log in"}</button>;
}

export function LoginForm({ failed }: { failed: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <form action={login} className="mt-6">
      {failed && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">Login failed. Check your email and password.</p>}
      <label className="block text-sm font-medium">Email<input type="email" name="email" autoComplete="username" required className={input} /></label>
      <label className="mt-4 block text-sm font-medium" htmlFor="password">Password</label>
      <div className="relative">
        <input id="password" type={show ? "text" : "password"} name="password" autoComplete="current-password" required className={`${input} pr-12`} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 mt-1.5 px-3.5 text-ink-soft">
          {show ? <EyeOff className="h-4.5 w-4.5" aria-hidden /> : <Eye className="h-4.5 w-4.5" aria-hidden />}
        </button>
      </div>
      <Submit />
    </form>
  );
}
