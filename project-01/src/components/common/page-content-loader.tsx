import { Loader2 } from "lucide-react"

interface PageContentLoaderProps {
    height?: string
    message?: string
}

export default function PageContentLoader({
    height = "min-h-[40vh]",
    message = "Loading data...",
}: PageContentLoaderProps) {
    return (
        <div className={`flex ${height} items-center justify-center`}>
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-gray-500">
                    {message}
                </p>
            </div>
        </div>
    )
}