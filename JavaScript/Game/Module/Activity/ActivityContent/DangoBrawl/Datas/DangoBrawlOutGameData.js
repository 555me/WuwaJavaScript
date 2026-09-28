"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutGameData = void 0;
const MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlLevelData_1 = require("./DangoBrawlLevelData");
DangoBrawlSaveData_1 = require("./DangoBrawlSaveData");
DangoBrawlTaskData_1 = require("./DangoBrawlTaskData");
class DangoBrawlOutGameData
{
    constructor()
    {
        this.LOe = 0;
        this.rha = [];
        this.a3v = [];
        this.uPd = new Map;
        this.h3v = !1;
        this.ar = void 0;
        this.BPS = [];
        this.q6c = new Map;
        this.rwg = 0;
        this.fOp = new Set;
        this.xPS = 0
    }
    PhraseEx(e, t)
    {
        this.LOe = e;
        this.UpdateTaskDataList(t.nAu);
        this.UpdateRoleDataList(t.vgp);
        this.UpdateItemDataList(t.Auv);
        this.UpdateLevelDataList(t.M3c);
        this.UpdateLimitCoinCost(t.drS);
        this.UpdateSaveData(t.Uuv);
        this.COp(t.pfg)
    }
    GetRecommendQuestId()
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.LOe)?.RecommendQuestId ?? 0
    }
    GetRecommendQuestNodeId()
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.LOe)?.RecommendQuestNodeId ?? 0
    }
    GetRecommendQuestTipsTextId()
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.LOe)?.RecommendQuestLabel ?? ""
    }
    IsRecommendQuestFinished()
    {
        var e = this.GetRecommendQuestId();
        return !(0 !== e && !ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e)) || void 0 !== (e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e)?.GetNode(this.GetRecommendQuestNodeId())) && e.IsSuccess
    }
    UpdateTaskDataList(e)
    {
        for (const t of e) this.UpdateTaskData(t)
    }
    UpdateTaskData(e)
    {
        let t = this.q6c.get(e.s5n);
        void 0 === t && (t = new DangoBrawlTaskData_1.DangoBrawlTaskData(e.s5n); this.q6c.set(e.s5n, t)), t.UpdateData(e)
    }
    GetTaskData(e)
    {
        return this.q6c.get(e)
    }
    GetTaskDataList(t = void 0)
    {
        var e = [...this.q6c.values()].filter(e => void 0 === t || e.TabId === t);
        return e.sort((e, t) => e.Status !== t.Status ? e.Status - t.Status : e.Id - t.Id), e
    }
    GetTaskTotalNum(e = void 0)
    {
        return void 0 !== e ? this.GetTaskDataList(e).length : this.q6c.size
    }
    GetTaskProgress(e = void 0)
    {
        return [this.GetTaskDataList(e).filter(e => 2 === e.Status).length;
this.GetTaskTotalNum(e)]
    }
    IsTaskHasRedDot(e = void 0)
    {
        for (const t of this.q6c.values())
            if ((void 0 === e || t.TabId === e) && 0 === t.Status) return !0;
        return !1
    }
    SetTaskRewardReceived(e)
    {
        for (const r of e)
        {
            var t = this.q6c.get(r);
            void 0 !== t && t.UpdateState(2)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe)
    }
    GetCurrentMilestone()
    {
        var e;
        return 0 === this.rwg && (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.LOe); this.rwg = e?.ScoreItemId ?? 0), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.rwg)
    }
    COp(e)
    {
        if (this.fOp.clear(), void 0 !== e)
            for (const t of e) this.fOp.add(t)
    }
    SetScoreRewardReceived(e)
    {
        for (const t of e) this.fOp.add(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe)
    }
    IsScoreRewardCanReceived(e)
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetScoreRewardConfigById(e);
        return void 0 !== t && this.GetCurrentMilestone() >= t.Score && !this.IsScoreRewardReceived(e)
    }
    IsScoreRewardReceived(e)
    {
        return this.fOp.has(e)
    }
    GetLastNotTakenScoreRewardIndex()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetAllDangoBrawlScoreAwardConfig();
        for (let e = t.length - 1; 0 <= e; e--)
            if (this.IsScoreRewardCanReceived(t[e].Id)) return e + 1;
        return 0
    }
    GetCanClaimedScoreRewardList()
    {
        var e = [];
        for (const t of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetAllDangoBrawlScoreAwardConfig()) this.IsScoreRewardCanReceived(t.Id) && e.push(t.Id);
        return e
    }
    IsScoreRewardHasRedDot()
    {
        for (const e of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetAllDangoBrawlScoreAwardConfig())
            if (this.IsScoreRewardCanReceived(e.Id)) return !0;
        return !1
    }
    IsAllLimitRewardClaimed()
    {
        if (0 === this.q6c.size) return !1;
        for (const e of this.q6c.values())
            if (2 !== e.Status) return !1;
        for (const t of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetAllDangoBrawlScoreAwardConfig())
            if (!this.IsScoreRewardReceived(t.Id)) return !1;
        return !0
    }
    UpdateRoleDataList(e; t = !1)
    {
        var r = [];
        for (const a of e) this.rha.includes(a) || (t && this.BPS.push(a); this.rha.push(a), r.push(a));
        return r
    }
    GetOppositePlayerRoleId(e)
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e);
        if (void 0 !== t)
        {
            var r = t.Gender;
            if (1 === r || 0 === r)
            {
                var a = 1 === r ? 0 : 1;
                for (const i of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigList(this.LOe))
                    if (i.Id !== e && i.OccupationId === t.OccupationId && i.Gender === a) return i.Id
            }
        }
        return 0
    }
    DequeueUnlockNotifyRole()
    {
        var e;
        if (0 !== this.BPS.length) return e = this.BPS[0];
        this.BPS.splice(0, 1), e
    }
    IsRoleUnlocked(e)
    {
        return this.rha.includes(e)
    }
    GetUnlockedRoleIds()
    {
        return this.rha
    }
    UpdateItemDataList(e; t = 0)
    {
        var r = [];
        for (const a of e) this.a3v.includes(a) || (this.a3v.push(a), r.push(a));
        return r
    }
    IsItemUnlocked(e)
    {
        return this.a3v.includes(e)
    }
    GetUnlockedItemIds()
    {
        return this.a3v
    }
    UpdateLevelDataList(e)
    {
        var t = [];
        for (const a of e)
        {
            let e = this.uPd.get(a.e8n);
            var r = void 0 === e || e.IsLocked;
            void 0 === e && (e = new DangoBrawlLevelData_1.DangoBrawlLevelData(a.e8n); this.uPd.set(a.e8n, e)), e.UpdateData(a), r && !e.IsLocked && t.push(a.e8n)
        }
        return t
    }
    GetLevelDataList(t)
    {
        return [...this.uPd.values()].filter(e => e.IsNormalMode === t)
    }
    GetAllLevelDataList()
    {
        return [...this.uPd.values()]
    }
    GetLevelData(e)
    {
        return this.uPd.get(e)
    }
    GetLevelModeInfo(t)
    {
        var e = this.GetLevelData(t)?.IsNormalMode ?? !0;
        r = e ? DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeNormal : DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeAdventure;
        r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r) ?? "";
        e = this.GetLevelDataList(e).findIndex(e => e.Id === t);
        return [r, 0 <= e ? e + 1 : 0]
    }
    GetLevelProgress(e)
    {
        e = this.GetLevelDataList(e);
        return [e.filter(e => e.IsPassed).length, e.length]
    }
    IsAllNormalLevelPassed()
    {
        return this.GetLevelDataList(!0).every(e => e.IsPassed)
    }
    UpdateSaveData(e)
    {
        this.ar = void 0 === e ? void 0 : new DangoBrawlSaveData_1.DangoBrawlSaveData(e.e8n, e.Zg1, e.Q6n)
    }
    ClearSaveData()
    {
        this.ar = void 0
    }
    SetIsEnterSave(e)
    {
        this.h3v = e
    }
    GetIsEnterSave()
    {
        return this.h3v
    }
    GetSaveData()
    {
        return this.ar
    }
    HasSaveData()
    {
        return void 0 !== this.ar && 0 < this.ar.LevelId
    }
    GetLimitCoinCost()
    {
        return this.xPS
    }
    UpdateLimitCoinCost(e)
    {
        this.xPS = e
    }
    IsAllShopGoodsSoldOut()
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.LOe);
        if (void 0 === e) return !1;
        e = e.ShopId;
        if (e <= 0) return !1;
        let t = !1;
        for (const a of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(e))
        {
            var r = a.GetGoodsData();
            if (!(void 0 === r || r.BuyLimit <= 0) && (t = !0, !a.IsSoldOut())) return !1
        }
        return t
    }
}
exports.DangoBrawlOutGameData = DangoBrawlOutGameData;
//# sourceMappingURL=DangoBrawlOutGameData.js.map
