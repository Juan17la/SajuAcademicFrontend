import { GoogleIcon } from "../../icons/GoogleIcon";

export function OAuthGoogle(){
    return(
        <button
            type="button"
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white border-2 border-stone-900 text-sm font-medium text-stone-900 
                                shadow-[4px_4px_0_0_#1c1917] transition-all duration-200 
                                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1c1917]
                                active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
            <GoogleIcon className="w-4 h-4" />
            Continue with Google
        </button>
    )
}
