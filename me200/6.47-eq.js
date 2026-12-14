/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Isentropic Nozzle Efficiency",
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
                "$\\dot W_{cv}=0$",
                "Negligible changes in gravitational potential energy"
            ]
        },
        {
            "type": "equations",
            "content": [
                "V_2=\\sqrt{\\eta_{nozzle}\\left[2(h_1-h_{2s})+V_1^2\\right]}",
                "V_{2s}=\\sqrt{2(h_1-h_{2s})+V_1^2}",
                "h_1=h(T_1,p_1)",
                "s_1=s(T_1,p_1)",
                "s_{2s}=s_1",
                "h_{2s}=h(p_2,s_{2s})",
                "T_{2s}=T(p_2,s_{2s})",
                "h_2=h_1+\\frac{V_1^2}{2}-\\eta_{nozzle}\\left(h_1-h_{2s}+\\frac{V_1^2}{2}\\right)",
                "T_2=T(p_2,h_2)",
                "s_2=s(p_2,h_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$h_1$", "definition": "specific enthalpy at the nozzle inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the nozzle exit" },
                { "symbol": "$h_{2s}$", "definition": "specific enthalpy at the nozzle exit of an isentropic process" },
                { "symbol": "$V_1$", "definition": "velocity at the nozzle inlet" },
                { "symbol": "$V_2$", "definition": "velocity at the nozzle exit" },
                { "symbol": "$V_{2s}$", "definition": "velocity at the nozzle exit of an isentropic process" },
                { "symbol": "$\\eta_{nozzle}$", "definition": "isentropic nozzle efficiency" },
                { "symbol": "$T_1$", "definition": "temperature at the nozzle inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the nozzle exit" },
                { "symbol": "$T_{2s}$", "definition": "temperature at the nozzle exit of an isentropic process" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the nozzle inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the nozzle exit" },
                { "symbol": "$s_1$", "definition": "specific entropy at the nozzle inlet" },
                { "symbol": "$s_2$", "definition": "specific entropy at the nozzle exit" },
                { "symbol": "$s_{2s}$", "definition": "specific entropy at the nozzle exit of an isentropic process" }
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
                "The definition of isentropic nozzle efficiency is:",
                "$$\\displaystyle \\eta_{nozzle}=\\frac{\\frac{V_2^2}{2}}{\\frac{V_{2s}^2}{2}}$$",
                "Thus:",
                "$$\\displaystyle V_2=\\sqrt{\\eta_{nozzle}}V_{2s}$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Define an open system, i.e., a control volume, for the nozzle indicated by the dashed line. Apply the first law of thermodynamics to the defined open system for the isentropic process from State 1 to State 2s:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_{2s}\\right)+\\frac{1}{2}\\left(V_1^2-V_{2s}^2\\right)+g\\left(z_1-z_2\\right)\\right]$$",
                "Simplify the above equation by applying the assumptions:",
                "$$\\displaystyle 0=\\left(h_1-h_{2s}\\right)+\\frac{1}{2}\\left(V_1^2-V_{2s}^2\\right)$$",
                "$$\\displaystyle V_{2s}=\\sqrt{2(h_1-h_{2s})+V_1^2}$$",
                "Substitution of the above equation to the equation for $V_2$ gives:",
                "$$\\displaystyle V_2=\\sqrt{\\eta_{nozzle}\\left[2(h_1-h_{2s})+V_1^2\\right]}$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Apply the first law of thermodynamics to the defined system for process from State 1 to State 2:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$",
                "Simplify the above equation by applying the assumptions:",
                "$$\\displaystyle 0=\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)$$",
                "$$\\displaystyle h_2=h_1+\\frac{V_1^2}{2}-\\frac{V_2^2}{2}$$",
                "Substitution of the equation for $V_2$ gives:",
                "$$\\displaystyle h_2=h_1+\\frac{V_1^2}{2}-\\eta_{nozzle}\\left(h_1-h_{2s}+\\frac{V_1^2}{2}\\right)$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-Nozzles.png",
        "alt": "Steady-flow nozzle schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/6.47-eq-calc.js",
            "function": "calculate_647"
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
                "id": "eta",
                "text": "Isentropic nozzle efficiency, $\\eta_{nozzle}$",
                "min": 0.5,
                "max": 1,
                "initialValue": 0.9,
                "step": 0.01
            },
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 1000,
                "max": 3000,
                "initialValue": 1700,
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
                "id": "s1",
                "text": "Inlet entropy, $s_1$ [kJ/(kg·K)]",
                "decimals": 3
            },
            {
                "id": "s2s",
                "text": "Isentropic exit entropy, $s_{2s}$ [kJ/(kg·K)]",
                "decimals": 3
            },
            {
                "id": "h2s",
                "text": "Isentropic exit enthalpy, $h_{2s}$ [kJ/kg]",
                "decimals": 3
            },
            {
                "id": "T2s",
                "text": "Isentropic exit temperature, $T_{2s}$ [°C]",
                "decimals": 3
            },
            {
                "id": "V2s",
                "text": "Isentropic exit velocity, $V_{2s}$ [m/s]",
                "decimals": 3
            },
            {
                "id": "V2",
                "text": "Exit velocity, $V_2$ [m/s]",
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
                "id": "s2",
                "text": "Exit entropy, $s_2$ [kJ/(kg·K)]",
                "decimals": 3
            }
        ],
        "outputColumns": 3
    },
    "plots": {
        "aspectRatio": 1.5,
        "dataPoints": 20,
        "settings": [
            [
                {
                    "x": "eta",
                    "y": "V2",
                    "width": "50%",
                    "xLabel": "$\\eta_{nozzle}$",
                    "yLabel": "$V_2 \\text{ [m/s]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 0,
                    "yMax": 1000,
                    "yTickInterval": 200
                },
                {
                    "x": "p2",
                    "y": "V2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$V_2 \\text{ [m/s]}$",
                    "xMin": 1000,
                    "xMax": 3000,
                    "xTickInterval": 500,
                    "yMin": 0,
                    "yMax": 1000,
                    "yTickInterval": 200
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$\\eta_{nozzle}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 2700,
                    "yMax": 3100,
                    "yTickInterval": 100
                },
                {
                    "x": "p2",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 1000,
                    "xMax": 3000,
                    "xTickInterval": 500,
                    "yMin": 2700,
                    "yMax": 3100,
                    "yTickInterval": 100
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$\\eta_{nozzle}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 150,
                    "yMax": 400,
                    "yTickInterval": 50
                },
                {
                    "x": "p2",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 1000,
                    "xMax": 3000,
                    "xTickInterval": 500,
                    "yMin": 150,
                    "yMax": 400,
                    "yTickInterval": 50
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$\\eta_{nozzle}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 6.5,
                    "yMax": 7.1,
                    "yTickInterval": 0.1
                },
                {
                    "x": "p2",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 1000,
                    "xMax": 3000,
                    "xTickInterval": 500,
                    "yMin": 6.5,
                    "yMax": 7.1,
                    "yTickInterval": 0.1
                }
            ],
            [
                {
                    "x": "s1",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$s \\text{ [kJ/(kg·K)]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 5.5,
                    "xMax": 7.5,
                    "xTickInterval": 0.25,
                    "yMin": 150,
                    "yMax": 400,
                    "yTickInterval": 50,
                    "showPoint": false,
                    "series": [
                        {
                            "points": "sat_vapor_ts",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "ts_process",
                            "pointsColor": "#2563eb",
                            "pointRadius": 4,
                            "pointColors": ["#2563eb", "#2563eb"],
                            "pointLabels": [
                                { "text": "$1$", "offset": [8, 0] },
                                { "text": "$2$", "offset": [8, 0] }
                            ]
                        },
                        {
                            "points": "ts_process_isentropic",
                            "pointsColor": "#2563eb",
                            "dashed": true,
                            "pointRadius": 4,
                            "pointColors": ["transparent", "#2563eb"],
                            "pointLabels": [
                                "",
                                { "text": "$2s$", "offset": [-8, 0], "anchor": "right" }
                            ],
                            "lineWidth": 1.5
                        }
                    ]
                },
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
                        },
                        {
                            "points": "ph_process_isentropic",
                            "pointsColor": "#2563eb",
                            "dashed": true,
                            "pointRadius": 4,
                            "pointColors": ["transparent", "#2563eb"],
                            "pointLabels": [
                                "",
                                { "text": "$2s$", "offset": [-8, 0], "anchor": "right" }
                            ],
                            "lineWidth": 1.5
                        }
                    ]
                }
            ]
        ],
        "text": [
            "CoolProp is used to evaluate the steam properties.",
            "The saturated vapor curve is presented in green dashed lines on the $p$-$h$ and $T$-$s$ diagrams."
        ]
    }
};
