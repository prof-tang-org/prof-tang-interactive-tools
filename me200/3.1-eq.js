/** @type {PageData} */
const pageData = {
    "title": "Properties of Water in the Liquid-Vapor Two-Phase Region",
    "layout": {
        "grid": [
            {
                "desktop": "1.2fr 0.8fr",
                "mobile": "100%"
            },
            {
                "desktop": "0.7fr 1.3fr",
                "mobile": "100%"
            }
        ]
    },
    "equationElements": [
        // {
        //     "type": "header",
        //     "text": "Quality (or Vapor Quality) and Two-Phase Mixture Properties"
        // },
        {
            "type": "equations",
            "content": [
                "x = \\frac{m_g}{m_f + m_g}",
                "v = (1-x)v_f + xv_g = v_f + x(v_g - v_f)",
                "u = (1-x)u_f + xu_g = u_f + x(u_g - u_f)",
                "h = (1-x)h_f + xh_g = h_f + x(h_g - h_f)",
                "s = (1-x)s_f + xs_g = s_f + x(s_g - s_f)"
            ]
        },
        {
            "type": "symbols",
            "content": [
                { "symbol": "$x$", "definition": "quality (or vapor quality)" },
                { "symbol": "$m$", "definition": "mass" },
                { "symbol": "$v$", "definition": "specific volume" },
                { "symbol": "$u$", "definition": "specific internal energy" },
                { "symbol": "$h$", "definition": "specific enthalpy" },
                { "symbol": "$s$", "definition": "specific entropy" },
                { "symbol": "subscript $f$", "definition": "saturated liquid" },
                { "symbol": "subscript $g$", "definition": "saturated vapor" }
            ]
        }
    ],
    "schematic": {
        "src": "../assets/me200/3.1-eq.png",
        "alt": "Liquid-vapor two-phase region schematic"
    },
    "inputOutput": {
        "javascriptScript": {
            "path": "../me200/3.1-eq-calc.js",
            "function": "calculate_31"
        },
        "fixedInputs": [
            {
                "id": "fluid",
                "text": "Fluid",
                "value": "water"
            }
        ],
        "inputColumns": 1,
        "inputs": [
            {
                "type": "dropdown",
                "id": "T",
                "text": "Temperature, $T$ [°C]",
                "choices": [
                    { "text": "50 °C", "value": "50" },
                    { "text": "100 °C", "value": "100" },
                    { "text": "200 °C", "value": "200" },
                    { "text": "300 °C", "value": "300" }
                ],
                "initialChoiceIndex": 1
            },
            {
                "type": "slider",
                "id": "x",
                "text": "Quality, $x$ [0, 1]",
                "min": 0,
                "max": 1,
                "step": 0.01,
                "initialValue": 0.6
            }
        ],
        "outputs": [
            {
                "id": "vf",
                "text": "Sat. liquid $v_f$ [m³/kg]",
                "decimals": 4
            },
            {
                "id": "vg",
                "text": "Sat. vapor $v_g$ [m³/kg]",
                "decimals": 4
            },
            {
                "id": "v",
                "text": "Specific volume, $v$ [m³/kg]",
                "decimals": 4
            },
            {
                "id": "uf",
                "text": "Sat. liquid $u_f$ [kJ/kg]",
                "decimals": 4
            },
            {
                "id": "ug",
                "text": "Sat. vapor $u_g$ [kJ/kg]",
                "decimals": 4
            },
            {
                "id": "u",
                "text": "Specific internal energy, $u$ [kJ/kg]",
                "decimals": 4
            },
            {
                "id": "hf",
                "text": "Sat. liquid $h_f$ [kJ/kg]",
                "decimals": 4
            },
            {
                "id": "hg",
                "text": "Sat. vapor $h_g$ [kJ/kg]",
                "decimals": 4
            },
            {
                "id": "h",
                "text": "Specific enthalpy, $h$ [kJ/kg]",
                "decimals": 4
            },
            {
                "id": "sf",
                "text": "Sat. liquid $s_f$ [kJ/(kg·K)]",
                "decimals": 4
            },
            {
                "id": "sg",
                "text": "Sat. vapor $s_g$ [kJ/(kg·K)]",
                "decimals": 4
            },
            {
                "id": "s",
                "text": "Specific entropy, $s$ [kJ/(kg·K)]",
                "decimals": 4
            },
            {
                "id": "p_sat",
                "text": "Saturation pressure, $p_{\\text{sat}}$ [bar]",
                "decimals": 4
            },
        ],
        "outputColumns": 3
    },
    "plots": {
        "aspectRatio": 1.1,
        "settings": [
            [
                {
                    "mode": "override",
                    "customScript": "../me200/3.1-eq-calc.js",
                    "customRender": "render31Plot",
                    "panel": "v",
                    "x": "x",
                    "y": "T",
                    "xLabel": "$v \\text{ [m³/kg]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 0.0001,
                    "xMax": 10000,
                    "xLog": true,
                    "yMin": 0,
                    "yMax": 400,
                    "yTickInterval": 50,
                    "showPoint": false
                },
                {
                    "mode": "override",
                    "customScript": "../me200/3.1-eq-calc.js",
                    "customRender": "render31Plot",
                    "panel": "u",
                    "x": "x",
                    "y": "T",
                    "xLabel": "$u \\text{ [kJ/kg]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 4000,
                    "xTickInterval": 1000,
                    "yMin": 0,
                    "yMax": 400,
                    "yTickInterval": 50,
                    "showPoint": false
                }
            ],
            [
                {
                    "mode": "override",
                    "customScript": "../me200/3.1-eq-calc.js",
                    "customRender": "render31Plot",
                    "panel": "h",
                    "x": "x",
                    "y": "T",
                    "xLabel": "$h \\text{ [kJ/kg]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 4000,
                    "xTickInterval": 1000,
                    "yMin": 0,
                    "yMax": 400,
                    "yTickInterval": 50,
                    "showPoint": false
                },
                {
                    "mode": "override",
                    "customScript": "../me200/3.1-eq-calc.js",
                    "customRender": "render31Plot",
                    "panel": "s",
                    "x": "x",
                    "y": "T",
                    "xLabel": "$s \\text{ [kJ/(kg·K)]}$",
                    "yLabel": "$T \\text{ [°C]}$",
                    "xMin": 0,
                    "xMax": 12,
                    "xTickInterval": 2,
                    "yMin": 0,
                    "yMax": 400,
                    "yTickInterval": 50,
                    "showPoint": false
                }
            ] 
        ],
        "text":"CoolProp is used to evaluate the properties of saturated water liquid and saturatedwater vapor. The blue dot marks the state of interest."
    }
};
