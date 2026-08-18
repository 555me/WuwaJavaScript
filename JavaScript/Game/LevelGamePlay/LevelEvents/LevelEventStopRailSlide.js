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
        if (e)
        {
            var r = e.EndTarget;
            switch (r.Type)
            {
                case "Player":
                    var o = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
                    if (!o) return;
                    o.GetComponent(40)?.SetExitSplineRailSlide("LevelEventStopRailSlide");
                    break;
                case "AiFollower":
                    var o = r.AiEntityId;
                    a = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(o))?.Entity;
                    if (!a) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide AiFollower实体不存在", ["AiEntityId", o]));
                    a.GetComponent(40)?.SetExitSplineRailSlide("LevelEventStopRailSlide"), ControllerHolder_1.ControllerHolder.CharacterRailSlideController.RemoveActiveFollower(o);
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 未知的EndTarget类型")
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 43, "LevelEventStopRailSlide 参数配置错误")
    }
}
exports.LevelEventStopRailSlide = LevelEventStopRailSlide;
//# sourceMappingURL=LevelEventStopRailSlide.js.map
