/** @type {import('../typedefs.js').PageData} */
const pageData = {
    "title": "Pumps",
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
                "Negligible changes in temperature and pressure",
                "Negligible heat transfer"
            ]
        },
        {
            "type": "equations",
            "content": [
                "\\dot W_p=-\\dot W_{cv}=\\dot m\\left[\\frac{1}{2}\\left(V_2^2-V_1^2\\right)+g\\left(z_2-z_1\\right)\\right]"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$\\dot W_p$", "definition": "power input to the pump" },
                { "symbol": "$\\dot W_{cv}$", "definition": "power done by the defined system" },
                { "symbol": "$\\dot m$", "definition": "mass flow rate" },
                { "symbol": "$V_1$", "definition": "velocity at the system inlet" },
                { "symbol": "$V_2$", "definition": "velocity at the system exit" },
                { "symbol": "$z_1$", "definition": "elevation at the system inlet" },
                { "symbol": "$z_2$", "definition": "elevation at the system exit" },
                { "symbol": "$g$", "definition": "gravitational acceleration" }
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
                "Define an open system, i.e., a control volume, for the pump and pipe with a nozzle as indicated by the dashed line. Apply the first law of thermodynamics to the defined system:",
                "$$\\displaystyle \\frac{dE}{dt}=\\dot Q-\\dot W_{cv}+\\dot m\\left[\\left(h_1-h_2\\right)+\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$"
            ]
        },
        {
            "type": "note",
            "text": [
                "Simplify the equation by applying the assumptions:",
                "$$\\displaystyle 0=-\\dot W_{cv}+\\dot m\\left[\\frac{1}{2}\\left(V_1^2-V_2^2\\right)+g\\left(z_1-z_2\\right)\\right]$$",
                "Thus, the pump power input is:",
                "$$\\displaystyle \\dot W_p=-\\dot W_{cv}=\\dot m\\left[\\frac{1}{2}\\left(V_2^2-V_1^2\\right)+g\\left(z_2-z_1\\right)\\right]$$"
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/4.20-eq-Pumps.png",
        "alt": "Steady-flow pump and pipe schematic"
    },
    "inputOutput": {
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Working fluid: liquid water",
                "value": ""
            },
            {
                "id": "mdot",
                "text": "Mass flow rate, $\\dot m$ [kg/s]",
                "value": 10
            },
            {
                "id": "V1",
                "text": "Inlet velocity, $V_1$ [m/s]",
                "value": 1
            },
            {
                "id": "z1",
                "text": "Inlet elevation, $z_1$ [m]",
                "value": 0
            },
            {
                "id": "g",
                "text": "Gravitational acceleration, $g$ [m/s²]",
                "value": 9.81
            }
        ],
        "inputColumns": 3,
        "inputs": [
            {
                "type": "slider",
                "id": "V2",
                "text": "Exit velocity, $V_2$ [m/s]",
                "min": 3,
                "max": 25,
                "initialValue": 18,
                "step": 1
            },
            {
                "type": "slider",
                "id": "z2",
                "text": "Exit elevation, $z_2$ [m]",
                "min": 3,
                "max": 25,
                "initialValue": 15,
                "step": 1
            }
        ],
        "outputs": [
            {
                "id": "Wp",
                "text": "Pump power input, $\\dot W_p$ [kW]",
                "type": "calculation",
                "value": "mdot * (0.5 * (V2 * V2 - V1 * V1) + g * (z2 - z1)) / 1000",
                "decimals": 3
            }
        ],
        "outputColumns": 1
    },
    "plots": {
        "aspectRatio": 1.5,
        "settings": [
            [
                {
                    "x": "V2",
                    "y": "Wp",
                    "width": "50%",
                    "xLabel": "$V_2 \\text{ [m/s]}$",
                    "yLabel": "$\\dot W_p \\text{ [kW]}$",
                    "xMin": 0,
                    "xMax": 25,
                    "xTickInterval": 5,
                    "yMin": 0,
                    "yMax": 6,
                    "yTickInterval": 1
                },
                {
                    "x": "z2",
                    "y": "Wp",
                    "width": "50%",
                    "xLabel": "$z_2 \\text{ [m]}$",
                    "yLabel": "$\\dot W_p \\text{ [kW]}$",
                    "xMin": 0,
                    "xMax": 25,
                    "xTickInterval": 5,
                    "yMin": 0,
                    "yMax": 6,
                    "yTickInterval": 1
                }
            ]
        ],
        // "text": [
        //     "The pump power input is calculated directly from the mass flow rate, velocity change, and elevation change.",
        //     "No property evaluation is required."
        // ]
    }
};
