import config from "../../config";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

export default function OutputScreen({
  generatedDescription,
  isLoading,
  isSlowRequest,
  error,
  onCopy,
  onGenerateAgain,
  onStartOver,
}) {
  let bodyText = generatedDescription;

  if (isLoading) {
    bodyText = config.screens.output.loadingText;
  }

  if (!isLoading && !generatedDescription && !error) {
    bodyText = config.screens.output.emptyOutputText;
  }

  return (
    <Card className="screen-fade rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-slate-900">{config.screens.output.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Card>
          <CardContent className="whitespace-pre-wrap pt-6 text-sm leading-7 text-slate-700">
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <span className="spinner h-4 w-4 rounded-full border-2 border-slate-300 border-t-slate-700" />
                {bodyText}
              </span>
            ) : (
              bodyText
            )}
          </CardContent>
        </Card>
        {isLoading && isSlowRequest && <p className="text-sm text-slate-600">{config.screens.output.slowRequestText}</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Button type="button" onClick={onCopy} disabled={isLoading || !generatedDescription}>
            {config.screens.output.copyButton}
          </Button>
          <Button type="button" onClick={onGenerateAgain} disabled={isLoading}>
            {config.screens.output.generateAgainButton}
          </Button>
          <Button type="button" variant="outline" onClick={onStartOver} disabled={isLoading}>
            {config.screens.output.startOverButton}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
