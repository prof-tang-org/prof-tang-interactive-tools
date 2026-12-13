/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Heating a Metal Piece",
    "layout": {
        "grid": [
            {
                "desktop": "1.4fr 0.8fr",
                "mobile": "100%"
            },
            {
                "desktop": "0.6fr 1.4fr",
                "mobile": "100%"
            }
        ],
        "breakpoint": "1024px"
    },
    "equationElements": [
        {
            "type": "assumptions",
            "content": [
                "An electrical heater is used to heat up a metal piece without heat loss to the surroundings.",
                "Constant heating power of the heater.",
                "Incompressible metal piece.",
                "Infinite thermal conductivity of the metal piece to ensure a uniform temperature throughout the metal piece.",
                "Constant specific heat of the metal piece.",
                "Negligible changes in kinetic energy and gravitational potential energy."
            ]
        },
        {
            "type": "equations",
            "content": [
                "T(t) = T_0 + \\frac{\\dot{Q}}{mc}\\,t"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$T$", "definition": "temperature of the metal piece" },
                { "symbol": "$T_0$", "definition": "initial temperature of the metal piece" },                
                { "symbol": "$\\dot{Q}$", "definition": "heating power" },
                { "symbol": "$m$", "definition": "mass of the metal piece" },
                { "symbol": "$c$", "definition": "specific heat of the metal piece" },
                { "symbol": "$t$", "definition": "time" },
                { "symbol": "$\\dot{Q}/(mc)$", "definition": "temperature rise rate" }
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
            "text": "Define a closed system for the metal piece as indicated by the dashed line. Apply the first law of thermodynamics to the defined closed system."
        },
        {
            "type": "note",
            "text": "$$\\displaystyle \\frac{dE}{dt} = \\dot{Q} - \\dot{W}$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle \\frac{d}{dt}(U + KE + PE) = \\dot{Q} - \\dot{W}$$"
        },
        {
            "type": "note",
            "text": "Simplify the above equation by applying the assumptions."
        },
        {
            "type": "note",
            "text": "$$\\displaystyle \\frac{dU}{dt} = \\dot{Q}$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle \\frac{d(mu)}{dt} = \\dot{Q}$$"
        },
        {
            "type": "note",
            "text": "For constant mass $m$ $$\\displaystyle m\\frac{du}{dt} = \\dot{Q}$$"
        },
        {
            "type": "note",
            "text": "For incompressible substance $$\\displaystyle mc\\frac{dT}{dt} = \\dot{Q}$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle dT = \\frac{\\dot{Q}}{mc}\\,dt$$"
        },
        {
            "type": "note",
            "text": "$$\\displaystyle T(t) - T_0 = \\int_{0}^{t} \\frac{\\dot{Q}}{mc}\\,dt$$"
        },
        {
            "type": "note",
            "text": "For constant heating power $\\dot{Q}$, mass $m$, and specific heat $c$: $$\\displaystyle T(t) = T_0 + \\frac{\\dot{Q}}{mc}\\,t$$"
        }
    ],
    "schematic": {
        "src": "../assets/me200/2.35-eq-HMP.png",
        "alt": "Insulated metal piece heated by an electrical heater"
    },
    "inputOutput": {
        "fixedInputs": [
            {
                "id": "T0",
                "text": "Initial temperature, $T_0$ [°C]",
                "value": 25
            }
        ],
        "inputs": [
            {
                "type": "slider",
                "id": "Qdot",
                "text": "Heating power, $\\dot{Q}$ [kW]",
                "min": 0.5,
                "max": 3,
                "initialValue": 2.5,
                "step": 0.1
            },
            {
                "type": "slider",
                "id": "m",
                "text": "Mass, $m$ [kg]",
                "min": 5,
                "max": 15,
                "initialValue": 8,
                "step": 0.1
            },
            {
                "type": "slider",
                "id": "c",
                "text": "Specific heat, $c$ [kJ/(kg·K)]",
                "min": 0.3,
                "max": 1,
                "initialValue": 0.4,
                "step": 0.01
            },
            {
                "type": "slider",
                "id": "t",
                "text": "Time, $t$ [s]",
                "min": 0,
                "max": 100,
                "initialValue": 60,
                "step": 1
            }
        ],
        "outputs": [
            {
                "id": "T",
                "text": "Temperature, $T(t)$ [°C]",
                "type": "calculation",
                "value": "T0 + (Qdot / (m * c)) * t",
                "decimals": 2
            },
            {
                "id": "rate",
                "text": "Temperature rise rate, $\\dot{Q}/(mc)$ [K/s]",
                "type": "calculation",
                "value": "Qdot / (m * c)",
                "decimals": 3
            }
        ],
        "outputColumns": 2
    },
    "plots": {
        "aspectRatio": 1.45,
        "settings": [
            [
                {
                    "x": "t",
                    "y": "T",
                    "width": "50%",
                    "xLabel": "$t \\text{ [s]}$",
                    "yLabel": "$T(t) \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 100,
                    "xTickInterval": 10,
                    "yMin": 0,
                    "yMax": 250,
                    "yTickInterval": 50
                },
                {
                    "x": "Qdot",
                    "y": "rate",
                    "width": "50%",
                    "xLabel": "$\\dot{Q} \\text{ [kW]}$",
                    "yLabel": "$\\dot{Q}/(mc) \\text{ [K/s]}$",
                    "xMin": 0,
                    "xMax": 3,
                    "xTickInterval": 0.5,
                    "yMin": 0,
                    "yMax": 3,
                    "yTickInterval": 0.5

                }
            ],
            [
                
                {
                    "x": "m",
                    "y": "rate",
                    "width": "50%",
                    "xLabel": "$m \\text{ [kg]}$",
                    "yLabel": "$\\dot{Q}/(mc) \\text{ [K/s]}$",
                    "xMin": 5,
                    "xMax": 15,
                    "xTickInterval": 2,
                    "yMin": 0,
                    "yMax": 3,
                    "yTickInterval": 0.5
                },
                {
                    "x": "c",
                    "y": "rate",
                    "width": "50%",
                    "xLabel": "$c \\text{ [kJ/(kg·K)]}$",
                    "yLabel": "$\\dot{Q}/(mc) \\text{ [K/s]}$",
                    "xMin": 0.3,
                    "xMax": 1,
                    "xTickInterval": 0.1,
                    "yMin": 0,
                    "yMax": 3,
                    "yTickInterval": 0.5
                }
            ]
        ],        
    }
};
