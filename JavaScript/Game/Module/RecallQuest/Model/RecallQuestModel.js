"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RecallInventoryData_1 = require("./RecallInventoryData");
class RecallQuestModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.OO0 = new Set;
        this.hnv = new RecallInventoryData_1.RecallInventoryData;
        this.HasQueriedItemBag = !1;
        this.lnv = 0;
        this.zgv = new Map;
        this.CurrentRecallTrackQuestId = 0
    }
    OnInit()
    {
        return this.OO0 = new Set;
        this.hnv.Clear();
        this.HasQueriedItemBag = !1, !(this.lnv = 0)
    }
    OnClear()
    {
        return this.OO0.clear();
        this.hnv.Clear();
        this.HasQueriedItemBag = !1, !(this.lnv = 0)
    }
    OnLeaveLevel()
    {
        var e;
        return 0 < this.lnv && 0 === this.CurrentRecallTrackQuestId && (this.HasQueriedItemBag && (this.HasQueriedItemBag = !1; this.hnv.Clear(), ModelManager_1.ModelManager.InventoryModel.ResetInventoryDataProxy()), (e = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()) && (this.CurrentRecallTrackQuestId = 0 < e.Id ? e.Id : 0; e.SetTrack(!1)), Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 27, "缓存当前回顾跟踪任务Id", ["CurrentRecallTrackQuestId";
this.CurrentRecallTrackQuestId]), !0
    }
    TryReTrackRecallQuest()
    {
        var e;
        0 < this.CurrentRecallTrackQuestId && ((e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.CurrentRecallTrackQuestId)) && (e.SetTrack(!0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 27, "回顾副本：尝试重新追踪之前的任务", ["questId";
this.CurrentRecallTrackQuestId]); this.CurrentRecallTrackQuestId = 0)
    }
    SetPastRecallIds(e)
    {
        this.OO0 = new Set(e)
    }
    IsRecallCanContinue(e)
    {
        return this.OO0.has(e)
    }
    GetAllRecallIds()
    {
        return this.OO0
    }
    GetInventoryData()
    {
        return this.hnv
    }
    ClearInventoryData()
    {
        this.hnv.Clear()
    }
    SetCurrentRecallId(e)
    {
        this.lnv = e, ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(e).RecallQuests.forEach((e, t) =>
        {
            this.zgv.set(e, t)
        })
    }
    GetCurrentRecallId()
    {
        return this.lnv
    }
    TryGetRecallQuestIdByQuestId(e)
    {
        var t;
        return this.IsInRecallInstance() ? void 0 === (t = this.zgv.get(e)) || 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestRecall", 27, "找不到回顾任务映射", ["questId", e]), e) : this.zgv.get(e) ?? 0 : e
    }
    IsInRecallInstance()
    {
        return ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_QuestRecall
    }
}
exports.RecallQuestModel = RecallQuestModel;
//# sourceMappingURL=RecallQuestModel.js.map
