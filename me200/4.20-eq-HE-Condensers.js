/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Heat Exchangers - Condensers",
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
                "The condenser is well insulated.",
                "$\\dot{W}_{cv}=0$",
                "Negligible changes in kinetic and gravitational potential energies",
                "Negligible pressure drop of the streams flowing through the condenser"
            ]
        },
        {
            "type": "equations",
            "content": [
                "h_{h2}=h_{h1}+\\frac{\\dot m_c}{\\dot m_h}(h_{c1}-h_{c2})",
                "\\dot Q_{HE}=\\dot m_c(h_{c2}-h_{c1})"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\dot m_h$", "definition": "mass flow rate of the hot stream" },
                { "symbol": "$h_{h1}$", "definition": "specific enthalpy at the inlet of the hot stream" },
                { "symbol": "$h_{h2}$", "definition": "specific enthalpy at the exit of the hot stream" },
                { "symbol": "$\\dot m_c$", "definition": "mass flow rate of the cold stream" },
                { "symbol": "$h_{c1}$", "definition": "specific enthalpy at the inlet of the cold stream" },
                { "symbol": "$h_{c2}$", "definition": "specific enthalpy at the exit of the cold stream" },
                { "symbol": "$\\dot Q_{HE}$", "definition": "heat exchange rate between the hot and cold streams" }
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
                "Define an open system, i.e., a control volume, for the condenser as indicated by the orange dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m_h\\left[\\left(h_{h1}-h_{h2}\\right)+\\frac{1}{2}\\left(V_{h1}^2-V_{h2}^2\\right)+g\\left(z_{h1}-z_{h2}\\right)\\right]$$",
                "$$\\displaystyle +\\dot m_c\\left[\\left(h_{c1}-h_{c2}\\right)+\\frac{1}{2}\\left(V_{c1}^2-V_{c2}^2\\right)+g\\left(z_{c1}-z_{c2}\\right)\\right]$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=\\dot m_h(h_{h1}-h_{h2})+\\dot m_c(h_{c1}-h_{c2})$$",
                "Thus, the hot-stream exit enthalpy is:",
                "$$\\displaystyle h_{h2}=h_{h1}+\\frac{\\dot m_c}{\\dot m_h}(h_{c1}-h_{c2})$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Define a control volume for the cold-stream channel as indicated by the purple dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot{Q}-\\dot{W}_{cv}+\\dot m_c\\left[\\left(h_{c1}-h_{c2}\\right)+\\frac{1}{2}\\left(V_{c1}^2-V_{c2}^2\\right)+g\\left(z_{c1}-z_{c2}\\right)\\right]$$",
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=\\dot{Q}+\\dot m_c\\left(h_{c1}-h_{c2}\\right)$$",
                "Thus, the heat exchange rate between the hot and cold streams is:",
                "$$\\displaystyle \\dot Q_{HE}=\\dot Q=\\dot m_c(h_{c2}-h_{c1})$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-HE-Condensers.png",
        "alt": "Condenser heat exchanger schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/4.20-eq-HE-Condensers-calc.js",
            "function": "calculate_he_condensers"
        },
        "fixedInputs": [
            {
                "id": "fluid_h",
                "text": "Hot stream: R134a",
                "value": ""
            },
            {
                "id": "mdot_h",
                "text": "Hot-stream mass flow rate, $\\dot m_h$ [kg/s]",
                "value": 0.1
            },
            {
                "id": "T_h1",
                "text": "Hot-stream inlet temperature, $T_{h1}$ [°C]",
                "value": 60
            },
            {
                "id": "p_h1",
                "text": "Hot-stream inlet pressure, $p_{h1}$ [kPa]",
                "value": 1000
            },
            {
                "id": "p_h2",
                "text": "Hot-stream exit pressure, $p_{h2}$ [kPa]",
                "value": 1000
            },
            {
                "id": "fluid_c",
                "text": "Cold stream: liquid water",
                "value": ""
            },
            {
                "id": "mdot_c",
                "text": "Cold-stream mass flow rate, $\\dot m_c$ [kg/s]",
                "value": 1
            },
            {
                "id": "T_c1",
                "text": "Cold-stream inlet temperature, $T_{c1}$ [°C]",
                "value": 30
            },
            {
                "id": "p_c1",
                "text": "Cold-stream inlet pressure, $p_{c1}$ [kPa]",
                "value": 150
            },
            {
                "id": "p_c2",
                "text": "Cold-stream exit pressure, $p_{c2}$ [kPa]",
                "value": 150
            }
        ],
        "inputColumns": 3,
        "inputs": [
            {
                "type": "slider",
                "id": "T_c2",
                "text": "Cold-stream exit temperature, $T_{c2}$ [°C]",
                "min": 32.2,
                "max": 34.7,
                "initialValue": 33,
                "step": 0.05
            }
        ],
        "outputs": [
            {
                "id": "h_h1",
                "text": "Hot-stream inlet enthalpy, $h_{h1}$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "h_h2",
                "text": "Hot-stream exit enthalpy, $h_{h2}$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "h_c1",
                "text": "Cold-stream inlet enthalpy, $h_{c1}$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "h_c2",
                "text": "Cold-stream exit enthalpy, $h_{c2}$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "T_h2",
                "text": "Hot-stream exit temperature, $T_{h2}$ [°C]",
                "decimals": 3
            },
            {
                "id": "Tsat_h2",
                "text": "Hot-stream saturation temperature at State 2, $T_{sat,h2}$ [°C]",
                "decimals": 3
            },
            {
                "id": "x_h2",
                "text": "Hot-stream exit quality, $x_{h2}$",
                "decimals": 3
            },
            {
                "id": "Q_HE",
                "text": "Heat exchange rate, $\\dot Q_{HE}$ [kW]",
                "decimals": 3
            }
        ],
        "outputColumns": 3,
        "note": {
            "text": "A value of -1 for $x_{h2}$ indicates that the fluid is single-phase and quality is not defined."
        }
    },
    "plots": {
        // "aspectRatio": 1.5,
        "settings": [
            [
                {
                    "width": "20%",
                },
                {
                    "x": "T_c2",
                    "y": "h_h2",
                    "width": "60%",
                    "xLabel": "$T_{c2} \\text{ [°C]}$",
                    "yLabel": "$h_{h2} \\text{ [kJ/kg]}$",
                    "xMin": 32,
                    "xMax": 35,
                    "xTickInterval": 0.5,
                    "yMin": 240,
                    "yMax": 380,
                    "yTickInterval": 20
                },
                {
                    "width": "20%",
                }
            ],
            [
                {
                    "x": "T_c2",
                    "y": "T_h2",
                    "width": "50%",
                    "xLabel": "$T_{c2} \\text{ [°C]}$",
                    "yLabel": "$T_{h2} \\text{ [°C]}$",
                    "xMin": 32,
                    "xMax": 35,
                    "xTickInterval": 0.5,
                    "yMin": 30,
                    "yMax": 44,
                    "yTickInterval": 2
                },
                {
                    "x": "T_c2",
                    "y": "Q_HE",
                    "width": "50%",
                    "xLabel": "$T_{c2} \\text{ [°C]}$",
                    "yLabel": "$\\dot Q_{HE} \\text{ [kW]}$",
                    "xMin": 32,
                    "xMax": 35,
                    "xTickInterval": 0.5,
                    "yMin": 0,
                    "yMax": 25,
                    "yTickInterval": 5
                }
            ],
            [
                {
                    "x": "h_h2",
                    "y": "p_h2",
                    "width": "50%",
                    "xLabel": "$h_h \\text{ [kJ/kg]}$",
                    "yLabel": "$p_h \\text{ [kPa]}$",
                    "xMin": 200,
                    "xMax": 500,
                    "xTickInterval": 50,
                    "yMin": 700,
                    "yMax": 1200,
                    "yTickInterval": 100,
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
                                { "text": "$2$", "offset": [-8, 0], "anchor": "right" }
                            ]
                        }
                    ]
                },
                {
                    "x": "h_h2",
                    "y": "T_h2",
                    "width": "50%",
                    "xLabel": "$h_h \\text{ [kJ/kg]}$",
                    "yLabel": "$T_h \\text{ [°C]}$",
                    "xMin": 200,
                    "xMax": 500,
                    "xTickInterval": 50,
                    "yMin": 25,
                    "yMax": 65,
                    "yTickInterval": 5,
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
                            "pointColors": ["#2563eb", "transparent", "transparent", "#2563eb"],
                            "pointLabels": [
                                { "text": "$1$", "offset": [8, 0] },
                                "",
                                "",
                                { "text": "$2$", "offset": [-8, 0], "anchor": "right" }
                            ]
                        }
                    ]
                }
            ]
        ],
        "text": [
            "CoolProp is used to evaluate the R134a and water properties.",
            "The saturated liquid and vapor curves are presented in green dashed lines on the $p_h$-$h_h$ and $T_h$-$h_h$ diagrams."
        ]
    }
};
