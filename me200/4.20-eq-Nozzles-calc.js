const WATER = 'Water';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated-vapor properties embedded for the requested diagram ranges.
const SATURATED_VAPOR_P_H = [
    [100, 2674.948], [200, 2706.231], [300, 2724.883], [400, 2738.053],
    [500, 2748.109], [600, 2756.143], [700, 2762.753], [800, 2768.303],
    [900, 2773.033], [1000, 2777.109], [1100, 2780.648], [1200, 2783.742],
    [1300, 2786.457], [1400, 2788.847], [1500, 2790.956], [1600, 2792.817],
    [1700, 2794.46], [1800, 2795.907], [1900, 2797.179], [2000, 2798.293],
    [2100, 2799.263], [2200, 2800.101], [2300, 2800.82], [2400, 2801.427],
    [2500, 2801.932], [2600, 2802.342], [2700, 2802.664], [2800, 2802.903],
    [2900, 2803.064], [3000, 2803.153], [3100, 2803.174], [3200, 2803.13],
    [3300, 2803.025], [3400, 2802.862], [3500, 2802.645], [3600, 2802.375],
    [3700, 2802.056], [3800, 2801.689], [3900, 2801.276], [4000, 2800.821],
    [4100, 2800.323], [4200, 2799.786], [4300, 2799.209], [4400, 2798.596],
    [4500, 2797.947], [4600, 2797.264], [4700, 2796.547], [4800, 2795.797],
    [4900, 2795.016], [5000, 2794.205]
];

const SATURATED_VAPOR_T_H = [
    [150, 2745.9], [200, 2792.007], [210, 2797.27], [220, 2800.947], [230, 2802.897],
    [240, 2802.956], [250, 2800.933], [260, 2796.603], [270, 2789.693],
    [280, 2779.867], [290, 2766.699], [300, 2749.639], [310, 2727.946],
    [320, 2700.586], [330, 2666.031], [340, 2621.846], [350, 2563.637],
    [360, 2481.492], [370, 2334.518], [380, null], [390, null], [400, null]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_nozzles(inputs) {
    const temperature1 = Number(inputs.T1 ?? 350);
    const pressure1 = Number(inputs.p1 ?? 4000);
    const velocity1 = Number(inputs.V1 ?? 10);
    const pressure2 = Number(inputs.p2 ?? 1700);
    const velocity2 = Number(inputs.V2 ?? 500);

    if (![temperature1, pressure1, velocity1, pressure2, velocity2].every(Number.isFinite)) {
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

    const enthalpy2 = enthalpy1
        + (velocity1 * velocity1 - velocity2 * velocity2) / (2 * J_PER_KJ);

    const temperature2 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressure2 * PA_PER_KPA,
            'H',
            enthalpy2 * J_PER_KJ,
            WATER
        ),
        'outlet temperature'
    ) - KELVIN_OFFSET;

    return {
        h1: enthalpy1,
        h2: enthalpy2,
        T2: temperature2,
        sat_vapor_ph: SATURATED_VAPOR_P_H.map(([p, h]) => [h, p]),
        sat_vapor_th: SATURATED_VAPOR_T_H
            .filter(([, h]) => Number.isFinite(h))
            .map(([t, h]) => [h, t]),
        ph_process: [[enthalpy1, pressure1], [enthalpy2, pressure2]],
        th_process: [[enthalpy1, temperature1], [enthalpy2, temperature2]]
    };
}
