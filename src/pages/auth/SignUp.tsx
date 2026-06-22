import { useState } from "react";
import { GraduationCap, ArrowRight, Loader2 } from "lucide-react";
import { ButtonBrutalist } from "../../components/ui/ButtonBrutalist";
import { OAuthGoogle } from "../../components/oauth/OAuthGoogle";
import { register } from "../../services/auth.service";
import { ApiError } from "../../lib/api";

export default function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== passwordConfirmation) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await register(firstName, lastName, email, password);
      window.location.href = "/dashboard/classes";
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message || "Registration failed. Please try again.");
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <article className="bg-white border-2 border-emerald-700 rounded-sm">
        <div className="h-2 w-full bg-emerald-700" />

        <div className="p-8 pt-7">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-stone-900 flex flex-col items-center justify-center gap-2">
              <GraduationCap className="w-12 h-12 text-emerald-700" />
              Join us!
            </h2>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border-2 border-red-700 text-red-700 text-sm font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex gap-4">
              <div className="flex flex-col gap-1.5 flex-1">
                <label
                  htmlFor="firstName"
                  className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
                >
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                             placeholder:text-stone-400
                             focus:outline-none focus:border-stone-900 focus:bg-white
                             transition-colors duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <label
                  htmlFor="lastName"
                  className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                             placeholder:text-stone-400
                             focus:outline-none focus:border-stone-900 focus:bg-white
                             transition-colors duration-200"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
              >
                Email address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                           placeholder:text-stone-400
                           focus:outline-none focus:border-stone-900 focus:bg-white
                           transition-colors duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
              >
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                           placeholder:text-stone-400
                           focus:outline-none focus:border-stone-900 focus:bg-white
                           transition-colors duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="passwordConfirmation"
                className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
              >
                Password Confirmation
              </label>
              <input
                type="password"
                name="passwordConfirmation"
                id="passwordConfirmation"
                placeholder="••••••••"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
                className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                           placeholder:text-stone-400
                           focus:outline-none focus:border-stone-900 focus:bg-white
                           transition-colors duration-200"
              />
            </div>

            <ButtonBrutalist
              name={loading ? "Creating account..." : "Sign Up"}
              icon={loading ? Loader2 : ArrowRight}
              iconSize={18}
              disabled={loading}
            />
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="text-xs text-stone-400 font-medium uppercase tracking-wider">
              or Google
            </span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          <OAuthGoogle />

          <div className="mt-6 pt-6 border-t border-stone-100">
            <p className="text-xs text-stone-500 leading-relaxed">
              By signing up, you agree to our{" "}
              <a
                href="/terms"
                className="text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 transition-colors"
              >
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a
                href="/privacy"
                className="text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 transition-colors"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
        <div className="h-2 w-full bg-emerald-700" />
      </article>

      <p className="text-center text-sm text-stone-500 mt-6">
        Already have an account?{" "}
        <a
          href="/auth/sign-in"
          className="text-emerald-700 font-semibold hover:text-emerald-800 hover:underline underline-offset-2 transition-colors"
        >
          Sign In
        </a>
      </p>
    </div>
  );
}
