import { PageEndponts } from "@/constants/page-endpoints";
import { isRouteErrorResponse, useRouteError, Link } from "react-router-dom";

export default function PageError() {
    const error = useRouteError();

    let title = "Something went wrong";
    let message = "An unexpected error occurred.";

    if (isRouteErrorResponse(error)) {
        title = `${error.status} ${error.statusText}`;

        if (error.status === 404) {
            message = "The page you are looking for does not exist.";
        }
    } else if (error instanceof Error) {
        message = error.message;
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center">
            <h1 className="text-5xl font-bold text-red-600">
                Error
            </h1>

            <h2 className="mt-4 text-2xl font-semibold">
                {title}
            </h2>

            <p className="mt-2 text-gray-500">
                {message}
            </p>

            <Link
                to={PageEndponts.ROOT_URL}
                className="mt-6 rounded px-5 py-2 border-1 bg-gray-200 font-semibold"
            >
                Go to Home
            </Link>
        </div>
    );
}