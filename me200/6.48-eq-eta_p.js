/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Isentropic Pump Efficiency",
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
                "\\dot W_p=-\\dot W_{cv}=\\frac{\\dot m(h_{2s}-h_1)}{\\eta_p}",
                "h_1=h(T_1,p_1)",
                "s_1=s(T_1,p_1)",
                "s_{2s}=s_1",
                "h_{2s}=h(p_2,s_{2s})",
                "T_{2s}=T(p_2,s_{2s})",
                "h_2=h_1+\\frac{h_{2s}-h_1}{\\eta_p}",
                "T_2=T(p_2,h_2)",
                "s_2=s(p_2,h_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\eta_p$", "definition": "isentropic pump efficiency" },
                { "symbol": "$\\dot m$", "definition": "mass flow rate" },
                { "symbol": "$h_1$", "definition": "specific enthalpy at the pump inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the pump exit" },
                { "symbol": "$h_{2s}$", "definition": "specific enthalpy at the pump exit of an isentropic process" },
                { "symbol": "$\\dot W_p$", "definition": "power input to the pump" },
                { "symbol": "$\\dot W_{cv}$", "definition": "power done by the defined system" },
                { "symbol": "$T_1$", "definition": "temperature at the pump inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the pump exit" },
                { "symbol": "$T_{2s}$", "definition": "temperature at the pump exit of an isentropic process" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the pump inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the pump exit" },
                { "symbol": "$s_1$", "definition": "specific entropy at the pump inlet" },
                { "symbol": "$s_2$", "definition": "specific entropy at the pump exit" },
                { "symbol": "$s_{2s}$", "definition": "specific entropy at the pump exit of an isentropic process" }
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
                "Define an open system, i.e., a control volume, for the pump indicated by the dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$",
                "Simplify the above equation by applying the assumptions:",
                "$$\\displaystyle 0=-\\dot W_{cv}+\\dot m(h_1-h_2)$$",
                "$$\\displaystyle -\\dot W_{cv}=\\dot m(h_2-h_1)$$",
                "$$\\displaystyle \\dot W_p=-\\dot W_{cv}=\\dot m(h_2-h_1)$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "The definition of isentropic pump efficiency is:",
                "$$\\displaystyle \\eta_p=\\frac{\\dot W_{p,s}}{\\dot W_p}=\\frac{\\dot W_{p,s}/\\dot m}{\\dot W_{p}/\\dot m}=\\frac{h_{2s}-h_1}{h_2-h_1}$$",
                "Thus, the specific enthalpy at the pump exit is:",
                "$$\\displaystyle h_2=h_1+\\frac{h_{2s}-h_1}{\\eta_p}$$",
                "Substitution of the above equation to the equation for $\\dot W_p$ gives:",
                "$$\\displaystyle \\dot W_p=-\\dot W_{cv}=\\frac{\\dot m(h_{2s}-h_1)}{\\eta_p}$$"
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
        "src": "../assets/me200/6.48-eq-eta_p.png",
        "alt": "Steady-flow pump schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/6.48-eq-eta_p-calc.js",
            "function": "calculate_648_eta_p"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working Fluid: liquid water",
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
                "value": 35
            },
            {
                "id": "p1",
                "text": "Inlet pressure, $p_1$ [kPa]",
                "value": 8
            }
        ],
        "inputColumns": 3,
        "inputs": [
            {
                "type": "slider",
                "id": "eta",
                "text": "Isentropic pump efficiency, $\\eta_p$",
                "min": 0.5,
                "max": 1,
                "initialValue": 0.85,
                "step": 0.01
            },
            {
                "type": "slider",
                "id": "p2",
                "text": "Exit pressure, $p_2$ [kPa]",
                "min": 5000,
                "max": 10000,
                "initialValue": 8000,
                "step": 100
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
                "id": "Wp",
                "text": "Pump power input, $\\dot W_p$ [kW]",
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
                    "y": "Wp",
                    "width": "50%",
                    "xLabel": "$\\eta_p$",
                    "yLabel": "$\\dot W_p \\text{ [kW]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 0,
                    "yMax": 25,
                    "yTickInterval": 5
                },
                {
                    "x": "p2",
                    "y": "Wp",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$\\dot W_p \\text{ [kW]}$",
                    "xMin": 5000,
                    "xMax": 10000,
                    "xTickInterval": 1000,
                    "yMin": 0,
                    "yMax": 25,
                    "yTickInterval": 5
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$\\eta_p$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 150,
                    "yMax": 170,
                    "yTickInterval": 5
                },
                {
                    "x": "p2",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 5000,
                    "xMax": 10000,
                    "xTickInterval": 1000,
                    "yMin": 150,
                    "yMax": 170,
                    "yTickInterval": 5
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$\\eta_p$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 34,
                    "yMax": 39,
                    "yTickInterval": 1
                },
                {
                    "x": "p2",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 5000,
                    "xMax": 10000,
                    "xTickInterval": 1000,
                    "yMin": 34,
                    "yMax": 39,
                    "yTickInterval": 1
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$\\eta_p$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 0.5,
                    "yMax": 0.55,
                    "yTickInterval": 0.01
                },
                {
                    "x": "p2",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 5000,
                    "xMax": 10000,
                    "xTickInterval": 1000,
                    "yMin": 0.5,
                    "yMax": 0.55,
                    "yTickInterval": 0.01
                }
            ],
            [
                {
                    "x": "s1",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$s \\text{ [kJ/(kg·K)]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 0.49,
                    "xMax": 0.55,
                    "xTickInterval": 0.01,
                    "yMin": 34,
                    "yMax": 39,
                    "yTickInterval": 1,
                    "showPoint": false,
                    "series": [
                        {
                            "points": "sat_liquid_ts",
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
                    "xMin": 140,
                    "xMax": 170,
                    "xTickInterval": 10,
                    "yMin": 1,
                    "yMax": 100000,
                    "yTickInterval": 2000,
                    "yLog": true,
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
            "CoolProp is used to evaluate the water properties.",
            "The saturated liquid curve is presented in green dashed lines on the $T$-$s$ and $p$-$h$ diagrams."
        ]
    }
};
