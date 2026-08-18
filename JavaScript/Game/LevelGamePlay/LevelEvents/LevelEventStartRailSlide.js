"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventStartRailSlide = void 0;
const Log_1 = require("../../../Core/Common/Log");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventStartRailSlide extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, l)
    {
        var r, o, t, a;
        e ? (r = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()) && (e.SlideRailFollowConfig?.FollowDaPath ? (o = e.SlideRailFollowConfig.EntityId; t = e.SlidePerformDaPath; a = e.SlideRailFollowConfig.FollowDaPath, ControllerHolder_1.ControllerHolder.CharacterRailSlideController.AddRailFollower(o, e.RailEntityId, a, t)) : r.GetComponent(40)?.StartRailSlide(e.RailEntityId, e.SlidePerformDaPath)) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStartRailSlide 参数配置错误")
    }
}
exports.LevelEventStartRailSlide = LevelEventStartRailSlide;
//# sourceMappingURL=LevelEventStartRailSlide.js.map
