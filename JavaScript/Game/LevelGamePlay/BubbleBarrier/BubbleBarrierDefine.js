"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DEBUG_AIM_RAY_LENGTH = exports.DEFAULT_CENTER_DISTANCE = exports.DEFAULT_BLACK_RATIO = exports.DEFAULT_SHELL_HOPS = exports.DEFAULT_BUBBLE_RADIUS = exports.CORE_CHARGE_SCALE_STEP = exports.DEFAULT_CORE_CHARGE_MAX = exports.DEFAULT_ELIMINATE_CASCADE_DELAY = exports.DEFAULT_ROTATE_DURATION_MS = exports.DEFAULT_ROTATE_DURATION_SEC = exports.DEFAULT_ROTATE_ANGLE = exports.MAX_PENDING_FX = exports.neighborDirs = exports.neighborOffsets = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine");
exports.neighborOffsets = new Int8Array([1, 1, 0, 1, -1, 0, -1, 1, 0, -1, -1, 0, 1, 0, 1, 1, 0, -1, -1, 0, 1, -1, 0, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, -1, -1]);
exports.neighborDirs = (() =>
{
    var o = 1 / Math.sqrt(2);
    r = new Float32Array(CommonDefine_1.THIRTY_SIX);
    for (let e = 0; e < CommonDefine_1.THIRTY_SIX; e++) r[e] = exports.neighborOffsets[e] * o;
    return r
})();
exports.MAX_PENDING_FX = 256;
exports.DEFAULT_ROTATE_ANGLE = 30;
exports.DEFAULT_ROTATE_DURATION_SEC = .6;
exports.DEFAULT_ROTATE_DURATION_MS = 600;
exports.DEFAULT_ELIMINATE_CASCADE_DELAY = .04;
exports.DEFAULT_CORE_CHARGE_MAX = 3;
exports.CORE_CHARGE_SCALE_STEP = .25;
exports.DEFAULT_BUBBLE_RADIUS = 30;
exports.DEFAULT_SHELL_HOPS = 2;
exports.DEFAULT_BLACK_RATIO = .12;
exports.DEFAULT_CENTER_DISTANCE = 1800;
exports.DEBUG_AIM_RAY_LENGTH = 5e3;
//# sourceMappingURL=BubbleBarrierDefine.js.map
