/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Isentropic Compressor Efficiency",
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
                "\\dot W_{cp}=-\\dot W_{cv}=\\frac{\\dot m(h_{2s}-h_1)}{\\eta_{cp}}",
                "h_1=h(T_1,p_1)",
                "s_1=s(T_1,p_1)",
                "s_{2s}=s_1",
                "h_{2s}=h(p_2,s_{2s})",
                "T_{2s}=T(p_2,s_{2s})",
                "h_2=h_1+\\frac{h_{2s}-h_1}{\\eta_{cp}}",
                "T_2=T(p_2,h_2)",
                "s_2=s(p_2,h_2)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\eta_{cp}$", "definition": "isentropic compressor efficiency" },
                { "symbol": "$\\dot m$", "definition": "mass flow rate" },
                { "symbol": "$h_1$", "definition": "specific enthalpy at the compressor inlet" },
                { "symbol": "$h_2$", "definition": "specific enthalpy at the compressor exit" },
                { "symbol": "$h_{2s}$", "definition": "specific enthalpy at the compressor exit of an isentropic process" },
                { "symbol": "$\\dot W_{cp}$", "definition": "power input to the compressor" },
                { "symbol": "$\\dot W_{cv}$", "definition": "power done by the defined system" },
                { "symbol": "$T_1$", "definition": "temperature at the compressor inlet" },
                { "symbol": "$T_2$", "definition": "temperature at the compressor exit" },
                { "symbol": "$T_{2s}$", "definition": "temperature at the compressor exit of an isentropic process" },
                { "symbol": "$p_1$", "definition": "absolute pressure at the compressor inlet" },
                { "symbol": "$p_2$", "definition": "absolute pressure at the compressor exit" },
                { "symbol": "$s_1$", "definition": "specific entropy at the compressor inlet" },
                { "symbol": "$s_2$", "definition": "specific entropy at the compressor exit" },
                { "symbol": "$s_{2s}$", "definition": "specific entropy at the compressor exit of an isentropic process" }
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
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$",
                "Simplify the above equation by applying the assumptions:",
                "$$\\displaystyle 0=-\\dot W_{cv}+\\dot m(h_1-h_2)$$",
                "$$\\displaystyle -\\dot W_{cv}=\\dot m(h_2-h_1)$$",
                "$$\\displaystyle \\dot W_{cp}=-\\dot W_{cv}=\\dot m(h_2-h_1)$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "The definition of isentropic compressor efficiency is:",
                "$$\\displaystyle \\eta_{cp}=\\frac{\\dot W_{cp,s}}{\\dot W_{cp}}=\\frac{\\dot W_{cp,s}/\\dot m}{\\dot W_{cp}/\\dot m}=\\frac{h_{2s}-h_1}{h_2-h_1}$$",
                "Thus, the specific enthalpy at the compressor exit is:",
                "$$\\displaystyle h_2=h_1+\\frac{h_{2s}-h_1}{\\eta_{cp}}$$",
                "Substitution of the above equation to the equation for $\\dot W_{cp}$ gives:",
                "$$\\displaystyle \\dot W_{cp}=-\\dot W_{cv}=\\frac{\\dot m(h_{2s}-h_1)}{\\eta_{cp}}$$"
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
        "src": "../assets/me200/4.20-eq-Compressors.png",
        "alt": "Steady-flow compressor schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/6.48-eq-eta_cp-calc.js",
            "function": "calculate_648_eta_cp"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working Fluid: R134a",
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
                "id": "eta",
                "text": "Isentropic compressor efficiency, $\\eta_{cp}$",
                "min": 0.5,
                "max": 1,
                "initialValue": 0.7,
                "step": 0.01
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
                "id": "Wcp",
                "text": "Compressor power input, $\\dot W_{cp}$ [kW]",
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
                    "y": "Wcp",
                    "width": "50%",
                    "xLabel": "$\\eta_{cp}$",
                    "yLabel": "$\\dot W_{cp} \\text{ [kW]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 0,
                    "yMax": 4,
                    "yTickInterval": 0.5
                },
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
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "h2",
                    "width": "50%",
                    "xLabel": "$\\eta_{cp}$",
                    "yLabel": "$h_2 \\text{ [kJ/kg]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 420,
                    "yMax": 490,
                    "yTickInterval": 10
                },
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
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$\\eta_{cp}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 40,
                    "yMax": 100,
                    "yTickInterval": 10
                },
                {
                    "x": "p2",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 1000,
                    "xMax": 1500,
                    "xTickInterval": 100,
                    "yMin": 40,
                    "yMax": 100,
                    "yTickInterval": 10
                }
            ],
            [
                {
                    "x": "eta",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$\\eta_{cp}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 0.5,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 1.65,
                    "yMax": 1.9,
                    "yTickInterval": 0.05
                },
                {
                    "x": "p2",
                    "y": "s2",
                    "width": "50%",
                    "xLabel": "$p_2 \\text{ [kPa]}$",
                    "yLabel": "$s_2 \\text{ [kJ/(kg·K)]}$",
                    "xMin": 1000,
                    "xMax": 1500,
                    "xTickInterval": 100,
                    "yMin": 1.65,
                    "yMax": 1.9,
                    "yTickInterval": 0.05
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
                        },
                        {
                            "points": "th_process_isentropic",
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
            "CoolProp is used to evaluate the R134a properties.",
            "The saturated vapor curve is presented in green dashed lines on the $p$-$h$ and $T$-$h$ diagrams."
        ]
    }
};
