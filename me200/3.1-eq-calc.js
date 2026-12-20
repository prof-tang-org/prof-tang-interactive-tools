// Saturation data and isobar points embedded from the original 3.1-eq simulation.
const SAT = [
    [20, 0.0234, 0.00100, 57.75670, 83.9118, 2402.3221, 83.9141, 2537.4334, 0.2965, 8.6660],
    [40, 0.0738, 0.00101, 19.51514, 167.5256, 2429.3922, 167.5330, 2573.5103, 0.5724, 8.2555],
    [50, 0.1235, 0.00101, 12.026911, 209.3293, 2442.7331, 209.3418, 2591.2889, 0.7038, 8.0748],
    [60, 0.1995, 0.00102, 7.66723, 251.1601, 2455.9010, 251.1804, 2608.8349, 0.8313, 7.9081],
    [80, 0.4741, 0.00103, 3.40516, 334.9636, 2481.5621, 335.0124, 2643.0159, 1.0756, 7.6111],
    [100, 1.0142, 0.00104, 1.67177, 419.0603, 2506.0227, 419.1662, 2675.5699, 1.3072, 7.3541],
    [120, 1.9867, 0.00106, 0.89121, 503.6010, 2528.8647, 503.8117, 2705.9258, 1.5279, 7.1213],
    [140, 3.6154, 0.00108, 0.50845, 588.7713, 2549.6169, 589.1617, 2733.4430, 1.7392, 6.9293],
    [160, 6.1823, 0.00110, 0.30678, 674.7922, 2567.7781, 675.4735, 2757.4413, 1.9426, 6.7491],
    [180, 10.0281, 0.00113, 0.19384, 761.9233, 2582.8280, 763.0538, 2777.2149, 2.1392, 6.5840],
    [200, 15.5493, 0.00116, 0.12721, 850.4730, 2594.2041, 852.2713, 2792.0070, 2.3305, 6.4302],
    [220, 23.1959, 0.00119, 0.08609, 940.8180, 2601.2484, 943.5787, 2800.9471, 2.5177, 6.2840],
    [240, 33.4693, 0.00123, 0.05970, 1033.4369, 2603.1275, 1037.5518, 2802.9556, 2.7020, 6.1423],
    [260, 46.9226, 0.00128, 0.04217, 1128.9701, 2598.7152, 1134.9580, 2796.6032, 2.8849, 6.0016],
    [280, 64.1658, 0.00133, 0.03015, 1228.3324, 2586.3903, 1236.8847, 2779.8667, 3.0685, 5.8579],
    [300, 85.8790, 0.00140, 0.02166, 1332.9486, 2563.6239, 1345.0079, 2749.6388, 3.2552, 5.7059],
    [320, 112.8429, 0.00150, 0.01547, 1445.3080, 2526.0102, 1462.2236, 2700.5858, 3.4494, 5.5372],
    [340, 146.0068, 0.00164, 0.01078, 1570.6196, 2464.4408, 1594.5290, 2621.8456, 3.6601, 5.3356],
    [360, 186.6601, 0.00190, 0.00695, 1726.2850, 2351.7759, 1761.6646, 2481.4925, 3.9167, 5.0536],
    [370, 210.4356, 0.00222, 0.00495, 1844.0715, 2230.2593, 1890.6872, 2334.5183, 4.1112, 4.8012],
    [371, 212.9711, 0.00228, 0.00470, 1862.0213, 2208.2205, 1910.5742, 2308.3055, 4.1412, 4.7586],
    [372, 215.5395, 0.00237, 0.00441, 1884.2109, 2180.4973, 1935.2552, 2275.5162, 4.1785, 4.7059],
    [373, 218.1417, 0.00251, 0.00251, 1914.9558, 2141.5764, 1969.6716, 2229.8147, 4.2308, 4.6334],
    [373.946, 220.6400, 0.00311, 0.00311, 2015.7345, 2015.7345, 2084.2563, 2084.2563, 4.4070, 4.4070]
];

const ISOBARS = {
    "0.1235": {
        color: "#a78bfa",
        pts: [
            [20, 0.0010018, 83.9112, 83.9237, 0.2965],
            [50, 0.0010121, 209.33, 209.34, 0.70381],
            [50, 12.0269149, 2442.73, 2591.29, 8.07483],
            [80, 12.9761, 2486.344, 2648.934, 8.2389]
        ]
    },
    "1.014": {
        color: "#10b981",
        pts: [
            [70, 0.0010223, 293.0189, 293.1226, 0.95551],
            [100, 0.0010435, 419.06, 419.17, 1.30721],
            [100, 1.677661, 2506.02, 2675.57, 7.35412],
            [130, 1.8155, 2552.52, 2736.617, 7.5116]
        ]
    },
    "15.55": {
        color: "#f59e0b",
        pts: [
            [170, 0.0011114, 717.7689, 719.4996, 2.0407],
            [200, 0.0011565, 850.47, 852.27, 2.33053],
            [200, 0.1272104, 2594.20, 2792.01, 6.43015],
            [230, 0.1391, 2656.686, 2872.855, 6.5962]
        ]
    },
    "85.88": {
        color: "#3b82f6",
        pts: [
            [270, 0.001296, 1173.181, 1184.298, 2.9673],
            [300, 0.0014042, 1332.95, 1345.01, 3.25517],
            [300, 0.0216601, 2563.62, 2749.64, 5.70589],
            [330, 0.02545, 2677.221, 2895.627, 5.9549]
        ]
    }
};

const SAT_MAP = {};
SAT.forEach(row => {
    SAT_MAP[row[0]] = {
        T: row[0],
        P: row[1],
        vf: row[2],
        vg: row[3],
        uf: row[4],
        ug: row[5],
        hf: row[6],
        hg: row[7],
        sf: row[8],
        sg: row[9]
    };
});

function getSat(temperature) {
    return SAT_MAP[temperature] || SAT_MAP[100];
}

function calcProps(temperature, quality) {
    const sat = getSat(temperature);
    return {
        P: sat.P,
        vf: sat.vf,
        vg: sat.vg,
        v: sat.vf + quality * (sat.vg - sat.vf),
        uf: sat.uf,
        ug: sat.ug,
        u: sat.uf + quality * (sat.ug - sat.uf),
        hf: sat.hf,
        hg: sat.hg,
        h: sat.hf + quality * (sat.hg - sat.hf),
        sf: sat.sf,
        sg: sat.sg,
        s: sat.sf + quality * (sat.sg - sat.sf)
    };
}

export function calculate_31(inputs) {
    const temperature = Number(inputs.T ?? 100);
    const quality = Number(inputs.x ?? 0.6);
    if (!Number.isFinite(temperature) || !Number.isFinite(quality)) {
        throw new TypeError('Temperature and quality must be finite numbers.');
    }
    if (!SAT_MAP[temperature]) {
        throw new RangeError('T must be one of the available saturation temperatures.');
    }
    if (quality < 0 || quality > 1) {
        throw new RangeError('x must be between 0 and 1.');
    }

    const props = calcProps(temperature, quality);
    return {
        p_sat: props.P,
        vf: props.vf,
        vg: props.vg,
        v: props.v,
        uf: props.uf,
        ug: props.ug,
        u: props.u,
        hf: props.hf,
        hg: props.hg,
        h: props.h,
        sf: props.sf,
        sg: props.sg,
        s: props.s
    };
}

export function render31Plot(ctx) {
    const {
        svg,
        d3,
        state,
        plotConfig,
        x,
        y,
        iw,
        ih,
        plot_x_offset,
        plot_y_offset,
        clipId,
        scale
    } = ctx;
    const panel = plotConfig.panel;
    const groupClass = `custom-31-${panel}`;
    svg.selectAll(`.${groupClass}`).remove();

    const group = svg.append('g')
        .attr('class', groupClass)
        .attr('clip-path', `url(#${clipId})`);

    const propertyColumns = {
        v: { liquid: 2, vapor: 3 },
        u: { liquid: 4, vapor: 5 },
        h: { liquid: 6, vapor: 7 },
        s: { liquid: 8, vapor: 9 }
    };
    const propertyIndex = { v: 1, u: 2, h: 3, s: 4 };
    const columns = propertyColumns[panel];
    const sorted = [...SAT].sort((a, b) => a[0] - b[0]);
    const liquidDome = sorted.map(row => ({ x: row[columns.liquid], y: row[0] }));
    const vaporDome = sorted.map(row => ({ x: row[columns.vapor], y: row[0] })).reverse();
    const dome = [...liquidDome, ...vaporDome];

    const line = d3.line()
        .x(point => x(point.x))
        .y(point => y(point.y))
        .defined(point => point.x > 0);

    group.append('path')
        .datum(dome)
        .attr('d', line)
        .attr('fill', 'none')
        .attr('stroke', '#94a3b8')
        .attr('stroke-width', 1.5 * scale);

    Object.entries(ISOBARS).forEach(([pressure, isobar]) => {
        const points = isobar.pts.map(row => ({
            x: row[propertyIndex[panel]],
            y: row[0]
        }));

        group.append('path')
            .datum(points)
            .attr('d', line)
            .attr('fill', 'none')
            .attr('stroke', isobar.color)
            .attr('stroke-width', 1.5 * scale);

        const vaporPoint = points[2];
        group.append('text')
            .attr('x', x(vaporPoint.x) + 4 * scale)
            .attr('y', y(vaporPoint.y) - 4 * scale)
            .attr('font-size', 14 * scale)
            .attr('fill', isobar.color)
            .text(`${pressure} bar`);
    });

    const temperature = Number(state.T ?? 100);
    const quality = Number(state.x ?? 0.6);
    const props = calcProps(temperature, quality);
    group.append('circle')
        .attr('cx', x(props[panel]))
        .attr('cy', y(temperature))
        .attr('r', 5 * scale)
        .attr('fill', '#2563eb')
        .attr('stroke', '#2563eb')
        .attr('stroke-width', 1.2 * scale);

    const liquidKey = {
        v: 'vf',
        u: 'uf',
        h: 'hf',
        s: 'sf'
    }[panel];
    const vaporKey = {
        v: 'vg',
        u: 'ug',
        h: 'hg',
        s: 'sg'
    }[panel];

    const hit = group.append('rect')
        .attr('x', plot_x_offset)
        .attr('y', plot_y_offset)
        .attr('width', iw)
        .attr('height', ih)
        .attr('fill', 'transparent')
        .attr('cursor', 'crosshair');

    hit.call(d3.drag().on('start drag', event => {
        const propertyValue = x.invert(event.x);
        const sat = getSat(temperature);
        let nextQuality = (propertyValue - sat[liquidKey]) / (sat[vaporKey] - sat[liquidKey]);
        nextQuality = Math.max(0, Math.min(1, nextQuality));
        nextQuality = Math.round(nextQuality * 100) / 100;

        const range = document.getElementById('input_x');
        const number = document.getElementById('input_x_num');
        if (range) {
            range.value = nextQuality;
            range.dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (number) number.value = nextQuality;
    }));
}
