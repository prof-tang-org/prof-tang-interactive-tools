/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Steady Flow Nozzle",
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
                "No work",
                "Negligible change in gravitational potential energy"
            ]
        },
        {
            "type": "equations",
            "content": [
                "h_2=h_1+\\frac{V_1^2-V_2^2}{2(1000)}",
                "h_1=h(T_1,p_1)",
                "T_2=T(p_2,h_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$h_1$", "definition": "specific enthalpy at the nozzle inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the nozzle exit" },
                { "symbol": "$V_1$", "definition": "velocity at the nozzle inlet" },
                { "symbol": "$V_2$", "definition": "velocity at the nozzle exit" },
                { "symbol": "$T_1$", "definition": "temperature at the nozzle inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the nozzle exit" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the nozzle inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the nozzle exit" }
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
                "Define an open system, i.e., a control volume, for the the nozzle indicated by the dashed line. Apply the first law of thermodynamics to the defined open system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot{Q}-\\dot{W}_{cv}+\\dot{m}\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)$$",
                "Thus, with enthalpy in kJ/kg and velocity in m/s:",
                "$$\\displaystyle h_2=h_1+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-Nozzles.png",
        "alt": "Steady-flow nozzle schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/4.20-eq-Nozzles-calc.js",
            "function": "calculate_nozzles"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working Fluid: steam (Water)",
                "value": ""
            },
            {
                "id": "T1",
                "text": "Inlet temperature, $T_1$ [°C]",
                "value": 350
            },
            {
                "id": "p1",
                "text": "Inlet pressure, $p_1$ [kPa]",
                "value": 4000
            },
            {
                "id": "V1",
                "text": "Inlet velocity, $V_1$ [m/s]",
                "value": 10
            }
        ],
        "inputColumns": 2,
        "inputs": [
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 1000,
                "max": 3000,
                "initialValue": 1700,
                "step": 10
            },
            {
                "type": "slider",
                "id": "V2",
                "text": "Exit velocity, $V_2$ [m/s]",
                "min": 0,
                "max": 600,
                "initialValue": 500,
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
                "id": "T2",
                "text": "Exit temperature, $T_2$ [°C]",
                "decimals": 3
            }
        ],
        "outputColumns": 3,
        // "note": {
        //     "text": "CoolProp calculates the input-dependent inlet enthalpy and exit temperature. The saturated-vapor curves use embedded property tables."
        // }
    },
    "plots": {
        "aspectRatio": 1.5,
        "settings": [
            [
                {
                    "x": "V2",
                    "y": "h2",
                    "width": "33.33%",
                    "xLabel": "$V_2 \\text{ [m/s]}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 0,
                    "xMax": 600,
                    "xTickInterval": 200,
                    "yMin": 2800,
                    "yMax": 3200,
                    "yTickInterval": 100
                },
                {
                    "x": "V2",
                    "y": "T2",
                    "width": "33.33%",
                    "xLabel": "$V_2 \\text{ [m/s]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 600,
                    "xTickInterval": 200,
                    "yMin": 200,
                    "yMax": 400,
                    "yTickInterval": 50
                },
                {
                    "x": "p2",
                    "y": "T2",
                    "width": "33.33%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 1000,
                    "xMax": 3000,
                    "xTickInterval": 500,
                    "yMin": 200,
                    "yMax": 400,
                    "yTickInterval": 50
                }
            ],
            [
                {
                    "x": "h2",
                    "y": "p2",
                    "width": "50%",
                    "xLabel": "$h \\text{ [kJ/kg]}$",
                    "yLabel": "$p \\text{ [kPa]}$",
                    "xMin": 2600,
                    "xMax": 3200,
                    "xTickInterval": 100,
                    "yMin": 0,
                    "yMax": 5000,
                    "yTickInterval": 1000,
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
                    "xMin": 2600,
                    "xMax": 3200,
                    "xTickInterval": 100,
                    "yMin": 200,
                    "yMax": 400,
                    "yTickInterval": 50,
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
            "CoolProp is used to evaluate the steam properties.",
            "The saturated vapor curve is presented in green dashed lines on the $p$-$h$ and $T$-$h$ diagrams."
        ]
    }
};
