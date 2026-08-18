"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionQuestStepState = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionQuestStepState extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        if (0 === e.LimitParams.size) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 16, "配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]), !1;
        var a = Number(e.LimitParams.get("任务Id"));
        o = Number(e.LimitParams.get("步骤Id"));
        n = Number(e.LimitParams.get("状态"));
        if (isNaN(a) || isNaN(n) || isNaN(o)) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 16, "配置错误！条件的参数不合法", ["inConditionInfo.Id", e.Id]), !1;
        var t = ModelManager_1.ModelManager.RecallQuestModel.TryGetRecallQuestIdByQuestId(a);
        switch (n)
        {
            case 0:
                var s = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t);
                return 3 === s ? !1 : s <= 2 || ((s = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t)) ? !(s = s.GetNode(o)) || s.Status < Protocol_1.Aki.Protocol.BNs._5n : (Log_1.Log.CheckError() && Log_1.Log.Error("Quest", 19, "任务步骤条件检测：找不到进行中的任务"), !1));
            case 1:
                return !1;
            case 2:
                var s = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t);
                return s?.IsProgressing ? !!(s = s.GetNode(o)) && s.IsProcessing : !1;
            case 3:
                return !1;
            case 4:
                return ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t);
            default:
                return !1
        }
    }
    CheckNew(e, r)
    {
        var a = e;
        if (!a) return !1;
        var o = ModelManager_1.ModelManager.RecallQuestModel.TryGetRecallQuestIdByQuestId(a.QuestId);
        let n = !1;
        switch (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(o))
        {
            case 0:
            case 1:
                n = !1;
                break;
            case 3:
                n = !0;
                break;
            case 2:
                var t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(o)?.GetNode(a.ChildQuestId);
                n = t?.IsSuccess ?? !1
        }
        return "Eq" === (a.Compare ?? "Eq") ? n : !n
    }
}
exports.LevelConditionQuestStepState = LevelConditionQuestStepState;
//# sourceMappingURL=LevelConditionQuestStepState.js.map
