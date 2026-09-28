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
        var t, a, r;
        o = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
        i = o?.GetComponent(0)?.GetPbDataId() ?? 0;
        e ? (e = e).SlideRailFollowConfig?.FollowDaPath ? (r = e.SlideRailFollowConfig.EntityId; t = e.SlidePerformDaPath; a = e.SlideRailFollowConfig.FollowDaPath, ControllerHolder_1.ControllerHolder.CharacterRailSlideController.AddRailFollower(r, e.RailEntityId, a, t)) : o ? (r = o.GetComponent(40)) ? r.StartRailSlide(e.RailEntityId, e.SlidePerformDaPath, void 0, e.RTPCParams?.RTPCName) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStartRailSlide 执行失败，玩家缺少滑轨组件", ["PbDataId", i], ["RailEntityId", e.RailEntityId], ["DaPath", e.SlidePerformDaPath]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStartRailSlide 执行失败，玩家实体不存在", ["PbDataId", i], ["RailEntityId", e.RailEntityId], ["DaPath", e.SlidePerformDaPath]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStartRailSlide 参数配置错误", ["PbDataId", i])
    }
}
exports.LevelEventStartRailSlide = LevelEventStartRailSlide;
//# sourceMappingURL=LevelEventStartRailSlide.js.map
