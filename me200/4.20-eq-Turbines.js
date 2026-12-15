/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Turbines",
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
                "Negligible changes in kinetic and gravitational potential energies"
            ]
        },
        {
            "type": "equations",
            "content": [
                "\\dot W_t=\\dot W_{cv}=\\dot m(h_1-h_2)+\\dot Q",
                "h_1=h(T_1,p_1)",
                "h_2=h(T_2,p_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\dot W_t$", "definition": "power output from the turbine" },
                { "symbol": "$\\dot W_{cv}$", "definition": "power done by the defined system" },
                { "symbol": "$\\dot m$", "definition": "mass flow rate" },
                { "symbol": "$h_1$", "definition": "specific enthalpy at the turbine inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the turbine exit" },
                { "symbol": "$\\dot Q$", "definition": "heat transfer rate to the defined system" },
                { "symbol": "$T_1$", "definition": "temperature at the turbine inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the turbine exit" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the turbine inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the turbine exit" }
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
                "Define an open system, i.e., a control volume, for the turbine indicated by the dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=\\dot Q-\\dot W_{cv}+\\dot m(h_1-h_2)$$",
                "Thus, the turbine power output is:",
                "$$\\displaystyle \\dot W_t=\\dot W_{cv}=\\dot m(h_1-h_2)+\\dot Q$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-Turbines.png",
        "alt": "Steady-flow turbine schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/4.20-eq-Turbines-calc.js",
            "function": "calculate_turbines"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working Fluid: steam (Water)",
                "value": ""
            },
            {
                "id": "mdot",
                "text": "Mass flow rate, $\\dot m$ [kg/s]",
                "value": 1
            },
            {
                "id": "T1",
                "text": "Inlet temperature, $T_1$ [°C]",
                "value": 450
            },
            {
                "id": "p1",
                "text": "Inlet pressure, $p_1$ [kPa]",
                "value": 7500
            }
        ],
        "inputColumns": 3,
        "inputs": [
            {
                "type": "slider",
                "id": "T2",
                "text": "Exit temperature, $T_2$ [°C]",
                "min": 250,
                "max": 380,
                "initialValue": 300,
                "step": 1
            },
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 1000,
                "max": 2000,
                "initialValue": 1700,
                "step": 10
            },
            {
                "type": "slider",
                "id": "Q",
                "text": "Heat transfer rate, $\\dot Q$ [kW]",
                "min": -50,
                "max": 0,
                "initialValue": -20,
                "step": 1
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
                "id": "Wt",
                "text": "Turbine power output, $\\dot W_t$ [kW]",
                "decimals": 3
            }
        ],
        "outputColumns": 3,
        "note": {
            "text": "The negative sign of heat transfer rate indicates that heat is being rejected from the system."
        },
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
                    "xMax": 2000,
                    "xTickInterval": 200,
                    "yMin": 2700,
                    "yMax": 3300,
                    "yTickInterval": 100
                },
                {
                    "x": "T2",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$T_2 \\text{ [°C]}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 250,
                    "xMax": 400,
                    "xTickInterval": 25,
                    "yMin": 2700,
                    "yMax": 3300,
                    "yTickInterval": 100
                }
            ],
            [
                {
                    "x": "p2",
                    "y": "Wt",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$\\dot W_t \\text{ [kW]}$",
                    "xMin": 1000,
                    "xMax": 2000,
                    "xTickInterval": 200,
                    "yMin": 0,
                    "yMax": 600,
                    "yTickInterval": 100
                },
                    {
                    "x": "T2",
                    "y": "Wt",
                    "width": "50%",
                    "xLabel": "$T_2 \\text{ [°C]}$",
                    "yLabel": "$\\dot W_t \\text{ [kW]}$",
                    "xMin": 250,
                    "xMax": 400,
                    "xTickInterval": 25,
                    "yMin": 0,
                    "yMax": 600,
                    "yTickInterval": 100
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
                    "xMax": 3400,
                    "xTickInterval": 200,
                    "yMin": 0,
                    "yMax": 10000,
                    "yTickInterval": 2000,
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
                    "xMax": 3400,
                    "xTickInterval": 200,
                    "yMin": 150,
                    "yMax": 500,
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
