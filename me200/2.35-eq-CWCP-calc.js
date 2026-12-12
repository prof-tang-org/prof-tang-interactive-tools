const WATER = 'Water';
const KELVIN_OFFSET = 273.15;
const PA_PER_KPA = 1000;
const J_PER_KJ = 1000;

// Saturated-water data embedded for the requested diagram ranges.
// Values are specific volumes in m^3/kg.
const PV_LIQUID = [
    [80, 0.001038],
    [100, 0.001043],
    [120, 0.001047],
    [150, 0.001053],
    [200, 0.001061],
    [220, 0.001064]
];
const PV_VAPOR = [
    [80, 2.087],
    [90, 1.870],
    [100, 1.694],
    [110, 1.548],
    [120, 1.428],
    [135, 1.280],
    [150, 1.159],
    [160, 1.0974],
    [175, 1.005],
    [200, 0.8857],
    [210, 0.841],
    [220, 0.808]
];
const TV_LIQUID = [
    [80, 0.001029],
    [90, 0.001036],
    [100, 0.001043],
    [110, 0.001052],
    [120, 0.001060],
    [130, 0.001070],
    [140, 0.001080],
    [150, 0.001091],
    [160, 0.001102],
    [170, 0.001114],
    [180, 0.001127],
    [190, 0.001141],
    [200, 0.001157],
    [210, 0.001173],
    [220, 0.001190]
];
const TV_VAPOR = [
    [80, 3.407],
    [82.5, 3.1135],
    [85, 2.820],
    [90, 2.359],
    [95, 1.984],
    [100, 1.673],
    [105, 1.428],
    [110, 1.210],
    [115, 1.035],
    [120, 0.8919],
    [125, 0.772],
    [130, 0.6685],
    [135, 0.582],
    [140, 0.5089],
    [145, 0.446],
    [150, 0.3928],
    [155, 0.346],
    [160, 0.3068],
    [165, 0.272],
    [170, 0.2428],
    [175, 0.216],
    [180, 0.1941],
    [185, 0.174],
    [190, 0.1565],
    [195, 0.140],
    [200, 0.1274],
    [205, 0.114],
    [210, 0.1044],
    [215, 0.0945],
    [220, 0.08619]
];

function requireFinite(value, name) {
    if (!Number.isFinite(value)) {
        throw new Error(`CoolProp returned a non-finite value for ${name}.`);
    }
    return value;
}

export function calculate_cwcp(inputs) {
    const pressure = Number(inputs.p ?? 120);
    const temperature1 = Number(inputs.T1 ?? 180);
    const volume1 = Number(inputs.V1 ?? 9) / 1000;
    const volume2 = Number(inputs.V2 ?? 3) / 1000;

    if (![pressure, temperature1, volume1, volume2].every(Number.isFinite)) {
        throw new TypeError('All inputs must be finite numbers.');
    }

    const pressurePa = pressure * PA_PER_KPA;
    const temperature1K = temperature1 + KELVIN_OFFSET;
    const density1 = requireFinite(
        window.PropsSI('D', 'T', temperature1K, 'P', pressurePa, WATER),
        'state 1 density'
    );
    const specificVolume1 = 1 / density1;
    const internalEnergy1 = requireFinite(
        window.PropsSI('U', 'T', temperature1K, 'P', pressurePa, WATER),
        'state 1 internal energy'
    ) / J_PER_KJ;

    const mass = volume1 / specificVolume1;
    const specificVolume2 = volume2 / mass;
    const density2 = 1 / specificVolume2;
    const internalEnergy2 = requireFinite(
        window.PropsSI('U', 'P', pressurePa, 'D', density2, WATER),
        'state 2 internal energy'
    ) / J_PER_KJ;
    const temperature2 = requireFinite(
        window.PropsSI('T', 'P', pressurePa, 'D', density2, WATER),
        'state 2 temperature'
    ) - KELVIN_OFFSET;
    const saturatedVaporDensity = requireFinite(
        window.PropsSI('D', 'P', pressurePa, 'Q', 1, WATER),
        'saturated vapor density'
    );
    const saturatedVaporTemperature = requireFinite(
        window.PropsSI('T', 'P', pressurePa, 'Q', 1, WATER),
        'saturated vapor temperature'
    ) - KELVIN_OFFSET;
    const quality2 = window.PropsSI('Q', 'P', pressurePa, 'D', density2, WATER);

    const work = mass * pressure * (specificVolume2 - specificVolume1);
    const heat = mass * (
        (internalEnergy2 - internalEnergy1)
        + pressure * (specificVolume2 - specificVolume1)
    );

    return {
        m: mass,
        v1: specificVolume1,
        v2: specificVolume2,
        T2: temperature2,
        x2: quality2,
        W: work,
        Q: heat,
        pv_liquid: PV_LIQUID.map(([p, v]) => [v, p]),
        pv_vapor: PV_VAPOR.map(([p, v]) => [v, p]),
        pv_cycle: [[specificVolume1, pressure], [specificVolume2, pressure]],
        tv_liquid: TV_LIQUID.map(([t, v]) => [v, t]),
        tv_vapor: TV_VAPOR.map(([t, v]) => [v, t]),
        tv_cycle: temperature2 > saturatedVaporTemperature
            ? [
                [specificVolume1, temperature1],
                [specificVolume2, temperature2],
                [specificVolume2, temperature2]
            ]
            : [
                [specificVolume1, temperature1],
                [1 / saturatedVaporDensity, saturatedVaporTemperature],
                [specificVolume2, temperature2]
            ]
    };
}
