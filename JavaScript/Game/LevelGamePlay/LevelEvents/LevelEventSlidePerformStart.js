"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSlidePerformStart = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Global_1 = require("../../Global"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSlidePerformStart extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r) {
        var l;
        e ? (l = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()) && l.GetComponent(40)
            ?.StartRailSlide(e.SlideEntityId, e.SlidePerformConfig.SlopeSlidePerformDaPath) : Log_1.Log
            .CheckError() && Log_1.Log.Error("Event", 42, "LevelEventSlidePerformStart 参数配置错误")
    }
}
exports.LevelEventSlidePerformStart = LevelEventSlidePerformStart;
//# sourceMappingURL=LevelEventSlidePerformStart.js.map
