import AboutScreen from "../../components/screens/AboutScreen";
import config from "../../config";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-8">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <Link className="text-sm underline" href="/">
            {config.screens.about.backButtonText}
          </Link>
        </div>
        <AboutScreen />
      </div>
    </main>
  );
}
