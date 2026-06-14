import { ButtonBrutalist } from "../../components/ui/ButtonBrutalist"
import { ArrowBigLeftIcon } from "lucide-react"

export function Error404(){
    return(
        <div className="w-full max-w-lg min-h-100 max-h-125 flex flex-col items-center justify-center">
            <h1 className="text-8xl font-semibold text-stone-900 flex flex-col items-center justify-center gap-2 mb-4">404</h1>
            <h1 className="text-5xl font-semibold text-stone-900 flex flex-col items-center justify-center gap-2 mb-4">Page Not Found</h1>
            <p className="mb-8">This page has not been found or it does not exist</p>
            <ButtonBrutalist name="Go Back" className="w-60" icon={ArrowBigLeftIcon}/>
        </div>
    )
}