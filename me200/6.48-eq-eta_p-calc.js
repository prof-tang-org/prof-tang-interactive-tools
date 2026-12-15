const WATER = 'Water';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated-liquid properties embedded for the requested diagram ranges.
const SATURATED_LIQUID_P_H = [
    [5.153, 140], [5.223, 141], [5.293, 142], [5.364, 143], [5.436, 144],
    [5.508, 145], [5.582, 146], [5.656, 147], [5.732, 148], [5.808, 149],
    [5.885, 150], [5.962, 151], [6.041, 152], [6.121, 153], [6.201, 154],
    [6.283, 155], [6.365, 156], [6.449, 157], [6.533, 158], [6.618, 159],
    [6.704, 160], [6.791, 161], [6.879, 162], [6.968, 163], [7.059, 164],
    [7.15, 165], [7.242, 166], [7.335, 167], [7.429, 168], [7.524, 169],
    [7.62, 170]
];

const SATURATED_LIQUID_T_S = [
    [25, 0.367], [30, 0.436], [35, 0.505], [38, 0.545], [38.4, 0.55]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_648_eta_p(inputs) {
    const massFlow = Number(inputs.mdot ?? 1);
    const temperature1 = Number(inputs.T1 ?? 35);
    const pressure1 = Number(inputs.p1 ?? 8);
    const efficiency = Number(inputs.eta ?? 0.85);
    const pressure2 = Number(inputs.p2 ?? 8000);

    if (![massFlow, temperature1, pressure1, efficiency, pressure2]
        .every(Number.isFinite)) {
        throw new TypeError('All inputs must be finite numbers.');
    }

    const enthalpy1 = requireFinite(
        window.PropsSI(
            'H',
            'T',
            temperature1 + KELVIN_OFFSET,
            'P',
            pressure1 * PA_PER_KPA,
            WATER
        ),
        'inlet enthalpy'
    ) / J_PER_KJ;

    const entropy1 = requireFinite(
        window.PropsSI(
            'S',
            'T',
            temperature1 + KELVIN_OFFSET,
            'P',
            pressure1 * PA_PER_KPA,
            WATER
        ),
        'inlet entropy'
    ) / J_PER_KJ;

    const enthalpy2s = requireFinite(
        window.PropsSI(
            'H',
            'P',
            pressure2 * PA_PER_KPA,
            'S',
            entropy1 * J_PER_KJ,
            WATER
        ),
        'isentropic exit enthalpy'
    ) / J_PER_KJ;

    const enthalpy2 = enthalpy1 + (enthalpy2s - enthalpy1) / efficiency;
    const pumpPower = massFlow * (enthalpy2 - enthalpy1);

    const isentropicTemperature2 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressure2 * PA_PER_KPA,
            'H',
            enthalpy2s * J_PER_KJ,
            WATER
        ),
        'isentropic exit temperature'
    ) - KELVIN_OFFSET;

    const temperature2 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressure2 * PA_PER_KPA,
            'H',
            enthalpy2 * J_PER_KJ,
            WATER
        ),
        'exit temperature'
    ) - KELVIN_OFFSET;

    const entropy2 = requireFinite(
        window.PropsSI(
            'S',
            'P',
            pressure2 * PA_PER_KPA,
            'H',
            enthalpy2 * J_PER_KJ,
            WATER
        ),
        'exit entropy'
    ) / J_PER_KJ;

    return {
        h1: enthalpy1,
        s1: entropy1,
        s2s: entropy1,
        h2s: enthalpy2s,
        T2s: isentropicTemperature2,
        h2: enthalpy2,
        T2: temperature2,
        s2: entropy2,
        Wp: pumpPower,
        sat_liquid_ph: SATURATED_LIQUID_P_H.map(([p, h]) => [h, p]),
        sat_liquid_ts: SATURATED_LIQUID_T_S.map(([t, s]) => [s, t]),
        ph_process: [[enthalpy1, pressure1], [enthalpy2, pressure2]],
        ph_process_isentropic: [[enthalpy1, pressure1], [enthalpy2s, pressure2]],
        ts_process: [[entropy1, temperature1], [entropy2, temperature2]],
        ts_process_isentropic: [[entropy1, temperature1], [entropy1, isentropicTemperature2]]
    };
}
