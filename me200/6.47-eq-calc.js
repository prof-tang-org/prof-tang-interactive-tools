const WATER = 'Water';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated-vapor properties embedded for the requested diagram ranges.
const SATURATED_VAPOR_P_H = [
    [100, 2674.948], [200, 2706.231], [300, 2724.883], [400, 2738.053],
    [500, 2748.109], [600, 2756.143], [700, 2762.753], [800, 2768.303],
    [900, 2773.033],
    [1000, 2777.109], [1100, 2780.648], [1200, 2783.742],
    [1300, 2786.457], [1400, 2788.847], [1500, 2790.956],
    [1600, 2792.817], [1700, 2794.46], [1800, 2795.907],
    [1900, 2797.179], [2000, 2798.293], [2100, 2799.263],
    [2200, 2800.101], [2300, 2800.82], [2400, 2801.427],
    [2500, 2801.932], [2600, 2802.342], [2700, 2802.664],
    [2800, 2802.903], [2900, 2803.064], [3000, 2803.153],
    [3100, 2803.174], [3200, 2803.13], [3300, 2803.025],
    [3400, 2802.862], [3500, 2802.645], [3600, 2802.375],
    [3700, 2802.056], [3800, 2801.689], [3900, 2801.276],
    [4000, 2800.821], [4100, 2800.323], [4200, 2799.786],
    [4300, 2799.209], [4400, 2798.596], [4500, 2797.947],
    [4600, 2797.264], [4700, 2796.547], [4800, 2795.797],
    [4900, 2795.016], [5000, 2794.205]
];

const SATURATED_VAPOR_T_S = [
    [150, 6.837], [200, 6.430], [210, 6.356], [220, 6.284], [230, 6.213],
    [240, 6.142], [250, 6.072], [260, 6.002], [270, 5.930],
    [280, 5.858], [290, 5.783], [300, 5.706], [310, 5.624],
    [320, 5.537], [330, 5.442], [340, 5.336], [350, 5.211],
    [360, 5.054], [370, 4.801]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_647(inputs) {
    const temperature1 = Number(inputs.T1 ?? 350);
    const pressure1 = Number(inputs.p1 ?? 4000);
    const velocity1 = Number(inputs.V1 ?? 10);
    const efficiency = Number(inputs.eta ?? 0.9);
    const pressure2 = Number(inputs.p2 ?? 1700);

    if (![temperature1, pressure1, velocity1, efficiency, pressure2]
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

    const isentropicVelocity2 = Math.sqrt(
        Math.max(
            0,
            velocity1 * velocity1
                + 2 * J_PER_KJ * (enthalpy1 - enthalpy2s)
        )
    );
    const velocity2 = Math.sqrt(efficiency) * isentropicVelocity2;
    const enthalpy2 = enthalpy1
        - (velocity2 * velocity2 - velocity1 * velocity1) / (2 * J_PER_KJ);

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
        h2s: enthalpy2s,
        T2s: isentropicTemperature2,
        s2s: entropy1,
        h2: enthalpy2,
        T2: temperature2,
        s1: entropy1,
        V2s: isentropicVelocity2,
        s2: entropy2,
        V2: velocity2,
        sat_vapor_ph: SATURATED_VAPOR_P_H.map(([p, h]) => [h, p]),
        sat_vapor_ts: SATURATED_VAPOR_T_S.map(([t, s]) => [s, t]),
        ph_process: [[enthalpy1, pressure1], [enthalpy2, pressure2]],
        ph_process_isentropic: [[enthalpy1, pressure1], [enthalpy2s, pressure2]],
        ts_process: [[entropy1, temperature1], [entropy2, temperature2]],
        ts_process_isentropic: [[entropy1, temperature1], [entropy1, isentropicTemperature2]]
    };
}
