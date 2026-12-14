/**
 * @file typedefs.js
 * @description JSDoc Type Definitions for pageData configuration objects.
 * Use these definitions by placing `/** @type {PageData} *\/` right above the `pageData` declaration in topic files.
 */

/**
 * @typedef {Object} GridConfig
 * @property {string} [desktop] - Grid template columns representation for desktop screens (e.g. "1.2fr 0.8fr")
 * @property {string} [mobile] - Grid template columns representation for mobile screens (e.g. "100%")
 */

/**
 * @typedef {Object} LayoutConfig
 * @property {GridConfig[]} grid - Array of grid configurations for individual sections
 * @property {string} [breakpoint] - Width breakpoint below which layout falls back to mobile (e.g. "768px")
 */

/**
 * @typedef {Object} ListContentItem
 * @property {string} text - Item text, supports markdown and inline MathJax (e.g., "$Fr$ — Froude number")
 */

/**
 * @typedef {Object} EquationElement
 * @property {'header' | 'equation' | 'note' | 'list' | 'schematic'} type - Element layout component type
 * @property {string | string[]} [text] - Content text (supports markdown/MathJax). For 'note' type, can also be an array of strings representing paragraph lines.
 * @property {string} [header] - Header label (specific to 'list' type)
 * @property {ListContentItem[]} [content] - Sub-items/list content (specific to 'list' type)
 * @property {string} [src] - Image path (specific to 'schematic' type)
 * @property {string} [alt] - Image alternative description (specific to 'schematic' type)
 */

/**
 * @typedef {Object} SchematicConfig
 * @property {string} src - Relative path to the schematic image (e.g. "../assets/me310/10.26-eq.png")
 * @property {string} alt - Alternative text description for accessibility
 */

/**
 * @typedef {Object} FixedInput
 * @property {string} id - Unique identifier for the fixed input parameter
 * @property {string} text - Display text / label of the input (supports MathJax)
 * @property {number | string} value - The constant numeric value or calculation formula
 * @property {'calculation'} [type] - Optional evaluation type
 * @property {number | string} [decimals] - Optional number of decimal places or conditional JS expression (e.g. 3, or "conversion-factor == 1.0 ? 3 : 2")
 */

/**
 * @typedef {Object} DropdownChoice
 * @property {string} text - User-facing label in the dropdown menu
 * @property {string | number} value - The parameter value when selected. Use "custom" to expose a custom numeric input.
 */

/**
 * @typedef {Object} InputConfig
 * @property {'slider' | 'number' | 'dropdown' | 'slider-dropdown' | 'swap'} type - Type of input control
 * @property {string} id - Unique identifier used in equations and plots
 * @property {string} [text] - Label for the input control (supports MathJax)
 * @property {number | string} [min] - Minimum boundary value or JS conditional expression (e.g. 0.1, or "conversion-factor == 1.0 ? 5.0 : 15.0")
 * @property {number | string} [max] - Maximum boundary value or JS conditional expression
 * @property {number | string} [step] - Value step interval or JS conditional expression
 * @property {number} [initialValue] - Default starting value for the input (for slider, number, dropdown, and slider-dropdown)
 * @property {'standard' | 'scientific'} [notation] - Number formatting notation (defaults to standard)
 * @property {DropdownChoice[]} [choices] - Array of options (for dropdown and slider-dropdown)
 * @property {number} [initialChoiceIndex] - Index of the initial selected choice (for dropdown and slider-dropdown)
 * @property {string} [notes] - Small descriptive notes rendered under the control (for dropdown and slider-dropdown)
 * @property {SwapOption[]} [options] - Variables the user chooses between (for swap); the selected one is an input, the rest are outputs
 * @property {number} [order] - Position in the controls grid (CSS order); inputs without it count as 0
 * @property {boolean} [carryOver] - For swap: false keeps each slider's own value when the selection changes, instead of starting it at its current output value
 */

/**
 * @typedef {Object} SwapOption
 * @property {string} id - Variable ID, used as both the slider ID and the output ID (with `variables`, only the option ID)
 * @property {string} [text] - Slider and output label (supports MathJax)
 * @property {string} [formula] - Value of this variable when it is not the selected input (e.g. "p1 * V1 / V2")
 * @property {SwapOption[]} [variables] - Several variables selected together by this option; each needs its own id, text, slider fields and formula
 * @property {string} [choiceText] - Plain-text label for the selector dropdown (defaults to text)
 * @property {number | string} [min] - Slider minimum
 * @property {number | string} [max] - Slider maximum
 * @property {number | string} [step] - Slider step
 * @property {number} [initialValue] - Slider starting value
 * @property {number | string} [decimals] - Output decimal places
 * @property {number} [order] - Position of this variable's slider in the controls grid
 */

/**
 * @typedef {Object} OutputConfig
 * @property {string} text - Output display label (supports MathJax)
 * @property {string} id - Unique output identifier
 * @property {'calculation' | 'map'} type - Mode of evaluation
 * @property {string | Array<number | string>} value - Mathematical formula string (for 'calculation') or index-based map values array (for 'map')
 * @property {string} [display] - Optional display template string interpolating {value} and variable IDs (e.g. "{value} < 2e+5, laminar flow")
 * @property {string} [key] - Reference ID of the input dropdown parameter used for indexing map arrays (required for 'map' type)
 * @property {number | string} [decimals] - Optional number of decimal places or conditional JS expression
 * @property {number} [order] - Display position in the outputs grid (CSS order); outputs without it count as 0
 */

/**
 * @typedef {Object} DottedRangeConfig
 * @property {string} variable - ID of the input variable to monitor
 * @property {number | string} min - Lower boundary of the grayed/dotted range
 * @property {number | string} max - Upper boundary of the grayed/dotted range
 */

/**
 * @typedef {Object} PythonScriptConfig
 * @property {string} path - Relative path to the Python script file (e.g. "../test/IdealVCRC-calc.py")
 * @property {string} function - Name of function in the Python script to call (e.g. "calculate_cycle")
 */

/**
 * @typedef {Object} JavaScriptScriptConfig
 * @property {string} path - Relative path to the JavaScript module (e.g. "../me200/IdealVCRC-calc1.js")
 * @property {string} function - Name of the exported calculation function (e.g. "calculate_cycle")
 */

/**
 * @typedef {Object} InputOutputConfig
 * @property {string | PythonScriptConfig} [pythonScript] - External Python calculation engine script config or relative path
 * @property {string} [pythonFunction] - Name of function in pythonScript to call when pythonScript is a path string
 * @property {string | JavaScriptScriptConfig} [javascriptScript] - External JavaScript calculation module config or relative path
 * @property {string} [javascriptFunction] - Name of exported function in javascriptScript when it is a path string
 * @property {FixedInput[]} [fixedInputs] - Read-only constant values in calculations
 * @property {InputConfig[]} inputs - Interactive control parameters
 * @property {OutputConfig[]} outputs - Computed outcomes
 * @property {number} [outputColumns] - Columns for grid-rendering of the outputs (e.g., 3)
 * @property {{ text: string }} [note] - Optional conceptual note describing the simulation
 * @property {DottedRangeConfig | DottedRangeConfig[]} [dottedRange] - Configuration for range where inputs and outputs are grayed out
 */

/**
 * @typedef {Object.<string, any>} ReferenceSetting
 * @description Key-value mapping of input IDs to target values for plotting static reference curves (e.g. polytropic-n: 1.4), alongside an optional text label.
 * @property {string} [text] - Label indicating the parameters of the reference curve (supports MathJax, e.g. "$n = 1.4$")
 * @property {'above' | 'below'} [labelPosition] - Direction to render label text relative to the reference curve within the plot (if set, overrides default right-aligned labels)
 * @property {LabelOffset} [offset] - Nudges the label from its default position, in on-screen pixels
 * @property {LabelAt} [at] - Places the label's center at this point, in axis units (overrides offset and labelPosition)
 * @property {string} [stroke] - Reference curve stroke color
 * @property {string} [lineDash] - SVG dash pattern for the reference curve
 */

/**
 * @typedef {Object} LabelOffset
 * @property {number} [x] - Horizontal nudge in on-screen pixels (+ is right)
 * @property {number} [y] - Vertical nudge in on-screen pixels (+ is down)
 */

/**
 * @typedef {Object} LabelAt
 * @property {number} x - X-axis value of the label's center
 * @property {number} y - Y-axis value of the label's center
 */

/**
 * @typedef {Object} ActiveLabelConfig
 * @property {string} text - Label text (supports MathJax and `{input_id}` placeholders)
 * @property {LabelOffset} [offset] - Nudges the label from its default position, in on-screen pixels; the label still follows the curve
 * @property {LabelAt} [at] - Places the label's center at this point, in axis units (overrides offset)
 */

/**
 * @typedef {Object} PointLabelConfig
 * @property {[number, number]} [offset] - Exact displacement [dx, dy]; screen pixels (positive y points down)
 * @property {'left' | 'center' | 'right'} [anchor] - Manual offset horizontal alignment
 * @property {'top' | 'middle' | 'bottom'} [align] - Manual offset vertical alignment
 * @property {string} [text] - Text content for the point label (supports MathJax, e.g. "$1$")
 * @property {'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right' | 'center'} [location] - Position relative to point
 * @property {number} [offsetX] - Custom X pixel offset overriding location
 * @property {number} [offsetY] - Custom Y pixel offset overriding location
 * @property {string} [color] - Text color for the point label
 * @property {{x: number | string, y: number | string}} [at] - Places the label center at this point in axis units
 */

/**
 * @typedef {Object} PlotSetting
 * @property {string} x - Unique ID of the variable to plot on the X-axis (must be an input parameter)
 * @property {string} y - Unique ID of the variable to plot on the Y-axis (can be an input or output parameter)
 * @property {string} [showWhen] - JS condition; the plot is only drawn while it is truthy (e.g. "spec == 'p2'")
 * @property {string} xLabel - Label for the X-axis (supports MathJax)
 * @property {string} yLabel - Label for the Y-axis (supports MathJax)
 * @property {number | string} xMin - X-axis lower boundary (number or JS conditional expression)
 * @property {number | string} xMax - X-axis upper boundary (number or JS conditional expression)
 * @property {number} [dataPoints] - Exact number of sampled points used to draw the active curve
 * @property {number} yMin - Y-axis lower boundary
 * @property {number | number[]} yMax - Y-axis upper boundary (number, or array of numbers for dynamic scaling options depending on curve values or dropdown choices)
 * @property {string} [key] - Unique ID of the dropdown input parameter to map array values of yMax/yTickInterval/xMin/xMax/xTickInterval to choices
 * @property {number | string | number[]} [xTickInterval] - Tick spacing on the X-axis (supports formulas and arrays)
 * @property {number | number[]} [yTickInterval] - Tick spacing on the Y-axis (supports arrays)
 * @property {number} [xTickRotation] - Angle of rotation for X-axis tick labels (e.g. 45)
 * @property {number} [yTickRotation] - Angle of rotation for Y-axis tick labels (e.g. 45)
 * @property {boolean} [xExponential] - If true, format X-axis tick labels in exponential form
 * @property {boolean} [yExponential] - If true, format Y-axis tick labels in exponential form
 * @property {number} [dottedMin] - Start boundary of dotted range along the X-axis (useful for showing physically impossible regions)
 * @property {number} [dottedMax] - End boundary of dotted range along the X-axis
 * @property {string | ActiveLabelConfig} [activeLabel] - Optional text label rendered on the active curve (supports MathJax and `{input_id}` placeholders, e.g. "$n = {polytropic-n}$"), or an object adding manual placement
 * @property {ReferenceSetting[]} [reference] - Auxiliary static reference curves configurations
 * @property {boolean} [lockDragUnlessCustom] - If true, the plot's draggable point is only interactive when the x-variable's dropdown/slider-dropdown input is set to 'custom'
 * @property {string | Array<[number | string | null, number | string | null]>} [points] - List of 2D tuples representing point coordinates in plot scale
 * @property {Array<string | PointLabelConfig>} [pointLabels] - List of label strings or PointLabelConfig objects for each point
 * @property {PlotSetting[]} [series] - Layers drawn in order on shared axes
 * @property {string} [pointsColor] - Uniform line, marker and label color
 * @property {boolean} [showPoints] - False hides markers
 * @property {boolean} [showLines] - False hides connecting lines
 * @property {number} [lineWidth] - Line width in pixels
 * @property {boolean} [dashed] - Dashed lines
 * @property {string} [lineDash] - SVG dash pattern
 * @property {number} [opacity] - Line opacity
 * @property {number} [pointRadius] - Marker radius in pixels
 * @property {string[]} [pointColors] - List of colors for each point
 * @property {string[]} [segmentColors] - Optional list of colors for each connecting segment
 * @property {boolean} [showPoint] - Set to false to disable rendering the default interactive/draggable point
 * @property {boolean} [draggablePoint] - Set to false to disable rendering the default interactive/draggable point
 * @property {string} [customScript] - Path to an external JS file providing a custom plot renderer
 * @property {string | Function} [customRender] - Name or function of the custom plot renderer
 * @property {'standard' | 'override' | 'points' | 'overlay' | 'before'} [mode] - Execution mode for custom plot renderer
 * @property {Object} [customData] - Arbitrary configuration parameters passed to custom render context
 */

/**
 * @typedef {Object} PlotsConfig
 * @property {number} [aspectRatio] - Width-to-height ratio of each individual plot (defaults to 1.5)
 * @property {number} [dataPoints] - Exact number of sampled points used for active curves (defaults to 101)
 * @property {number} [plotColumns] - Number of plot columns per row (e.g. 2) * @property {string[]} [customScripts] - List of external custom plot scripts to load
 * @property {Array<string | string[]>} [customScriptFunctions] - List of expected function names exported by custom scripts (validated on load)
 * @property {PlotSetting[]} settings - List of active interactive charts to plot side-by-side
 * @property {string | string[]} text - Instructive annotation text shown below the chart container; arrays render as separate paragraphs
 */

/**
 * @typedef {Object} PageData
 * @property {string} title - The title of the interactive simulation page
 * @property {LayoutConfig} [layout] - Layout grid and breakpoint details
 * @property {EquationElement[]} equationElements - HTML-renderable equation cards, symbols list, notes, and header descriptions
 * @property {EquationElement[]} [derivationElements] - Additional steps or notes rendered under the derivation section
 * @property {SchematicConfig} [schematic] - Page-level configuration for the system schematic diagram
 * @property {InputOutputConfig} inputOutput - Configuration for user inputs, fixed inputs, and outputs
 * @property {PlotsConfig} [plots] - Chart settings, reference curves, and plots annotations
 */
