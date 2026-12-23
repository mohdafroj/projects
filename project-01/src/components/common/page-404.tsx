import { Link } from "react-router-dom";
import { PageEndponts } from "@/constants/page-endpoints";
export default function Page404() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center">
            <h1 className="text-8xl font-bold text-primary">404</h1>

            <h2 className="mt-4 text-2xl font-semibold">
                Page Not Found
            </h2>

            <p className="mt-2 text-gray-500">
                Sorry, the page you are looking for does not exist.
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