/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Cooling Water at Constant Pressure",
    "layout": {
        "grid": [
            {
                "desktop": "1.4fr 0.8fr",
                "mobile": "100%"
            },
            {
                "desktop": "0.7fr 1.3fr",
                "mobile": "100%"
            }
        ],
        "breakpoint": "1024px"
    },
    "equationElements": [
        {
            "type": "assumptions",
            "content": [
                "Water vapor is cooled in a piston-cylinder assembly at a constant pressure.",
                "Quasi-equilibrium process.",
                "Negligible changes in kinetic energy and gravitational potential energy."
            ]
        },
        {
            "type": "equations",
            "content": [
                "W=m p(v_2-v_1)",
                "Q=m\\left[(u_2-u_1)+p(v_2-v_1)\\right]",
                "v_1=v(T_1,p)",
                "m=\\frac{V_1}{v_1}",
                "v_2=\\frac{V_2}{m}",
                "u_2=u(v_2,p)",
                "T_2=T(v_2,p)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$W$", "definition": "work done by the system on its surroundings" },
                { "symbol": "$Q$", "definition": "heat transferred to the system" },
                { "symbol": "$m$", "definition": "mass" },
                { "symbol": "$V$", "definition": "volume" },
                { "symbol": "$v$", "definition": "specific volume" },
                { "symbol": "$T$", "definition": "temperature" },
                { "symbol": "$p$", "definition": "absolute pressure" },
                { "symbol": "$u$", "definition": "specific internal energy" },
                { "symbol": "subscript $1$", "definition": "initial state" },
                { "symbol": "subscript $2$", "definition": "final state" }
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
            "text": "The work due to movement of the system boundary is:"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle W=\\int_{V_1}^{V_2}p\\,dV$$"
        },
        {
            "type": "note",
            "text": "For a constant-pressure process:"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle W=p(V_2-V_1)=mp(v_2-v_1)$$"
        },
        {
            "type": "note",
            "text": "Define a closed system for the water within the piston-cylinder assembly. Apply the first law of thermodynamics to the defined closed system:"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle E_2-E_1=Q-W$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle (U_2-U_1)+(KE_2-KE_1)+(PE_2-PE_1)=Q-W$$"
        },
        {
            "type": "note",
            "text": "Simplify the equation by applying the assumptions:"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle U_2-U_1=Q-W$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle m(u_2-u_1)=Q-mp(v_2-v_1)$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle Q=m\\left[(u_2-u_1)+p(v_2-v_1)\\right]$$"
        }
    ],
    "schematic": {
        "src": "../assets/me200/2.35-eq-CWCP.png",
        "alt": "Piston-cylinder assembly cooling water at constant pressure"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/2.35-eq-CWCP-calc.js?v=20261211",
            "function": "calculate_cwcp"
        },
        "inputs": [
            {
                "type": "slider",
                "id": "p",
                "text": "Pressure, $p=p_1=p_2$ [kPa]",
                "min": 100,
                "max": 200,
                "initialValue": 150,
                "step": 1
            },
            {
                "type": "slider",
                "id": "T1",
                "text": "Initial temperature, $T_1$ [°C]",
                "min": 150,
                "max": 200,
                "initialValue": 180,
                "step": 1
            },
            {
                "type": "slider",
                "id": "V1",
                "text": "Initial volume, $V_1$ [L]",
                "min": 7,
                "max": 10,
                "initialValue": 9,
                "step": 0.1
            },
            {
                "type": "slider",
                "id": "V2",
                "text": "Final volume, $V_2$ [L]",
                "min": 0.1,
                "max": 6.5,
                "initialValue": 3,
                "step": 0.1
            }
        ],
        "outputs": [
            {
                "id": "m",
                "text": "Mass, $m$ [kg]",
                "decimals": 3
            },
            {
                "id": "v1",
                "text": "Initial specific volume, $v_1$ [m³/kg]",
                "decimals": 4
            },
            {
                "id": "v2",
                "text": "Final specific volume, $v_2$ [m³/kg]",
                "decimals": 3
            },
            {
                "id": "T2",
                "text": "Final temperature, $T_2$ [°C]",
                "decimals": 3
            },
            {
                "id": "x2",
                "text": "Final quality, $x_2$ [-]",
                "decimals": 3
            },
            {
                "id": "W",
                "text": "Work, $W$ [kJ]",
                "decimals": 4
            },
            {
                "id": "Q",
                "text": "Heat transfer, $Q$ [kJ]",
                "decimals": 3
            }
        ],
        "outputColumns": 4,
        "note": {
            "text": "A value of -1 for $x_2$ indicates that the fluid is single-phase and quality is not defined."
        }
    },
    "plots": {
        "aspectRatio": 1.35,
        "settings": [
            [
                {
                    "x": "V2",
                    "y": "W",
                    "width": "50%",
                    "xLabel": "$V_2 \\text{ [L]}$",
                    "yLabel": "$W \\text{ [kJ]}$",
                    "xMin": 0,
                    "xMax": 7,
                    "xTickInterval": 1,
                    "yMin": -2,
                    "yMax": 0,
                    "yTickInterval": 0.25
                },
                {
                    "x": "V2",
                    "y": "Q",
                    "width": "50%",
                    "xLabel": "$V_2 \\text{ [L]}$",
                    "yLabel": "$Q \\text{ [kJ]}$",
                    "xMin": 0,
                    "xMax": 7,
                    "xTickInterval": 1,
                    "yMin": -25,
                    "yMax": 0,
                    "yTickInterval": 2.5
                }
            ],
            [
                {
                    "x": "v",
                    "y": "p",
                    "width": "50%",
                    "xLabel": "$v \\text{ [m³/kg]}$",
                    "yLabel": "$p \\text{ [kPa]}$",
                    "xMin": 0.0001,
                    "xMax": 5,
                    "xLog": true,
                    "yMin": 80,
                    "yMax": 220,
                    "yTickInterval": 20,
                    "series": [
                        {
                            "points": "pv_liquid",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "lineDash": "4 4",
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "pv_vapor",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "lineDash": "4 4",
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "pv_cycle",
                            "pointsColor": "#2563eb",
                            "pointRadius": 4,
                            "pointLabels": [
                                { "text": "$1$", "offset": [8, 0] },
                                { "text": "$2$", "offset": [-15, 0] }
                            ]
                        }
                    ]
                },
                {
                    "x": "v",
                    "y": "T",
                    "width": "50%",
                    "xLabel": "$v \\text{ [m³/kg]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 0.0001,
                    "xMax": 5,
                    "xLog": true,
                    "yMin": 80,
                    "yMax": 220,
                    "yTickInterval": 20,
                    "series": [
                        {
                            "points": "tv_liquid",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "lineDash": "4 4",
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "tv_vapor",
                            "pointsColor": "#16a34a",
                            "dashed": true,
                            "lineDash": "4 4",
                            "showPoints": false,
                            "lineWidth": 1.5
                        },
                        {
                            "points": "tv_cycle",
                            "pointsColor": "#2563eb",
                            "pointRadius": 4,
                            "pointColors": ["#2563eb", "none", "#2563eb"],
                            "pointLabels": [
                                { "text": "$1$", "offset": [8, 0] },
                                "",
                                { "text": "$2$", "offset": [-15, 0] }
                            ]
                        }
                    ]
                }
            ]
        ],
        "text": [
            "CoolProp is used to evaluate the water properties.",
            "The negative values of $W$ mean that the work is done by the surroundings on the system; the negative values of $Q$ mean that the heat is transferred from the system to its surroundings.",
            "The saturated liquid and vapor curves are presented in green dashed lines on the $p$-$v$ and $T$-$v$ diagrams."
        ]
    }
};
