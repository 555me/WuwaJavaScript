"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.replayBlockedInputActions = exports.recordedInputActions = exports.RECORDER_INPUT_PRIORITY = exports.MS_PER_FRAME = exports.REPLAY_DRAIN_TIMEOUT_MS = exports.REPLAY_COUNTDOWN_SECONDS = exports.MILLISECONDS_PER_SECOND = exports.SHOW_TIMELINE_FPS = void 0;
const InputEnums_1 = require("../../Input/InputEnums");
exports.SHOW_TIMELINE_FPS = 60;
exports.MILLISECONDS_PER_SECOND = 1e3;
exports.REPLAY_COUNTDOWN_SECONDS = 3;
exports.REPLAY_DRAIN_TIMEOUT_MS = 3e3;
exports.MS_PER_FRAME = exports.MILLISECONDS_PER_SECOND / exports.SHOW_TIMELINE_FPS;
exports.RECORDER_INPUT_PRIORITY = 1e5;
exports.recordedInputActions = [InputEnums_1.EInputAction.攻击, InputEnums_1.EInputAction.闪避, InputEnums_1.EInputAction.技能1, InputEnums_1.EInputAction.幻象1, InputEnums_1.EInputAction.大招, InputEnums_1.EInputAction.幻象2, InputEnums_1.EInputAction.切换角色1, InputEnums_1.EInputAction.切换角色2, InputEnums_1.EInputAction.切换角色3, InputEnums_1.EInputAction.下降];
exports.replayBlockedInputActions = [InputEnums_1.EInputAction.跳跃, InputEnums_1.EInputAction.攀爬, InputEnums_1.EInputAction.走跑切换, InputEnums_1.EInputAction.攻击, InputEnums_1.EInputAction.闪避, InputEnums_1.EInputAction.技能1, InputEnums_1.EInputAction.幻象1, InputEnums_1.EInputAction.大招, InputEnums_1.EInputAction.幻象2, InputEnums_1.EInputAction.切换角色1, InputEnums_1.EInputAction.切换角色2, InputEnums_1.EInputAction.切换角色3, InputEnums_1.EInputAction.锁定目标, InputEnums_1.EInputAction.瞄准, InputEnums_1.EInputAction.通用交互, InputEnums_1.EInputAction.下降];
//# sourceMappingURL=ComboTimelineDefine.js.map
