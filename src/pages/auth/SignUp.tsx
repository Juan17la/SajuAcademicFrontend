import { GraduationCap, ArrowRight } from "lucide-react";
import { ButtonBrutalist } from "../../components/ui/ButtonBrutalist";
import { OAuthGoogle } from "../../components/oauth/OAuthGoogle";

export default function SignUp() {
  return (
    <div className="w-full max-w-md">
      {/* Minimalist card — no neobrutalism here */}
      <article className="bg-white border-2 border-emerald-700 rounded-sm">
        {/* Subtle top accent line */}
        <div className="h-2 w-full bg-emerald-700" />

        <div className="p-8 pt-7">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-stone-900 flex flex-col items-center justify-center gap-2">
              <GraduationCap className="w-12 h-12 text-emerald-700" />
              Join us!
            </h2>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-5">
            <div className="flex gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="name"
                    className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
                >
                    Name
                </label>
                <input
                    type="name"
                    name="name"
                    id="name"
                    placeholder="name"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                            placeholder:text-stone-400
                            focus:outline-none focus:border-stone-900 focus:bg-white
                            transition-colors duration-200"
                />
                </div>

                {/* LastName */}
                <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="lastname"
                    className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
                >
                    Last Name
                </label>
                <input
                    type="lastname"
                    name="lastname"
                    id="lastname"
                    placeholder="last name"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                            placeholder:text-stone-400
                            focus:outline-none focus:border-stone-900 focus:bg-white
                            transition-colors duration-200"
                />
                </div>
            </div>
            
            {/* Email */}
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
                className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                           placeholder:text-stone-400
                           focus:outline-none focus:border-stone-900 focus:bg-white
                           transition-colors duration-200"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
                >
                  Password
                </label>
              </div>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                           placeholder:text-stone-400
                           focus:outline-none focus:border-stone-900 focus:bg-white
                           transition-colors duration-200"
                           />
            </div>

            {/* Password Confirmation*/}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password-confirmation"
                  className="text-xs font-semibold text-stone-700 uppercase tracking-wider"
                >
                  Password Confirmation
                </label>
              </div>
              <input
                type="password-confirmation"
                name="password-confirmation"
                id="password-confirmation"
                placeholder="••••••••"
                className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-sm text-sm text-stone-900 
                           placeholder:text-stone-400
                           focus:outline-none focus:border-stone-900 focus:bg-white
                           transition-colors duration-200"
                           />
            </div>

            {/* Submit — neobrutalist style */}
            <ButtonBrutalist name="Sign Up" icon={ArrowRight} iconSize={18} />
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="text-xs text-stone-400 font-medium uppercase tracking-wider">
              or Google
            </span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          {/* Google OAuth — clean, minimalist with subtle neobrutalist hover */}
          <OAuthGoogle/>

          {/* Footer links */}
          <div className="mt-6 pt-6 border-t border-stone-100">
            <p className="text-xs text-stone-500 leading-relaxed">
              By signing in, you agree to our{" "}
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

      {/* Sign up prompt */}
      <p className="text-center text-sm text-stone-500 mt-6">
        Already have an account?{" "}
        <a
          href="/auth/sign-up"
          className="text-emerald-700 font-semibold hover:text-emerald-800 hover:underline underline-offset-2 transition-colors"
        >
          Sign In
        </a>
      </p>
    </div>
  );
}
