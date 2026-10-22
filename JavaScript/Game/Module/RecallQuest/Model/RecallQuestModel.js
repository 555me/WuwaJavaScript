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
LoginDefine_1 = require("../../Login/Data/LoginDefine");
RecallQuestDefine_1 = require("../RecallQuestDefine");
RecallInventoryData_1 = require("./RecallInventoryData");
class RecallQuestModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.hUy = new Map;
        this.OqM = new Map;
        this.clv = new RecallInventoryData_1.RecallInventoryData;
        this.HasQueriedItemBag = !1;
        this.dlv = 0;
        this.vLv = new Map;
        this.oqM = new Set;
        this.CurrentRecallTrackQuestId = 0;
        this.CacheRecallExploreSkillRouletteData = void 0
    }
    OnInit()
    {
        return this.hUy.clear();
        this.OqM.clear();
        this.clv.Clear();
        this.HasQueriedItemBag = !1;
        this.dlv = 0;
        this.oqM.clear(), !0
    }
    OnClear()
    {
        return this.hUy.clear();
        this.OqM.clear();
        this.clv.Clear();
        this.HasQueriedItemBag = !1;
        this.dlv = 0;
        this.oqM.clear(), !0
    }
    OnLeaveLevel()
    {
        var e;
        return 0 < this.dlv && 0 === this.CurrentRecallTrackQuestId && (this.HasQueriedItemBag && (this.HasQueriedItemBag = !1; this.clv.Clear(), ModelManager_1.ModelManager.InventoryModel.ResetInventoryDataProxy()); 15 === (e = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest())?.Type && (this.CurrentRecallTrackQuestId = 0 < e.Id ? e.Id : 0), e?.SetTrack(!1), Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 28, "缓存当前回顾跟踪任务Id", ["CurrentRecallTrackQuestId";
this.CurrentRecallTrackQuestId]), !0
    }
    TryReTrackRecallQuest()
    {
        var e;
        0 < this.CurrentRecallTrackQuestId && ((e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.CurrentRecallTrackQuestId)) && (e.SetTrack(!0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 28, "回顾副本：尝试重新追踪之前的任务", ["questId";
this.CurrentRecallTrackQuestId]); this.CurrentRecallTrackQuestId = 0)
    }
    SetPastRecallIds(e)
    {
        this.hUy.clear();
        for (const a of e)
        {
            var t = a.ghp;
            r = a.Y4n;
            this.hUy.set(t, new RecallQuestDefine_1.RecallData(t, r))
        }
    }
    IsRecallCanContinue(e)
    {
        e = this.hUy.get(e);
        return !(!e || 1 !== e.Status)
    }
    IsRecallHasData(e)
    {
        e = this.hUy.get(e);
        return !(!e || 2 !== e.Status && 1 !== e.Status)
    }
    GetRecallStatus(e)
    {
        return this.hUy.get(e)?.Status ?? 0
    }
    GetInventoryData()
    {
        return this.clv
    }
    ClearInventoryData()
    {
        this.clv.Clear()
    }
    SetCurrentRecallId(e)
    {
        this.dlv = e, ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(e).RecallQuests.forEach((e, t) =>
        {
            this.vLv.set(e, t)
        })
    }
    GetCurrentRecallId()
    {
        return this.dlv
    }
    SetInstanceIdsWithSaveData(e, t)
    {
        this.OqM.set(e, new Set(t))
    }
    GetIfInstanceHasSaveData(e)
    {
        return this.OqM.get(this.dlv)?.has(e) ?? !1
    }
    RecordCurrentRecallQuestId(e)
    {
        this.oqM.add(e)
    }
    RecordCurrentRecallQuestIds(e)
    {
        for (const t of e) this.oqM.add(t)
    }
    TakeCurrentRecallQuestIds()
    {
        var e = Array.from(this.oqM);
        return this.oqM.clear(), e
    }
    TryGetRecallQuestIdByQuestId(e)
    {
        var t;
        return this.IsInRecallInstance() ? void 0 === (t = this.vLv.get(e)) || 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestRecall", 28, "找不到回顾任务映射", ["questId", e]), e) : this.vLv.get(e) ?? 0 : e
    }
    GetCurrentRecallFunctionIds()
    {
        return 0 === this.dlv ? [] : this.GetRecallFunctionIds(this.dlv)
    }
    GetCurrentRecallDungeonIdSet()
    {
        var e;
        return 0 === this.dlv ? new Set : (e = ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(this.dlv), new Set(e?.DungeonIds ?? []))
    }
    GetRecallFunctionIds(e)
    {
        var t = [];
        for (const r of ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(e).FunctionIds)
        {
            let e = !0;
            for (const a of ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallFunctionConfig(r).NeedFinishQuestIds)
                if (!ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(a))
                {
                    e = !1;
                    break
                } e && t.push(r)
        }
        return t.sort((e, t) =>
        {
            e = ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallFunctionConfig(e);
            t = ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallFunctionConfig(t);
            return e.Sort - t.Sort
        })
    }
    IsInRecallInstance()
    {
        return ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_QuestRecall
    }
    GetMapId(e)
    {
        return void 0 !== e ? ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(this.dlv)?.DungeonIdMap?.get(e) ?? e : ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceMapConfigId(ModelManager_1.ModelManager.CreatureModel.GetInstanceId()) || ModelManager_1.ModelManager.CreatureModel.GetInstanceId()
    }
    CanMissionShowFirstRow()
    {
        var e;
        return !!this.IsInRecallInstance() && 14 !== (e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType) && 2 !== e
    }
    CheckIfRecallEntity(e)
    {
        var t;
        return !!e && (t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallEntityIds(this.GetCurrentRecallId(), t).includes(e))
    }
    GetLoadingId()
    {
        return 0 === this.dlv ? 0 : ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(this.dlv).LoadingId
    }
    GetBgTexturePath()
    {
        var e = this.GetCurrentRecallQuestConfig();
        if (!e) return "";
        let t = 0;
        return 1 < e.FunctionViewTexture.length && ModelManager_1.ModelManager.WorldLevelModel.Sex === LoginDefine_1.ELoginSex.Girl && (t = 1), e.FunctionViewTexture[t]
    }
    GetCurrentRecallQuestConfig()
    {
        if (0 !== this.dlv) return ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallQuestConfig(this.dlv)
    }
}
exports.RecallQuestModel = RecallQuestModel;
//# sourceMappingURL=RecallQuestModel.js.map
