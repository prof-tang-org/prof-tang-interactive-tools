/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Mixing Processes",
    "layout": {
        "grid": [
            {
                "desktop": "1fr 1fr",
                "mobile": "100%"
            },
            {
                "desktop": "0.3fr 1.7fr",
                "mobile": "100%"
            }
        ],
        "breakpoint": "1024px"
    },
    "equationElements": [
        {
            "type": "assumptions",
            "content": [
                "Incompressible liquid water",
                "Constant specific heat",
                "Well insulated",
                "States 1A and 1B of water A and water B before mixing are in equilibrium, respectively.",
                "State 2 after mixing is in equilibrium.",
                "Negligible changes in kinetic energy and gravitational potential energy"
            ]
        },
        {
            "type": "equations",
            "content": [
                "T_2 = \\frac{T_{1A} + \\frac{m_B}{m_A}T_{1B}}{1 + \\frac{m_B}{m_A}}"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$T_{1A}$", "definition": "temperature of water A before mixing" },
                { "symbol": "$T_{1B}$", "definition": "temperature of water B before mixing" },
                { "symbol": "$T_2$", "definition": "temperature of the combined water after mixing" },
                { "symbol": "$m_A$", "definition": "mass of water A" },
                { "symbol": "$m_B$", "definition": "mass of water B" },
                { "symbol": "$\\frac{m_B}{m_A}$", "definition": "mass ratio of water B to water A" }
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
            "text": "Define a closed system for all water as indicated by the dashed line. Apply the first law of thermodynamics to the defined closed system."
        },
        {
            "type": "note",
            "text": "$$\\displaystyle E_2 - E_1 = Q - W$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle (U_2-U_1)+(KE_2-KE_1)+(PE_2-PE_1)=Q-W$$"
        },
        {
            "type": "note",
            "text": "Simplify the above equation by applying the assumptions."
        },
        {
            "type": "note",
            "text": "$$\\displaystyle U_2-U_1=0$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle U_2-(U_{1A}+U_{1B})=0$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle (m_A+m_B)u_2-(m_Au_{1A}+m_Bu_{1B})=0$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle m_A(u_2-u_{1A})+m_B(u_2-u_{1B})=0$$"
        },
        {
            "type": "note",
            "text": "For incompressible liquid water with a constant specific heat $c$:"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle m_Ac(T_2-T_{1A})+m_Bc(T_2-T_{1B})=0$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle T_2c(m_A+m_B)-c(m_AT_{1A}+m_BT_{1B})=0$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle T_2=\\frac{m_AT_{1A}+m_BT_{1B}}{m_A+m_B}$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle T_2=\\frac{T_{1A}+\\frac{m_B}{m_A}T_{1B}}{1+\\frac{m_B}{m_A}}$$"
        }
    ],
    "schematic": {
        "src": "../assets/me200/2.35-eq-MP.png",
        "alt": "Two insulated tanks of water before and after mixing"
    },
    "inputOutput": {
        "fixedInputs": [
            {
                "id": "TIA",
                "text": "Water A temperature, $T_{1A}$ [°C]",
                "value": 50
            }
        ],
        "inputs": [
            {
                "type": "slider",
                "id": "TIB",
                "text": "Water B temperature, $T_{1B}$ [°C]",
                "min": 10,
                "max": 90,
                "initialValue": 80,
                "step": 1
            },
            {
                "type": "slider",
                "id": "ratio",
                "text": "Mass ratio, $\\frac{m_B}{m_A}$",
                "min": 0.3,
                "max": 3,
                "initialValue": 1,
                "step": 0.05
            }
        ],
        "outputs": [
            {
                "id": "T2",
                "text": "Final temperature, $T_2$ [°C]",
                "type": "calculation",
                "value": "(TIA + ratio * TIB) / (1 + ratio)",
                "decimals": 2
            }
        ],
        "outputColumns": 1
    },
    "plots": {
        "aspectRatio": 1.45,
        "settings": [
            [
                {
                    "x": "TIB",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$T_{1B} \\text{ [°C]}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 120,                   
                    "xTickInterval": 20,
                    "yMin": 0,
                    "yMax": 100,
                    "yTickInterval": 10,
                    "mode": "overlay",
                    "referenceXRange": [10, 90],
                    "reference": [
                        {
                            "ratio": 0.3,
                            "text": "$\\frac{m_B}{m_A} = 0.3$"
                        },
                        {
                            "ratio": 3,
                            "text": "$\\frac{m_B}{m_A} = 3$"
                        },
                        {
                            "ratio": 0,
                            "text": "$T_{1A}$",
                            "stroke": "green",
                            "lineDash": "4 2 1 2",
                            "at": { "x": 5, "y": 50 }
                        }
                    ],
                    "series": [
                        {
                            "points": [["10", "TIB"], ["90", "TIB"]],
                            "pointsColor": "green",
                            "lineDash": "4 2 1 2",
                            "lineWidth": 1,
                            "opacity": 0.6,
                            "showPoints": false,
                            "pointLabels": [
                                { "text": "$T_{1B}$", "at": { "x": 5, "y": "TIB" }, "color": "green" },
                                null
                            ]
                        }
                    ]
                },
                {
                    "x": "ratio",
                    "y": "T2",
                    "width": "50%",
                    "xLabel": "$\\frac{m_B}{m_A}$",
                    "yLabel": "$T_2 \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 4,
                    "xTickInterval": 0.5,
                    "yMin": 0,
                    "yMax": 100,
                    "yTickInterval": 10,
                    "mode": "overlay",
                    "referenceXRange": [0.3, 3],
                    "reference": [
                        {
                            "TIB": 10,
                            "text": "$T_{1B} = 10$ °C"
                        },
                        {
                            "TIB": 90,
                            "text": "$T_{1B} = 90$ °C"
                        }
                    ],
                    "series": [
                        {
                            "points": [[0.3, "TIA"], [3, "TIA"]],
                            "pointsColor": "green",
                            "lineDash": "4 2 1 2",
                            "lineWidth": 1,
                            "opacity": 0.6,
                            "showPoints": false,
                            "pointLabels": [
                                { "text": "$T_{1A}$", "at": { "x": 0.15, "y": "TIA" }, "color": "green" },
                                null
                            ]
                        },
                        {
                            "points": [[0.3, "TIB"], [3, "TIB"]],
                            "pointsColor": "green",
                            "lineDash": "4 2 1 2",
                            "lineWidth": 1,
                            "opacity": 0.6,
                            "showPoints": false,
                            "pointLabels": [
                                { "text": "$T_{1B}$", "at": { "x": 0.15, "y": "TIB" }, "color": "green" },
                                null
                            ]
                        }
                    ]
                }
            ]
        ],
        "text": "The curves for the initial temperatures of water A and B before mixing are shown as green dash-dot lines in the plots to help with the comparison."
    }
};
