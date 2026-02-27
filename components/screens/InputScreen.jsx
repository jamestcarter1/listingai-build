import config from "../../config";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";

export default function InputScreen({
  formData,
  onFieldChange,
  onGenerate,
  isLoading,
  validationError,
}) {
  const fields = config.screens.input.fields;

  function handleSubmit(event) {
    event.preventDefault();
    onGenerate();
  }

  return (
    <Card className="screen-fade rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-slate-900">{config.screens.input.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{fields.propertyAddress.label}</label>
            <Input
              type={fields.propertyAddress.type}
              placeholder={fields.propertyAddress.placeholder}
              value={formData.propertyAddress}
              onChange={(event) => onFieldChange("propertyAddress", event.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">{fields.bedrooms.label}</label>
              <Input
                type={fields.bedrooms.type}
                placeholder={fields.bedrooms.placeholder}
                value={formData.bedrooms}
                onChange={(event) => onFieldChange("bedrooms", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">{fields.bathrooms.label}</label>
              <Input
                type={fields.bathrooms.type}
                placeholder={fields.bathrooms.placeholder}
                value={formData.bathrooms}
                onChange={(event) => onFieldChange("bathrooms", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">{fields.squareFootage.label}</label>
              <Input
                type={fields.squareFootage.type}
                placeholder={fields.squareFootage.placeholder}
                value={formData.squareFootage}
                onChange={(event) => onFieldChange("squareFootage", event.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{fields.keyFeatures.label}</label>
            <Textarea
              placeholder={fields.keyFeatures.placeholder}
              value={formData.keyFeatures}
              onChange={(event) => onFieldChange("keyFeatures", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{fields.neighborhoodHighlights.label}</label>
            <Input
              type={fields.neighborhoodHighlights.type}
              placeholder={fields.neighborhoodHighlights.placeholder}
              value={formData.neighborhoodHighlights}
              onChange={(event) => onFieldChange("neighborhoodHighlights", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">{fields.askingPrice.label}</label>
            <Input
              type={fields.askingPrice.type}
              placeholder={fields.askingPrice.placeholder}
              value={formData.askingPrice}
              onChange={(event) => onFieldChange("askingPrice", event.target.value)}
            />
          </div>
          {validationError && <p className="text-sm text-red-600">{validationError}</p>}
          <Button type="submit" className="w-full sm:w-auto" disabled={isLoading}>
            {isLoading ? config.screens.output.loadingText : config.screens.input.generateButton}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
