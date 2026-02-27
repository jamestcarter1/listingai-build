const config = {
  tool: {
    name: "ListingAI",
    tagline: "Write better listings in minutes, not hours.",
    primaryColor: "#2563EB",
    supportEmail: "support@email.com",
    aboutText:
      "ListingAI helps real estate agents generate polished, professional property listing descriptions from a few key property details.",
  },
  screens: {
    home: {
      getStartedButton: "Get Started",
    },
    input: {
      title: "Input",
      fields: {
        propertyAddress: {
          label: "Property Address",
          placeholder: "",
          type: "text",
        },
        bedrooms: {
          label: "Bedrooms",
          placeholder: "",
          type: "number",
        },
        bathrooms: {
          label: "Bathrooms",
          placeholder: "",
          type: "number",
        },
        squareFootage: {
          label: "Square Footage",
          placeholder: "",
          type: "number",
        },
        keyFeatures: {
          label: "Key Features",
          placeholder:
            "e.g. renovated kitchen, hardwood floors, large backyard",
          type: "textarea",
        },
        neighborhoodHighlights: {
          label: "Neighborhood Highlights",
          placeholder: "e.g. walkable, top-rated schools, near downtown",
          type: "text",
        },
        askingPrice: {
          label: "Asking Price",
          placeholder: "",
          type: "text",
        },
      },
      generateButton: "Generate Listing Description",
    },
    output: {
      title: "Output",
      copyButton: "Copy to Clipboard",
      generateAgainButton: "Generate Again",
      startOverButton: "Start Over",
      loadingText: "Generating listing description...",
      errorText: "Something went wrong while generating the listing description.",
      slowRequestText: "Still working. This request is taking longer than usual.",
      emptyOutputText: "Generated listing description will appear here.",
    },
    validation: {
      emptyFormText: "Please enter at least one property detail before generating.",
    },
    about: {
      backButtonText: "Back",
      supportPrefix: "For support contact:",
    },
  },
  ai: {
    systemPrompt:
      "You are an expert real estate copywriter with 20 years of experience writing property listings that sell. Your listings are professional, warm, and persuasive. You highlight genuine selling points without exaggeration. You never use clich\u00e9d phrases like 'this won't last long', 'a must see', or 'priced to sell'. You write in a confident, polished tone that appeals to serious buyers. When given property details, produce a 3-paragraph listing description. Paragraph 1: Lead with the property's strongest feature and overall appeal. Paragraph 2: Detail the key features and interior highlights. Paragraph 3: Describe the neighborhood and lifestyle. End with one compelling closing sentence. Do not include a headline. Do not include the price. Write only the description.",
  },
};

module.exports = config;
