/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Compressors",
    "layout": {
        "grid": [
            {
                "desktop": "1.2fr 0.8fr",
                "mobile": "100%"
            },
            {
                "desktop": "0.6fr 1.4fr",
                "mobile": "100%"
            }
        ]
    },
    "equationElements": [
        {
            "type": "assumptions",
            "content": [
                "Steady-state operation",
                "One-dimensional flow",
                "Negligible heat transfer",
                "Negligible changes in kinetic energy and gravitational potential energy"
            ]
        },
        {
            "type": "equations",
            "content": [
                "\\dot W_{cp}=-\\dot W_{cv}=\\dot m(h_2-h_1)",
                "h_1=h(T_1,p_1)",
                "h_2=h(T_2,p_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\dot W_{cp}$", "definition": "power input to the compressor" },
                { "symbol": "$\\dot W_{cv}$", "definition": "power done by the defined system" },
                { "symbol": "$\\dot m$", "definition": "mass flow rate" },
                { "symbol": "$h_1$", "definition": "specific enthalpy at the compressor inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the compressor exit" },
                { "symbol": "$T_1$", "definition": "temperature at the compressor inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the compressor exit" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the compressor inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the compressor exit" }
            ]
        }
    ],
    "derivationElements": [
        {
            "type": "header",
            "text": "Derivation"
        },
        {
            "type": "note",
            "text": [
                "Define an open system, i.e., a control volume, for the compressor indicated by the dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=-\\dot W_{cv}+\\dot m(h_1-h_2)$$",
                "Thus, the compressor power input is:",
                "$$\\displaystyle \\dot W_{cp}=-\\dot W_{cv}=\\dot m(h_2-h_1)$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-Compressors.png",
        "alt": "Steady-flow compressor schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/4.20-eq-Compressors-calc.js",
            "function": "calculate_compressors"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working fluid: R134a",
                "value": ""
            },
            {
                "id": "mdot",
                "text": "Mass flow rate, $\\dot m$ [kg/s]",
                "value": 0.05
            },
            {
                "id": "T1",
                "text": "Inlet temperature, $T_1$ [°C]",
                "value": 15
            },
            {
                "id": "p1",
                "text": "Inlet pressure, $p_1$ [kPa]",
                "value": 400
            }
        ],
        "inputColumns": 3,
        "inputs": [
            {
                "type": "slider",
                "id": "T2",
                "text": "Exit temperature, $T_2$ [°C]",
                "min": 70,
                "max": 95,
                "initialValue": 75,
                "step": 1
            },
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 1000,
                "max": 1500,
                "initialValue": 1400,
                "step": 10
            }
        ],
        "outputs": [
            {
                "id": "h1",
                "text": "Inlet enthalpy, $h_1$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "h2",
                "text": "Exit enthalpy, $h_2$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "Wcp",
                "text": "Compressor power input, $\\dot W_{cp}$ [kW]",
                "decimals": 3
            }
        ],
        "outputColumns": 3,
        // "note": {
        //     "text": "A positive compressor power means work is done on the system."
        // }
    },
    "plots": {
        "aspectRatio": 1.5,
        "settings": [
            [
                {
                    "x": "p2",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 1000,
                    "xMax": 1500,
                    "xTickInterval": 100,
                    "yMin": 420,
                    "yMax": 490,
                    "yTickInterval": 10
                },
                {
                    "x": "T2",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$T_2 \\text{ [°C]}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 70,
                    "xMax": 95,
                    "xTickInterval": 5,
                    "yMin": 420,
                    "yMax": 490,
                    "yTickInterval": 10
                }
            ],
            [
                {
                    "x": "p2",
                    "y": "Wcp",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$\\dot W_{cp} \\text{ [kW]}$",
                    "xMin": 1000,
                    "xMax": 1500,
                    "xTickInterval": 100,
                    "yMin": 0,
                    "yMax": 4,
                    "yTickInterval": 0.5
                },
                {
                    "x": "T2",
                    "y": "Wcp",
                    "width": "50%",
                    "xLabel": "$T_2 \\text{ [°C]}$",
                    "yLabel": "$\\dot W_{cp} \\text{ [kW]}$",
                    "xMin": 70,
                    "xMax": 95,
                    "xTickInterval": 5,
                    "yMin": 0,
                    "yMax": 4,
                    "yTickInterval": 0.5
                }
            ],
            [
                {
                    "x": "h2",
                    "y": "p2",
                    "width": "50%",
                    "xLabel": "$h \\text{ [kJ/kg]}$",
                    "yLabel": "$p \\text{ [kPa]}$",
                    "xMin": 380,
                    "xMax": 500,
                    "xTickInterval": 20,
                    "yMin": 0,
                    "yMax": 2000,
                    "yTickInterval": 500,
                    "showPoint": false,
                    "series": [
                        {
                            "points": "sat_vapor_ph",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "ph_process",
                            "pointsColor": "#2563eb",
                            "pointRadius": 4,
                            "pointColors": ["#2563eb", "#2563eb"],
                            "pointLabels": [
                                { "text": "$1$", "offset": [8, 0] },
                                { "text": "$2$", "offset": [8, 0] }
                            ]
                        }
                    ]
                },
                {
                    "x": "h2",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$h \\text{ [kJ/kg]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 380,
                    "xMax": 500,
                    "xTickInterval": 20,
                    "yMin": 0,
                    "yMax": 120,
                    "yTickInterval": 20,
                    "showPoint": false,
                    "series": [
                        {
                            "points": "sat_vapor_th",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "th_process",
                            "pointsColor": "#2563eb",
                            "pointRadius": 4,
                            "pointColors": ["#2563eb", "#2563eb"],
                            "pointLabels": [
                                { "text": "$1$", "offset": [8, 0] },
                                { "text": "$2$", "offset": [8, 0] }
                            ]
                        }
                    ]
                }
            ]
        ],
        "text": [
            "CoolProp is used to evaluate the R134a properties.",
            "The saturated vapor curve is presented in green dashed lines on the $p$-$h$ and $T$-$h$ diagrams."
        ]
    }
};
