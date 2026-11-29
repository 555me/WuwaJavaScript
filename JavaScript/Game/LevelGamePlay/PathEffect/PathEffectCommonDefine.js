"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GM_DEFAULT_RECORD_MIN_DIST = exports.GM_DEFAULT_RESUME_RADIUS = exports.GM_DEFAULT_ROLLBACK_DISTANCE = exports.GM_DEFAULT_MAX_PATH_LENGTH = exports.JELLYFISH_ARRIVE_CHECK_INTERVAL = exports.TASK_LOAD_ASSET = exports.TASK_LOAD_TYPE = exports.MIN_ARRIVE_RADIUS_SQ = exports.debugColorHead = exports.debugColorResumeAnchor = exports.debugColorChaseHead = exports.debugColorPending = exports.debugColorChasing = exports.debugColorSuspended = exports.debugColorFollowing = exports.DEBUG_DRAW_TEXT_Z_OFFSET = exports.DEBUG_DRAW_CIRCLE_SEGMENTS = exports.DEBUG_DRAW_POINT_SIZE = exports.DEBUG_DRAW_LINE_THICKNESS = exports.DEBUG_DRAW_DURATION = exports.PATH_EFFECT_DEBUG_KEY = exports.RETURN_DURATION = exports.MIN_CHASE_DURATION = exports.DEFAULT_CHASE_DURATION = exports.MIN_RECORD_DIST = exports.PATH_POINT_NUM_PADDING = void 0;
const UE = require("ue");
exports.PATH_POINT_NUM_PADDING = 2;
exports.MIN_RECORD_DIST = 10;
exports.DEFAULT_CHASE_DURATION = 1500;
exports.MIN_CHASE_DURATION = 100;
exports.RETURN_DURATION = 500;
exports.PATH_EFFECT_DEBUG_KEY = "PathEffect";
exports.DEBUG_DRAW_DURATION = 0;
exports.DEBUG_DRAW_LINE_THICKNESS = 3;
exports.DEBUG_DRAW_POINT_SIZE = 10;
exports.DEBUG_DRAW_CIRCLE_SEGMENTS = 32;
exports.DEBUG_DRAW_TEXT_Z_OFFSET = 50;
exports.debugColorFollowing = new UE.LinearColor(0, 1, 0, 1);
exports.debugColorSuspended = new UE.LinearColor(1, .5, 0, 1);
exports.debugColorChasing = new UE.LinearColor(1, 1, 0, 1);
exports.debugColorPending = new UE.LinearColor(.6, .6, .6, 1);
exports.debugColorChaseHead = new UE.LinearColor(1, 0, 1, 1);
exports.debugColorResumeAnchor = new UE.LinearColor(0, 1, 1, 1);
exports.debugColorHead = new UE.LinearColor(1, 0, 0, 1);
exports.MIN_ARRIVE_RADIUS_SQ = 100;
exports.TASK_LOAD_TYPE = "LoadLevelConfigDaType";
exports.TASK_LOAD_ASSET = "LoadLevelConfigDaAsset";
exports.JELLYFISH_ARRIVE_CHECK_INTERVAL = 100;
exports.GM_DEFAULT_MAX_PATH_LENGTH = 3e3;
exports.GM_DEFAULT_ROLLBACK_DISTANCE = 500;
exports.GM_DEFAULT_RESUME_RADIUS = 200;
exports.GM_DEFAULT_RECORD_MIN_DIST = 50;
//# sourceMappingURL=PathEffectCommonDefine.js.map
