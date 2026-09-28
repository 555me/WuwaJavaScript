"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventStopRailSlide = void 0;
const Log_1 = require("../../../Core/Common/Log");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventStopRailSlide extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, l)
    {
        var o = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
        a = o?.GetComponent(0)?.GetPbDataId() ?? 0;
        if (e)
        {
            var r = e.EndTarget;
            switch (r.Type)
            {
                case "Player":
                    if (!o) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 执行失败，玩家实体不存在", ["PbDataId", a]));
                    var t = o.GetComponent(40);
                    if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 执行失败，玩家缺少滑轨组件", ["PbDataId", a]));
                    t.ForceExitSplineRailSlide("LevelEventStopRailSlide");
                    break;
                case "AiFollower":
                    var t = r.AiEntityId;
                    i = (ControllerHolder_1.ControllerHolder.CharacterRailSlideController.RemoveActiveFollower(t), ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t));
                    i = i?.Entity;
                    if (!i?.Valid) return;
                    i = i.GetComponent(40);
                    if (!i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 执行失败，AiFollower缺少滑轨组件", ["PbDataId", t]));
                    i.ForceExitSplineRailSlide("LevelEventStopRailSlide");
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 未知的EndTarget类型", ["PbDataId", 0])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 参数配置错误", ["PbDataId", a])
    }
}
exports.LevelEventStopRailSlide = LevelEventStopRailSlide;
//# sourceMappingURL=LevelEventStopRailSlide.js.map
