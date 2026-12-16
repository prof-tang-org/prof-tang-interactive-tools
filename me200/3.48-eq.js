/** @type {PageData} */
const pageData = {
    "title": "Specific Heats of Ideal Gases",
    "layout": {
        "grid": [
            {
                "desktop": "1.2fr 0.8fr",
                "mobile": "100%"
            }
        ]
    },
    "equationElements": [
        {
            "type": "assumptions",
            "content": [
                "Ideal gases (Specific heats of ideal gases are functions of temperature only.)"
            ]
        },
        {
            "type": "equations",
            "content": [
                "\\frac{\\bar c_p}{\\bar R} = \\alpha + \\beta T + \\gamma T^2 + \\delta T^3 + \\epsilon T^4",
                "\\bar c_p = \\left(\\frac{\\bar c_p}{\\bar R}\\right)\\bar R",
                "\\bar c_v = \\bar c_p - \\bar R",
                "c_p = \\frac{\\bar c_p}{M}",
                "c_v = \\frac{\\bar c_v}{M}",
                "k = \\frac{\\bar c_p}{\\bar c_v} = \\frac{c_p}{c_v}"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\bar R$", "definition": "universal gas constant" },
                { "symbol": "$\\bar c_p$", "definition": "constant-pressure specific heat on a molar basis" },
                { "symbol": "$T$", "definition": "thermodynamic temperature" },
                { "symbol": "$\\alpha, \\beta, \\gamma, \\delta, \\epsilon$", "definition": "temperature-polynomial coefficients for the selected gas" },
                { "symbol": "$\\bar c_v$", "definition": "constant-volume specific heat on a molar basis" },
                { "symbol": "$M$", "definition": "molar mass" },
                { "symbol": "$c_p$", "definition": "constant-pressure specific heat on a mass basis" },
                { "symbol": "$c_v$", "definition": "constant-volume specific heat on a mass basis" },
                { "symbol": "$k$", "definition": "specific heat ratio" }
            ]
        }
    ],
    "inputOutput": {
        "fixedInputs": [
            {
                "id": "Rbar",
                "text": "Universal gas constant, $\\bar R$ [kJ/(kmol·K)]",
                "value": 8.314
            }
        ],
        "inputs": [
            {
                "type": "dropdown",
                "id": "gas",
                "text": "Gas",
                "choices": [
                    { "text": "Air", "value": "air" },
                    { "text": "CO₂", "value": "co2" },
                    { "text": "H₂", "value": "h2" },
                    { "text": "He", "value": "he" }
                ],
                "initialChoiceIndex": 0
            },
            {
                "type": "display",
                "id": "alpha",
                "text": "Coefficient, $\\alpha$",
                "value": "gas === 'air' ? 3.653 : (gas === 'co2' ? 2.401 : (gas === 'h2' ? 3.057 : 2.5))",
                "notation": "scientific",
                "decimals": 3
            },
            {
                "type": "display",
                "id": "beta",
                "text": "Coefficient, $\\beta$",
                "value": "gas === 'air' ? -1.337e-3 : (gas === 'co2' ? 8.735e-3 : (gas === 'h2' ? 2.677e-3 : 0))",
                "notation": "scientific",
                "decimals": 3
            },
            {
                "type": "display",
                "id": "gamma",
                "text": "Coefficient, $\\gamma$",
                "value": "gas === 'air' ? 3.294e-6 : (gas === 'co2' ? -6.607e-6 : (gas === 'h2' ? -5.810e-6 : 0))",
                "notation": "scientific",
                "decimals": 3
            },
            {
                "type": "display",
                "id": "delta",
                "text": "Coefficient, $\\delta$",
                "value": "gas === 'air' ? -1.913e-9 : (gas === 'co2' ? 2.002e-9 : (gas === 'h2' ? 5.521e-9 : 0))",
                "notation": "scientific",
                "decimals": 3
            },
            {
                "type": "display",
                "id": "epsilon",
                "text": "Coefficient, $\\epsilon$",
                "value": "gas === 'air' ? 2.763e-13 : (gas === 'co2' ? 0 : (gas === 'h2' ? -1.812e-12 : 0))",
                "notation": "scientific",
                "decimals": 3
            },
            {
                "type": "slider",
                "id": "T",
                "text": "Temperature, $T$ [K]",
                "min": 300,
                "max": 1000,
                "step": 1,
                "initialValue": 500
            }
        ],
        "outputs": [
            {
                "id": "M",
                "text": "Molar mass, $M$ [kg/kmol]",
                "type": "calculation",
                "value": "gas === 'air' ? 28.97 : (gas === 'co2' ? 44.01 : (gas === 'h2' ? 2.016 : 4.003))",
                "decimals": 3
            },
            {
                "id": "cp_R",
                "text": "Molar specific heat ratio, $\\bar c_p/\\bar R$",
                "type": "calculation",
                "value": "alpha + beta * T + gamma * pow(T, 2) + delta * pow(T, 3) + epsilon * pow(T, 4)",
                "decimals": 3
            },
            {
                "id": "cpbar",
                "text": "Molar specific heat, $\\bar c_p$ [kJ/(kmol·K)]",
                "type": "calculation",
                "value": "cp_R * Rbar",
                "decimals": 3
            },
            {
                "id": "cvbar",
                "text": "Molar specific heat, $\\bar c_v$ [kJ/(kmol·K)]",
                "type": "calculation",
                "value": "cpbar - Rbar",
                "decimals": 3
            },
            {
                "id": "cp",
                "text": "Mass specific heat, $c_p$ [kJ/(kg·K)]",
                "type": "calculation",
                "value": "cpbar / M",
                "decimals": 3
            },
            {
                "id": "cv",
                "text": "Mass specific heat, $c_v$ [kJ/(kg·K)]",
                "type": "calculation",
                "value": "cvbar / M",
                "decimals": 3
            },
            {
                "id": "k",
                "text": "Specific heat ratio, $k$",
                "type": "calculation",
                "value": "cpbar / cvbar",
                "decimals": 3
            }
        ],
        "outputColumns": 2
    },
    "plots": {
        "aspectRatio": 2,
        "settings": [
            [
                {
                    "x": "T",
                    "y": "cp_R",
                    "xLabel": "$T \\text{ [K]}$",
                    "yLabel": "$\\bar c_p/\\bar R$",
                    "xMin": 200,
                    "xMax": 1200,
                    "xTickInterval": 200,
                    "referenceXRange": [300, 1000],
                    "yMin": 0,
                    "yMax": 7,
                    "yTickInterval": 1,
                    "activeLabel": { "text": "{gas}", "position": "reference" },
                    "reference": [
                        { "gas": "air", "text": "Air", "labelPosition": "right" },
                        { "gas": "co2", "text": "CO₂", "labelPosition": "right" },
                        { "gas": "h2", "text": "H₂", "labelPosition": "right" },
                        { "gas": "he", "text": "He", "labelPosition": "right" }
                    ]
                },
            ],
            [
                {
                    "x": "T",
                    "y": "k",
                    "xLabel": "$T \\text{ [K]}$",
                    "yLabel": "$k$",
                    "xMin": 200,
                    "xMax": 1200,
                    "xTickInterval": 200,
                    "referenceXRange": [300, 1000],
                    "yMin": 1,
                    "yMax": 1.8,
                    "yTickInterval": 0.2,
                    "activeLabel": { "text": "{gas}", "position": "reference" },
                    "reference": [
                        { "gas": "air", "text": "Air", "labelPosition": "right" },
                        { "gas": "co2", "text": "CO₂", "labelPosition": "right" },
                        { "gas": "h2", "text": "H₂", "labelPosition": "right" },
                        { "gas": "he", "text": "He", "labelPosition": "right" }
                    ]
                }
            ]
        ],
        // "text": "Each plot shows the curves for Air, CO₂, H₂, and He. The blue dot marks the selected gas at the input temperature.",
        "text": "Source: M.J. Moran, H.N. Shapiro, D.D. Boettner, and C. M. Bailey, Fundamentals of Engineering Thermodynamics, 9th Edition, Wiley, 2018. The coefficients in the equation for $\\frac{\\bar c_p}{\\bar R}$ were developed for the temperature range 300-1000 K."
    }
};
