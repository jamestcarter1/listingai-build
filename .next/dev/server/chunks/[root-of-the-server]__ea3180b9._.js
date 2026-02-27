module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/config.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

const config = {
    tool: {
        name: "ListingAI",
        tagline: "Write better listings in minutes, not hours.",
        primaryColor: "#2563EB",
        supportEmail: "support@email.com",
        aboutText: "ListingAI helps real estate agents generate polished, professional property listing descriptions from a few key property details."
    },
    screens: {
        home: {
            getStartedButton: "Get Started"
        },
        input: {
            fields: {
                propertyAddress: {
                    label: "Property Address",
                    placeholder: "",
                    type: "text"
                },
                bedrooms: {
                    label: "Bedrooms",
                    placeholder: "",
                    type: "number"
                },
                bathrooms: {
                    label: "Bathrooms",
                    placeholder: "",
                    type: "number"
                },
                squareFootage: {
                    label: "Square Footage",
                    placeholder: "",
                    type: "number"
                },
                keyFeatures: {
                    label: "Key Features",
                    placeholder: "e.g. renovated kitchen, hardwood floors, large backyard",
                    type: "textarea"
                },
                neighborhoodHighlights: {
                    label: "Neighborhood Highlights",
                    placeholder: "e.g. walkable, top-rated schools, near downtown",
                    type: "text"
                },
                askingPrice: {
                    label: "Asking Price",
                    placeholder: "",
                    type: "text"
                }
            },
            generateButton: "Generate Listing Description"
        },
        output: {
            copyButton: "Copy to Clipboard",
            generateAgainButton: "Generate Again",
            startOverButton: "Start Over",
            loadingText: "Generating listing description...",
            errorText: "Something went wrong while generating the listing description."
        },
        about: {
            supportPrefix: "For support contact:"
        }
    },
    ai: {
        systemPrompt: "You are an expert real estate copywriter with 20 years of experience writing property listings that sell. Your listings are professional, warm, and persuasive. You highlight genuine selling points without exaggeration. You never use clich\u00e9d phrases like 'this won't last long', 'a must see', or 'priced to sell'. You write in a confident, polished tone that appeals to serious buyers. When given property details, produce a 3-paragraph listing description. Paragraph 1: Lead with the property's strongest feature and overall appeal. Paragraph 2: Detail the key features and interior highlights. Paragraph 3: Describe the neighborhood and lifestyle. End with one compelling closing sentence. Do not include a headline. Do not include the price. Write only the description."
    }
};
module.exports = config;
}),
"[project]/lib/openai.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateListingDescription",
    ()=>generateListingDescription
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/config.js [app-route] (ecmascript)");
;
function buildUserPrompt(formData) {
    return [
        `Property Address: ${formData.propertyAddress || ""}`,
        `Bedrooms: ${formData.bedrooms || ""}`,
        `Bathrooms: ${formData.bathrooms || ""}`,
        `Square Footage: ${formData.squareFootage || ""}`,
        `Key Features: ${formData.keyFeatures || ""}`,
        `Neighborhood Highlights: ${formData.neighborhoodHighlights || ""}`,
        `Asking Price: ${formData.askingPrice || ""}`
    ].join("\n");
}
async function generateListingDescription(formData) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        throw new Error("OPENAI_API_KEY is not set.");
    }
    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            input: [
                {
                    role: "system",
                    content: [
                        {
                            type: "input_text",
                            text: __TURBOPACK__imported__module__$5b$project$5d2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ai.systemPrompt
                        }
                    ]
                },
                {
                    role: "user",
                    content: [
                        {
                            type: "input_text",
                            text: buildUserPrompt(formData)
                        }
                    ]
                }
            ]
        })
    });
    const data = await response.json();
    if (!response.ok) {
        const apiError = data?.error?.message || "OpenAI API request failed.";
        throw new Error(apiError);
    }
    const text = data?.output_text || data?.output?.[0]?.content?.map((part)=>part?.text || "").join("").trim();
    if (!text) {
        throw new Error("OpenAI API returned an empty response.");
    }
    return text;
}
}),
"[project]/app/api/generate/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/openai.js [app-route] (ecmascript)");
;
async function POST(request) {
    try {
        const formData = await request.json();
        const description = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$openai$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateListingDescription"])(formData || {});
        return Response.json({
            description
        });
    } catch (error) {
        return Response.json({
            error: error.message || "Failed to generate listing description."
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ea3180b9._.js.map