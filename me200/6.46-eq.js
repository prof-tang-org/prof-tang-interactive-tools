/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Isentropic Turbine Efficiency",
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
                "Negligible changes in kinetic and gravitational potential energies"
            ]
        },
        {
            "type": "equations",
            "content": [
                "\\dot W_t=\\dot W_{cv}=\\dot m\\eta_{turbine}(h_1-h_{2s})",
                "h_1=h(T_1,p_1)",
                "s_1=s(T_1,p_1)",
                "s_{2s}=s_1",
                "h_{2s}=h(p_2,s_{2s})",
                "T_{2s}=T(p_2,s_{2s})",
                "h_2=h_1-\\eta_{turbine}(h_1-h_{2s})",
                "T_2=T(p_2,h_2)",
                "s_2=s(p_2,h_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\eta_{turbine}$", "definition": "isentropic turbine efficiency" },
                { "symbol": "$\\dot m$", "definition": "mass flow rate" },
                { "symbol": "$h_1$", "definition": "specific enthalpy at the turbine inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the turbine exit" },
                { "symbol": "$h_{2s}$", "definition": "specific enthalpy at the turbine exit of an isentropic process" },
                { "symbol": "$\\dot W_t$", "definition": "power output from the turbine" },
                { "symbol": "$\\dot W_{cv}$", "definition": "power done by the defined system" },
                { "symbol": "$T_1$", "definition": "temperature at the turbine inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the turbine exit" },
                { "symbol": "$T_{2s}$", "definition": "temperature at the turbine exit of an isentropic process" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the turbine inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the turbine exit" },
                { "symbol": "$s_1$", "definition": "specific entropy at the turbine inlet" },
                { "symbol": "$s_2$", "definition": "specific entropy at the turbine exit" },
                { "symbol": "$s_{2s}$", "definition": "specific entropy at the turbine exit of an isentropic process" }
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
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$",
                "Simplify the above equation by applying the assumptions:",
                "$$\\displaystyle 0=-\\dot W_{cv}+\\dot m(h_1-h_2)$$",
                "$$\\displaystyle \\dot W_{cv}=\\dot m(h_1-h_2)$$",
                "$$\\displaystyle \\dot W_t=\\dot W_{cv}=\\dot m(h_1-h_2)$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "The definition of isentropic turbine efficiency is:",
                "$$\\displaystyle \\eta_{turbine}=\\frac{\\dot W_t}{\\dot W_{t,s}}=\\frac{\\dot W_{cv}/\\dot m}{\\dot W_{cv,s}/\\dot m}=\\frac{h_1-h_2}{h_1-h_{2s}}$$",
                "Thus, the specific enthalpy at the turbine exit is:",
                "$$\\displaystyle h_2=h_1-\\eta_{turbine}(h_1-h_{2s})$$",
                "Substitution of the above equation to the equation for $\\dot W_t$ gives:",
                "$$\\displaystyle \\dot W_t=\\dot W_{cv}=\\dot m\\eta_{turbine}(h_1-h_{2s})$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "For an isentropic process, $s_{2s}=s_1=s(T_1,p_1)$. Thus, State 2s is determined by $p_2$ and $s_{2s}$:",
                "$$\\displaystyle h_{2s}=h(p_2,s_{2s})$$",
                "$$\\displaystyle T_{2s}=T(p_2,s_{2s})$$",
                "State 2 is determined by $p_2$ and $h_2$:",
                "$$\\displaystyle T_2=T(p_2,h_2)$$",
                "$$\\displaystyle s_2=s(p_2,h_2)$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/6.46-eq-Turbines.png",
        "alt": "Steady-flow turbine schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/6.46-eq-calc.js",
            "function": "calculate_646"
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
                "id": "eta",
                "text": "Isentropic turbine efficiency, $\\eta_{turbine}$",
                "min": 0.5,
                "max": 1,
                "initialValue": 0.85,
                "step": 0.01
            },
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 1000,
                "max": 2000,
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
            },
            {
                "id": "Wdot",
                "text": "Turbine power output, $\\dot W_t$ [kW]",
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
                    "y": "Wdot",
                    "width": "50%",
                    "xLabel": "$\\eta_{turbine}$",
                    "yLabel": "$\\dot W_t \\text{ [kW]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 0,
                    "yMax": 600,
                    "yTickInterval": 100
                },
                {
                    "x": "p2",
                    "y": "Wdot",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$\\dot W_t \\text{ [kW]}$",
                    "xMin": 1000,
                    "xMax": 2000,
                    "xTickInterval": 200,
                    "yMin": 0,
                    "yMax": 600,
                    "yTickInterval": 100
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$\\eta_{turbine}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 2700,
                    "yMax": 3200,
                    "yTickInterval": 100
                },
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
                    "yMax": 3200,
                    "yTickInterval": 100
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$\\eta_{turbine}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 100,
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
                    "xMax": 2000,
                    "xTickInterval": 200,
                    "yMin": 100,
                    "yMax": 400,
                    "yTickInterval": 50
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$\\eta_{turbine}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 6.5,
                    "yMax": 7.2,
                    "yTickInterval": 0.1
                },
                {
                    "x": "p2",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 1000,
                    "xMax": 2000,
                    "xTickInterval": 200,
                    "yMin": 6.5,
                    "yMax": 7.2,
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
                    "yMax": 500,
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
                    "xMax": 3600,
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
