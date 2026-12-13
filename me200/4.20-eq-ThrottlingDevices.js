/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Throttling Devices",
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
                "Negligible heat transfer and $\\dot W_{cv}=0$",
                "Negligible changes in kinetic and gravitational potential energies"
            ]
        },
        {
            "type": "equations",
            "content": [
                "h_2=h_1"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$h_1$", "definition": "specific enthalpy at the throttling device inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the throttling device exit" }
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
                "Define an open system, i.e., a control volume, for the throttling device as indicated by the dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=h_1-h_2$$",
                "Thus, the throttling process is isenthalpic:",
                "$$\\displaystyle h_2=h_1$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-ThrottlingDevices.png",
        "alt": "Steady-flow throttling device schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/4.20-eq-ThrottlingDevices-calc.js",
            "function": "calculate_throttling_devices"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working Fluid: R134a",
                "value": ""
            },
            {
                "id": "p1",
                "text": "Inlet pressure, $p_1$ [kPa]",
                "value": 1400
            }
        ],
        "inputColumns": 3,
        "inputs": [
            {
                "type": "slider",
                "id": "T1",
                "text": "Inlet temperature, $T_1$ [°C]",
                "min": 25,
                "max": 50,
                "initialValue": 40,
                "step": 1
            },
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 300,
                "max": 1300,
                "initialValue": 600,
                "step": 10
            }
        ],
        "outputs": [
            {
                "id": "Tsat1",
                "text": "Saturation temperature at State 1, $T_{sat,1}$ [°C]",
                "decimals": 3
            },
            {
                "id": "SC1",
                "text": "Subcooling at State 1, $SC_1$ [°C]",
                "decimals": 3
            },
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
            },
            {
                "id": "Tsat2",
                "text": "Saturation temperature at State 2, $T_{sat,2}$ [°C]",
                "decimals": 3
            },
            {
                "id": "x2",
                "text": "Exit quality, $x_2$",
                "decimals": 3
            }
        ],
        "outputColumns": 3,
        "note": {
            "text": "A value of -1 for $x_2$ indicates that the fluid is single-phase and quality is not defined."
        }
    },
    "plots": {
        "aspectRatio": 1.5,
        "settings": [
            [
                {
                    "x": "p2",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 1300,
                    "xTickInterval": 200,
                    "yMin": -10,
                    "yMax": 60,
                    "yTickInterval": 10
                },
                {
                    "x": "T1",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$T_1 \\text{ [°C]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 25,
                    "xMax": 50,
                    "xTickInterval": 5,
                    "yMin": -10,
                    "yMax": 60,
                    "yTickInterval": 10
                }
            ],
            [
                {
                    "x": "h2",
                    "y": "p2",
                    "width": "50%",
                    "xLabel": "$h \\text{ [kJ/kg]}$",
                    "yLabel": "$p \\text{ [kPa]}$",
                    "xMin": 200,
                    "xMax": 300,
                    "xTickInterval": 20,
                    "yMin": 0,
                    "yMax": 1600,
                    "yTickInterval": 200,
                    "showPoint": false,
                    "series": [
                        {
                            "points": "sat_liquid_ph",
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
                    "xMin": 200,
                    "xMax": 300,
                    "xTickInterval": 20,
                    "yMin": -10,
                    "yMax": 60,
                    "yTickInterval": 10,
                    "showPoint": false,
                    "series": [
                        {
                            "points": "sat_liquid_th",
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
                                { "text": "$1$", "offset": [-8, 0], "anchor": "right" },
                                { "text": "$2$", "offset": [8, 0] }
                            ]
                        }
                    ]
                }
            ]
        ],
        "text": [
            "CoolProp is used to evaluate the R134a properties.",
            "The saturated liquid curve is presented in green dashed lines on the $p$-$h$ and $T$-$h$ diagrams."
        ]
    }
};
