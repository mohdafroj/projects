import { Loader2 } from "lucide-react"

export default function PageLoader() {
    return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-gray-500">
                    Loading page...
                </p>
            </div>
        </div>
    )
}