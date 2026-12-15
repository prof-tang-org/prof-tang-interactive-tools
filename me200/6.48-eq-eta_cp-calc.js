const R134A = 'R134a';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated-vapor properties embedded for the requested diagram ranges.
const SATURATED_VAPOR_P_H = [
    [100, 382.599], [150, 388.321], [200, 392.619], [250, 396.084],
    [300, 398.995], [350, 401.508], [400, 403.719], [450, 405.692],
    [500, 407.471], [550, 409.09], [600, 410.571], [650, 411.935],
    [700, 413.197], [750, 414.369], [800, 415.46], [850, 416.478],
    [900, 417.431], [950, 418.324], [1000, 419.162], [1050, 419.949],
    [1100, 420.689], [1150, 421.386], [1200, 422.041], [1250, 422.658],
    [1300, 423.238], [1350, 423.783], [1400, 424.296], [1450, 424.777],
    [1500, 425.227], [1550, 425.649], [1600, 426.043], [1650, 426.41],
    [1700, 426.751], [1750, 427.066], [1800, 427.356], [1850, 427.623],
    [1900, 427.865], [1950, 428.084], [2000, 428.28]
];

const SATURATED_VAPOR_T_H = [
    [0, 398.603], [5, 401.492], [10, 404.318], [15, 407.073],
    [20, 409.748], [25, 412.334], [30, 414.819], [35, 417.189],
    [40, 419.429], [45, 421.519], [50, 423.437], [55, 425.153],
    [60, 426.63], [65, 427.818], [70, 428.65], [75, 429.03],
    [80, 428.814], [85, 427.76], [90, 425.416], [95, 420.669],
    [100, 407.683]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_648_eta_cp(inputs) {
    const massFlow = Number(inputs.mdot ?? 0.05);
    const temperature1 = Number(inputs.T1 ?? 15);
    const pressure1 = Number(inputs.p1 ?? 400);
    const efficiency = Number(inputs.eta ?? 0.7);
    const pressure2 = Number(inputs.p2 ?? 1400);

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
            R134A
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
            R134A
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
            R134A
        ),
        'isentropic exit enthalpy'
    ) / J_PER_KJ;

    const enthalpy2 = enthalpy1 + (enthalpy2s - enthalpy1) / efficiency;
    const compressorPower = massFlow * (enthalpy2 - enthalpy1);

    const isentropicTemperature2 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressure2 * PA_PER_KPA,
            'H',
            enthalpy2s * J_PER_KJ,
            R134A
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
            R134A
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
            R134A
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
        Wcp: compressorPower,
        sat_vapor_ph: SATURATED_VAPOR_P_H.map(([p, h]) => [h, p]),
        sat_vapor_th: SATURATED_VAPOR_T_H.map(([t, h]) => [h, t]),
        ph_process: [[enthalpy1, pressure1], [enthalpy2, pressure2]],
        ph_process_isentropic: [[enthalpy1, pressure1], [enthalpy2s, pressure2]],
        th_process: [[enthalpy1, temperature1], [enthalpy2, temperature2]],
        th_process_isentropic: [[enthalpy1, temperature1], [enthalpy2s, isentropicTemperature2]]
    };
}
