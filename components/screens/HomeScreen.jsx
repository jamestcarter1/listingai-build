import config from "../../config";
import { Button } from "../ui/button";

export default function HomeScreen({ onGetStarted }) {
  return (
    <section className="screen-fade flex min-h-[52vh] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-center shadow-sm sm:px-8">
      <h1 className="text-3xl font-bold sm:text-4xl" style={{ color: config.tool.primaryColor }}>
        {config.tool.name}
      </h1>
      <p className="mt-3 max-w-xl text-base text-slate-600 sm:text-lg">{config.tool.tagline}</p>
      <div className="mt-6">
        <Button type="button" onClick={onGetStarted}>
          {config.screens.home.getStartedButton}
        </Button>
      </div>
    </section>
  );
}
