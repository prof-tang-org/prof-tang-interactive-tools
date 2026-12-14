const R134A = 'R134a';
const WATER = 'Water';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated R134a data embedded for the requested diagram ranges.
const SATURATED_LIQUID_P_H = [
    [700, 236.993], [750, 240.392], [800, 243.645], [850, 246.77],
    [900, 249.78], [950, 252.685], [1000, 255.496], [1050, 258.221],
    [1100, 260.867], [1150, 263.44], [1200, 265.947]
];

const SATURATED_VAPOR_P_H = [
    [700, 413.197], [750, 414.369], [800, 415.46], [850, 416.478],
    [900, 417.431], [950, 418.324], [1000, 419.162], [1050, 419.949],
    [1100, 420.689], [1150, 421.386], [1200, 422.041]
];

const SATURATED_LIQUID_T_H = [
    [20, 227.468], [25, 234.546], [30, 241.722], [35, 249.007],
    [40, 256.409], [45, 263.943], [50, 271.623], [55, 279.469],
    [60, 287.505], [65, 295.762], [70, 304.282], [75, 313.128],
    [80, 322.39], [85, 332.224], [90, 342.928]
];

const SATURATED_VAPOR_T_H = [
    [20, 409.748], [25, 412.334], [30, 414.819], [35, 417.189],
    [40, 419.429], [45, 421.519], [50, 423.437], [55, 425.153],
    [60, 426.63], [65, 427.818], [70, 428.65], [75, 429.03],
    [80, 428.814], [85, 427.76], [90, 425.416]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_he_condensers(inputs) {
    const massFlowHot = Number(inputs.mdot_h ?? 0.1);
    const temperatureHot1 = Number(inputs.T_h1 ?? 75);
    const pressureHot1 = Number(inputs.p_h1 ?? 1000);
    const pressureHot2 = Number(inputs.p_h2 ?? 1000);
    const massFlowCold = Number(inputs.mdot_c ?? 1);
    const temperatureCold1 = Number(inputs.T_c1 ?? 30);
    const pressureCold1 = Number(inputs.p_c1 ?? 150);
    const temperatureCold2 = Number(inputs.T_c2 ?? 34);
    const pressureCold2 = Number(inputs.p_c2 ?? 150);

    if (![
        massFlowHot,
        temperatureHot1,
        pressureHot1,
        pressureHot2,
        massFlowCold,
        temperatureCold1,
        pressureCold1,
        temperatureCold2,
        pressureCold2
    ].every(Number.isFinite)) {
        throw new TypeError('All inputs must be finite numbers.');
    }

    const enthalpyHot1 = requireFinite(
        window.PropsSI(
            'H',
            'T',
            temperatureHot1 + KELVIN_OFFSET,
            'P',
            pressureHot1 * PA_PER_KPA,
            R134A
        ),
        'hot-stream inlet enthalpy'
    ) / J_PER_KJ;

    const enthalpyCold1 = requireFinite(
        window.PropsSI(
            'H',
            'T',
            temperatureCold1 + KELVIN_OFFSET,
            'P',
            pressureCold1 * PA_PER_KPA,
            WATER
        ),
        'cold-stream inlet enthalpy'
    ) / J_PER_KJ;

    const enthalpyCold2 = requireFinite(
        window.PropsSI(
            'H',
            'T',
            temperatureCold2 + KELVIN_OFFSET,
            'P',
            pressureCold2 * PA_PER_KPA,
            WATER
        ),
        'cold-stream exit enthalpy'
    ) / J_PER_KJ;

    const enthalpyHot2 = enthalpyHot1
        + (massFlowCold / massFlowHot) * (enthalpyCold1 - enthalpyCold2);

    const temperatureHot2 = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressureHot2 * PA_PER_KPA,
            'H',
            enthalpyHot2 * J_PER_KJ,
            R134A
        ),
        'hot-stream exit temperature'
    ) - KELVIN_OFFSET;

    const saturatedVaporPoint = SATURATED_VAPOR_P_H.find(
        ([pressure]) => pressure === pressureHot2
    );
    if (!saturatedVaporPoint) {
        throw new Error(
            `Embedded saturated-vapor data does not contain ${pressureHot2} kPa.`
        );
    }

    const saturatedLiquidPoint = SATURATED_LIQUID_P_H.find(
        ([pressure]) => pressure === pressureHot2
    );
    if (!saturatedLiquidPoint) {
        throw new Error(
            `Embedded saturated-liquid data does not contain ${pressureHot2} kPa.`
        );
    }

    const saturatedVaporTemperature = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressureHot2 * PA_PER_KPA,
            'Q',
            1,
            R134A
        ),
        'hot-stream saturated-vapor temperature'
    ) - KELVIN_OFFSET;

    const saturatedLiquidTemperature = requireFinite(
        window.PropsSI(
            'T',
            'P',
            pressureHot2 * PA_PER_KPA,
            'Q',
            0,
            R134A
        ),
        'hot-stream saturated-liquid temperature'
    ) - KELVIN_OFFSET;

    const qualityHot2 = requireFinite(
        window.PropsSI(
            'Q',
            'P',
            pressureHot2 * PA_PER_KPA,
            'H',
            enthalpyHot2 * J_PER_KJ,
            R134A
        ),
        'hot-stream exit quality'
    );

    const heatExchangeRate = massFlowCold * (enthalpyCold2 - enthalpyCold1);

    return {
        h_h1: enthalpyHot1,
        h_h2: enthalpyHot2,
        T_h2: temperatureHot2,
        Tsat_h2: saturatedVaporTemperature,
        x_h2: qualityHot2,
        h_c1: enthalpyCold1,
        h_c2: enthalpyCold2,
        Q_HE: heatExchangeRate,
        sat_liquid_ph: SATURATED_LIQUID_P_H.map(([p, h]) => [h, p]),
        sat_vapor_ph: SATURATED_VAPOR_P_H.map(([p, h]) => [h, p]),
        sat_liquid_th: SATURATED_LIQUID_T_H.map(([t, h]) => [h, t]),
        sat_vapor_th: SATURATED_VAPOR_T_H.map(([t, h]) => [h, t]),
        ph_process: [[enthalpyHot1, pressureHot1], [enthalpyHot2, pressureHot2]],
        th_process: qualityHot2 < 0 && enthalpyHot2 < saturatedLiquidPoint[1]
            ? [
                [enthalpyHot1, temperatureHot1],
                [saturatedVaporPoint[1], saturatedVaporTemperature],
                [saturatedLiquidPoint[1], saturatedLiquidTemperature],
                [enthalpyHot2, temperatureHot2]
            ]
            : [
                [enthalpyHot1, temperatureHot1],
                [saturatedVaporPoint[1], saturatedVaporTemperature],
                [enthalpyHot2, temperatureHot2],
                [enthalpyHot2, temperatureHot2]
            ]
    };
}
