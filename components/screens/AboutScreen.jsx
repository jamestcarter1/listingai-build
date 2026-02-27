import config from "../../config";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function AboutScreen() {
  return (
    <Card>
      <CardHeader>
        <CardTitle style={{ color: config.tool.primaryColor }}>{config.tool.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-slate-700">
        <p>{config.tool.aboutText}</p>
        <p>
          {config.screens.about.supportPrefix} {config.tool.supportEmail}
        </p>
      </CardContent>
    </Card>
  );
}
