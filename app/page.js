"use client";

import { useState } from "react";
import config from "../config";
import HomeScreen from "../components/screens/HomeScreen";
import InputScreen from "../components/screens/InputScreen";
import OutputScreen from "../components/screens/OutputScreen";

export default function Page() {
  const [activeScreen, setActiveScreen] = useState("home");
  const [formData, setFormData] = useState({
    propertyAddress: "",
    bedrooms: "",
    bathrooms: "",
    squareFootage: "",
    keyFeatures: "",
    neighborhoodHighlights: "",
    askingPrice: "",
  });
  const [generatedDescription, setGeneratedDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSlowRequest, setIsSlowRequest] = useState(false);
  const [error, setError] = useState("");
  const [inputError, setInputError] = useState("");

  async function handleGenerate() {
    const hasAnyValue = Object.values(formData).some((value) => String(value).trim() !== "");
    if (!hasAnyValue) {
      setInputError(config.screens.validation.emptyFormText);
      return;
    }

    setIsLoading(true);
    setIsSlowRequest(false);
    setError("");
    setInputError("");
    setActiveScreen("output");
    const slowTimer = setTimeout(() => setIsSlowRequest(true), 6000);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || config.screens.output.errorText);
      }

      setGeneratedDescription(payload.description || "");
    } catch (requestError) {
      setGeneratedDescription("");
      setError(requestError.message || config.screens.output.errorText);
    } finally {
      clearTimeout(slowTimer);
      setIsLoading(false);
      setIsSlowRequest(false);
    }
  }

  function handleFieldChange(fieldName, value) {
    setFormData((current) => ({ ...current, [fieldName]: value }));
    if (inputError) {
      setInputError("");
    }
  }

  async function handleCopy() {
    if (!generatedDescription) {
      return;
    }

    try {
      await navigator.clipboard.writeText(generatedDescription);
    } catch {}
  }

  function handleGenerateAgain() {
    setError("");
    setInputError("");
    setActiveScreen("input");
  }

  function handleStartOver() {
    setFormData({
      propertyAddress: "",
      bedrooms: "",
      bathrooms: "",
      squareFootage: "",
      keyFeatures: "",
      neighborhoodHighlights: "",
      askingPrice: "",
    });
    setGeneratedDescription("");
    setError("");
    setInputError("");
    setIsLoading(false);
    setIsSlowRequest(false);
    setActiveScreen("input");
  }

  return (
    <main
      className="min-h-screen bg-white"
      style={{ "--primary-color": config.tool.primaryColor }}
    >
      <section className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-10">
        {activeScreen === "home" && <HomeScreen onGetStarted={() => setActiveScreen("input")} />}
        {activeScreen === "input" && (
          <InputScreen
            formData={formData}
            onFieldChange={handleFieldChange}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            validationError={inputError}
          />
        )}
        {activeScreen === "output" && (
          <OutputScreen
            generatedDescription={generatedDescription}
            isLoading={isLoading}
            isSlowRequest={isSlowRequest}
            error={error}
            onCopy={handleCopy}
            onGenerateAgain={handleGenerateAgain}
            onStartOver={handleStartOver}
          />
        )}
      </section>
    </main>
  );
}
