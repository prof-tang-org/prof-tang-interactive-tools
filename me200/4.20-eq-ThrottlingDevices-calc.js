const R134A = 'R134a';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated-liquid enthalpy data embedded for the requested diagram ranges.
const SATURATED_LIQUID_P_H = [
    [100, 165.442], [150, 177.358], [200, 186.596], [250, 194.27],
    [300, 200.903], [350, 206.79], [400, 212.111], [450, 216.987],
    [500, 221.502], [550, 225.718], [600, 229.682], [650, 233.431],
    [700, 236.993], [750, 240.392], [800, 243.645], [850, 246.77],
    [900, 249.78], [950, 252.685], [1000, 255.496], [1050, 258.221],
    [1100, 260.867], [1150, 263.44], [1200, 265.947], [1250, 268.393],
    [1300, 270.781], [1350, 273.116], [1400, 275.402], [1450, 277.642],
    [1500, 279.839], [1550, 281.996], [1600, 284.114]
];

const SATURATED_LIQUID_T_H = [
    [0, 200], [5, 206.752], [10, 213.577], [15, 220.48],
    [20, 227.468], [25, 234.546], [30, 241.722], [35, 249.007],
    [40, 256.409], [45, 263.943], [50, 271.623], [55, 279.469],
    [60, 287.505]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_throttling_devices(inputs) {
    const temperature1 = Number(inputs.T1 ?? 40);
    const pressure1 = Number(inputs.p1 ?? 1400);
    const pressure2 = Number(inputs.p2 ?? 1000);

    if (![temperature1, pressure1, pressure2].every(Number.isFinite)) {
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

    const enthalpy2 = enthalpy1;
    const saturationTemperature1 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressure1 * PA_PER_KPA,
            'Q',
            0,
            R134A
        ),
        'State 1 saturation temperature'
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

    const saturationTemperature2 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressure2 * PA_PER_KPA,
            'Q',
            0,
            R134A
        ),
        'State 2 saturation temperature'
    ) - KELVIN_OFFSET;

    const quality2 = requireFinite(
        window.PropsSI(
            'Q',
            'P',
            pressure2 * PA_PER_KPA,
            'H',
            enthalpy2 * J_PER_KJ,
            R134A
        ),
        'exit quality'
    );

    return {
        Tsat1: saturationTemperature1,
        SC1: saturationTemperature1 - temperature1,
        h1: enthalpy1,
        h2: enthalpy2,
        T2: temperature2,
        Tsat2: saturationTemperature2,
        x2: quality2,
        sat_liquid_ph: SATURATED_LIQUID_P_H.map(([p, h]) => [h, p]),
        sat_liquid_th: SATURATED_LIQUID_T_H.map(([t, h]) => [h, t]),
        ph_process: [[enthalpy1, pressure1], [enthalpy2, pressure2]],
        th_process: [[enthalpy1, temperature1], [enthalpy2, temperature2]]
    };
}
