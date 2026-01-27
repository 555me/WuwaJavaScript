"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchActivityData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../Activity/ActivityCommonDefine"),
    ActivityData_1 = require("../../Activity/ActivityData"),
    FloroRanchCardData_1 = require("./FloroRanchCardData"),
    FloroRanchDungeonData_1 = require("./FloroRanchDungeonData"),
    FloroRanchMilestoneData_1 = require("./FloroRanchMilestoneData"),
    FloroRanchRaceData_1 = require("./FloroRanchRaceData"),
    FloroRanchSkillData_1 = require("./FloroRanchSkillData"),
    FloroRanchSubDungeonData_1 = require("./FloroRanchSubDungeonData"),
    FloroRanchTaskData_1 = require("./FloroRanchTaskData"),
    FloroRanchTechnologyData_1 = require("./FloroRanchTechnologyData"),
    FloroRanchToyData_1 = require("./FloroRanchToyData");
class FloroRanchActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.rnu = new Map, this.xAu = new Map, this.onu = new Map, this.Wlo = void 0, this.TEu = new Map, this.bEu = void 0, this.u4u = void 0, this.nnu = new Map, this.REu = void 0, this.snu = new Map, this.anu = new Map, this.UAu = void 0, this.ynu = void 0, this.hnu = new Map, this.T3u = [], this.WUu = [], this.wEu = new Map, this.LEu = new Map, this.AEu = new Map, this.lVl = (t, o) => t.Status !== o.Status ? t.Status - o.Status : t.Id - o.Id, this.PEu = new Map, this.DAu = void 0, this.GetMilestoneItemCount = () => {
            return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.BAu.MilestoneItemId)
        }, this.BAu = void 0, this.vjc = 0, this.yjc = 0, this.Sjc = !1, this.g2u = 0, this.w$u = 0
    }
    OnInit(t) {
        var o, t = t.lru;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchActivityData初始化 无效activityInfo") : t.jRs && (this.kAu(), this.lnu(), this._nu(), this.xEu(), this.unu(), this.cnu(), this.dnu(), this.UEu(), this.DEu(), o = t.jRs, this.vjc = MathUtils_1.MathUtils.LongToNumber(o.QZu), this.yjc = MathUtils_1.MathUtils.LongToNumber(o.KZu), this.Sjc = o.WZu, this.BEu(o.uru), this.kEu(o.dru), this.OAu(o.Fld), this.OEu(o.q9u), this.qEu(o.cru), this.GEu(o.Wsu), this.FEu(o.nAu), this.NEu(o.mEu), this.UpdateFloroRanchMilestoneDataList(o.Cru), this.GAu(o.oAu), this.UpdateFloroRanchSubDungeonRedDot(o.$Zu), this.g2u = t._ru, this.w$u = t.Gru)
    }
    GetExDataRedPointShowState() {
        return this.CheckRedDot()
    }
    CheckRedDot() {
        return !!this.IsUnLock() && (!(0 !== this.TimeType || !this.IsLimitTaskHasRedDot()) || this.IsPermanentTaskHasRedDot() || this.IsDungeonHasRedDot())
    }
    lnu() {
        for (const a of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchCardConfigList()) {
            var t, o = new FloroRanchCardData_1.FloroRanchCardData(a);
            this.rnu.set(a.Id, o), o.IsShowInHandBook && (t = a.Race, this.xAu.has(t) || this.xAu.set(t, []), this.xAu.get(t).push(o))
        }
    }
    BEu(t) {
        for (const o of t) this.UpdateFloroRanchCardData(o)
    }
    UpdateFloroRanchCardData(t) {
        var o = this.GetFloroRanchCardData(t.Z4n);
        void 0 !== o && (o.UpdateUnLockState(t.MT_), o.ConditionId = t.dEu)
    }
    GetFloroRanchCardData(t) {
        var o = this.rnu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchCardData 无效Id", ["Id", t])
    }
    GetFloroRanchCardDataListByRace(t) {
        var o = this.xAu.get(t);
        if (o) return o.sort((t, o) => t.IsUnLock !== o.IsUnLock ? t.IsUnLock ? -1 : 1 : t.GetRarity() !== o.GetRarity() ? t.GetRarity() - o.GetRarity() : t.Id - o.Id);
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchRaceId 无效", ["Id", t])
    }
    IsCardHasRedDot() {
        for (const t of this.rnu.values())
            if (!t.IsDefaultUnlock && t.IsUnLock)
                if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchCardRedDot) ?? new Set).has(t.Id)) return !0;
        return !1
    }
    _nu() {
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchSkillConfigList()) {
            var t = new FloroRanchSkillData_1.FloroRanchSkillData(o);
            this.onu.set(o.Id, t)
        }
    }
    GEu(t) {
        for (const o of t) this.UpdateFloroRanchSkillData(o)
    }
    UpdateFloroRanchSkillData(t) {
        var o = this.GetFloroRanchSkillData(t.Z4n);
        void 0 !== o && (o.UpdateUnLockState(t.MT_), o.ConditionId = t.dEu)
    }
    GetFloroRanchSkillData(t) {
        var o = this.onu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchSkillData 无效Id", ["Id", t])
    }
    GetFloroRanchSkillDataList() {
        return this.Wlo || (this.Wlo = [...this.onu.values()], this.Wlo.sort((t, o) => t.Id - o.Id)), this.Wlo
    }
    IsSkillHasRedDot() {
        for (const t of this.onu.values())
            if (t.IsUnLock)
                if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillRedDot) ?? new Set).has(t.Id)) return !0;
        return !1
    }
    SaveSkillRedDot() {
        for (const o of this.onu.values()) {
            var t;
            !o.IsUnLock || (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillRedDot) ?? new Set).has(o.Id) || (t.add(o.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillRedDot, t))
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchDataRedDot)
    }
    xEu() {
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchRaceConfigList()) {
            var t = new FloroRanchRaceData_1.FloroRanchRaceData(o);
            this.TEu.set(o.Id, t)
        }
    }
    NEu(t) {
        for (const o of t) this.UpdateFloroRanchRaceData(o)
    }
    UpdateFloroRanchRaceData(t) {
        var o = this.GetFloroRanchRaceData(t.Z4n);
        void 0 !== o && (o.UpdateUnLockState(t.MT_), o.ConditionId = t.dEu)
    }
    GetFloroRanchRaceData(t) {
        var o = this.TEu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchRaceData 无效Id", ["Id", t])
    }
    GetFloroRanchRaceDataList(t = !1) {
        if (!this.bEu || !this.u4u) {
            this.bEu = [], this.u4u = [];
            for (const o of this.TEu.values()) o.IsCommon || this.bEu.push(o), this.u4u.push(o);
            this.bEu.sort((t, o) => t.Id - o.Id), this.u4u.sort((t, o) => t.Id - o.Id)
        }
        return t ? this.u4u : this.bEu
    }
    IsOtherRaceHasRedDot(t) {
        for (const o of this.TEu.values())
            if (!t.includes(o.Id) && !o.IsCommon)
                if (o.IsUnLock)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchRaceRedDot) ?? new Set).has(o.Id)) return !0;
        return !1
    }
    unu() {
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchToyConfigList()) {
            var t = new FloroRanchToyData_1.FloroRanchToyData(o);
            this.nnu.set(o.Id, t)
        }
    }
    kEu(t) {
        for (const o of t) this.UpdateFloroRanchToyData(o)
    }
    UpdateFloroRanchToyData(t) {
        var o = this.GetFloroRanchToyData(t.Z4n);
        void 0 !== o && (o.UpdateUnLockState(t.MT_), o.ConditionId = t.dEu)
    }
    GetFloroRanchToyData(t) {
        var o = this.nnu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchToyData 无效Id", ["Id", t])
    }
    GetFloroRanchToyDataList() {
        return this.REu || (this.REu = [...this.nnu.values()]), this.REu.sort((t, o) => t.IsUnLock !== o.IsUnLock ? t.IsUnLock ? -1 : 1 : t.GetRarity() !== o.GetRarity() ? t.GetRarity() - o.GetRarity() : t.IsAdaptAllRace !== o.IsAdaptAllRace ? t.IsAdaptAllRace ? -1 : 1 : t.Id - o.Id)
    }
    IsToyHasRedDot() {
        for (const t of this.nnu.values())
            if (0 !== t.ConditionId && t.IsUnLock)
                if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchToyRedDot) ?? new Set).has(t.Id)) return !0;
        return !1
    }
    cnu() {
        for (const i of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchDungeonConfigList(this.Id)) {
            var t = new FloroRanchDungeonData_1.FloroRanchDungeonData(i);
            this.snu.set(i.Id, t);
            for (const e of i.SubInsList) {
                var o, a = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchSubDungeonConfig(e);
                void 0 !== a && ((o = new FloroRanchSubDungeonData_1.FloroRanchSubDungeonData(a)).SetInstanceId(i.Id), this.anu.set(a.Id, o), t.PushSubDungeonData(o))
            }
        }
    }
    OAu(t) {
        for (const o of t) this.UpdateFloroRanchDungeonUnLock(o)
    }
    UpdateFloroRanchDungeonUnLock(t) {
        var o = this.GetFloroRanchDungeonData(t.Z4n);
        void 0 !== o && (o.UpdateUnLockState(t.MT_), o.ConditionId = t.dEu)
    }
    OEu(t) {
        for (const o of t) this.UpdateFloroRanchSubDungeonHistoryData(o)
    }
    UpdateFloroRanchSubDungeonHistoryData(t) {
        var o = this.GetFloroRanchSubDungeonData(t.vru);
        void 0 !== o && o.UpdateHistoryData(t)
    }
    GAu(t) {
        for (const o of t) this.UpdateFloroRanchSubDungeon(o, !1)
    }
    UpdateFloroRanchSubDungeon(t, o = !0) {
        var a = this.GetFloroRanchSubDungeonData(t.Z4n);
        void 0 !== a && (a.UpdateUnLockState(t.MT_), a.ConditionId = t.dEu, a.IsFinished = t.eE_, o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    UpdateFloroRanchSubDungeonRedDot(t) {
        for (const a of t) {
            var o = this.GetFloroRanchSubDungeonData(a);
            void 0 !== o && (o.HasRedDot = !1)
        }
    }
    UpdateFloroRanchSubDungeonPass(t) {
        t = this.GetFloroRanchSubDungeonData(t);
        void 0 !== t && (t.IsFinished = !0)
    }
    GetFloroRanchDungeonData(t) {
        var o = this.snu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchDungeonData 无效Id", ["Id", t])
    }
    GetFloroRanchSubDungeonData(t) {
        var o = this.anu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchSubDungeonData 无效Id", ["Id", t])
    }
    GetFloroRanchDungeonDataList() {
        return this.UAu || (this.UAu = [...this.snu.values()], this.UAu.sort((t, o) => t.SortId - o.SortId)), this.UAu
    }
    GetFloroRanchSubDungeonDataList() {
        return this.ynu || (this.ynu = [...this.anu.values()], this.ynu.sort((t, o) => t.Id - o.Id)), this.ynu
    }
    IsDungeonHasRedDot() {
        for (const t of this.snu.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    GetLatestUnlockSubDungeon() {
        var t = this.GetFloroRanchSubDungeonDataList();
        let o = t[0];
        for (const i of t) {
            var a = this.GetFloroRanchDungeonData(i.InstanceId);
            if (!i.IsUnLock || !a.IsUnLock) return o;
            o = i
        }
        return o
    }
    dnu() {
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTechnologyConfigList(this.Id)) {
            var t = new FloroRanchTechnologyData_1.FloroRanchTechnologyData(o);
            this.hnu.set(o.Id, t), this.T3u.push(t), this.WUu[t.Column] || (this.WUu[t.Column] = []), this.WUu[t.Column].push(t)
        }
        for (const a of this.WUu) a?.sort((t, o) => t.Row - o.Row);
        this.T3u.sort((t, o) => t.Id - o.Id)
    }
    qEu(t) {
        for (const a of t) {
            var o = this.GetFloroRanchTechnologyData(a);
            void 0 !== o && o.UpdateUnLockState(!0)
        }
    }
    UpdateFloroRanchTechnologyData(t) {
        t = this.GetFloroRanchTechnologyData(t);
        void 0 !== t && t.UpdateUnLockState(!0)
    }
    GetFloroRanchTechnologyData(t) {
        var o = this.hnu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchTechnologyData 无效Id", ["Id", t])
    }
    GetTechnologyTreeList() {
        return this.WUu
    }
    GetTechnologyProgress() {
        var t = this.hnu.size;
        let o = 0;
        for (const a of this.hnu.values()) a.IsUnLock && (o += 1);
        return o + "/" + t
    }
    GetTechnologyCoinNum() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.BAu.TechPointItem)
    }
    IsPreNodeAllUnlock(t) {
        for (const o of t.PreNode)
            if (!this.GetFloroRanchTechnologyData(o)?.IsUnLock) return !1;
        return !0
    }
    HasAnyTechPointCanUnlock() {
        for (const t of this.hnu.values())
            if (!t.IsUnLock && this.IsPreNodeAllUnlock(t))
                if (this.GetTechnologyCoinNum() >= t.Cost) return !0;
        return !1
    }
    GetNextCanUnlockTechId() {
        let t = -1;
        for (const o of this.T3u)
            if (-1 !== t || o.IsUnLock || (t = o.Id), !o.IsUnLock && this.IsPreNodeAllUnlock(o))
                if (this.GetTechnologyCoinNum() >= o.Cost) return o.Id;
        return -1 === t ? this.T3u[0].Id : t
    }
    UEu() {
        for (const a of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTaskConfigList(this.Id)) {
            var t, o = new FloroRanchTaskData_1.FloroRanchTaskData(a);
            o.IsLimitTime ? (this.wEu.set(a.Id, o), (t = this.AEu.get(o.TabType) ?? []).push(o), this.AEu.set(o.TabType, t)) : this.LEu.set(a.Id, o)
        }
    }
    FEu(t) {
        for (const o of t) this.UpdateFloroRanchTaskData(o, !1)
    }
    UpdateFloroRanchTaskData(t, o = !0) {
        var a = this.GetFloroRanchTaskData(t.s5n);
        void 0 !== a && (a.Status = ActivityCommonDefine_1.taskStateResolver[t.H6n], a.Current = t.lMs, a.Target = t.j6n, o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetFloroRanchTaskData(t) {
        let o = this.wEu.get(t);
        if (void 0 !== o || void 0 !== (o = this.LEu.get(t))) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchTaskData 无效Id", ["Id", t])
    }
    GetTaskDataByTabType(t) {
        t = this.AEu.get(t) ?? [];
        return t.sort(this.lVl), t
    }
    GetPermanentTaskData() {
        var t = [];
        for (const o of this.LEu.values()) o.IsUnLock && t.push(o);
        return t.sort(this.lVl), t
    }
    GetFloroRanchReceivableTaskIds(t, o = 1) {
        var a = [];
        for (const i of t ? this.AEu.get(o) ?? [] : this.LEu.values()) 0 === i.Status && a.push(i.Id);
        return a
    }
    UpdateTaskRewardStatus(t) {
        for (const o of t) this.GetFloroRanchTaskData(o).Status = 2;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetPermanentRewardProgress() {
        var t = this.LEu.size;
        let o = 0;
        for (const a of this.LEu.values()) 2 === a.Status && (o += 1);
        return o + "/" + t
    }
    IsLimitTaskHasRedDot() {
        for (const t of this.wEu.values())
            if (0 === t.Status) return !0;
        for (const o of this.PEu.values())
            if (o.IsReceivable) return !0;
        return !1
    }
    IsPermanentTaskHasRedDot() {
        for (const t of this.LEu.values())
            if (0 === t.Status) return !0;
        return !1
    }
    IsTaskHasRedDotByTab(t) {
        for (const o of this.AEu.get(t) ?? [])
            if (0 === o.Status) return !0;
        return !1
    }
    DEu() {
        var t = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchRewardConfigList(this.Id),
            o = this.GetMilestoneItemCount();
        for (const i of t) {
            var a = new FloroRanchMilestoneData_1.FloroRanchMilestoneData(i);
            a.IsFinished = o >= a.Goal, this.PEu.set(i.Id, a)
        }
    }
    UpdateFloroRanchMilestoneDataList(t) {
        for (const a of t) {
            var o = this.GetFloroRanchMilestoneData(a);
            void 0 !== o && (o.IsReceive = !0)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetFloroRanchMilestoneData(t) {
        var o = this.PEu.get(t);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchMilestoneData 无效Id", ["Id", t])
    }
    GetFloroRanchMilestoneDataList() {
        return this.DAu || (this.DAu = [...this.PEu.values()], this.DAu.sort((t, o) => t.Id - o.Id)), this.DAu
    }
    GetFloroRanchReceivableMilestoneIds() {
        var t = [];
        for (const o of this.PEu.values()) o.IsReceivable && t.push(o.Id);
        return t
    }
    UpdateFloroRanchMilestoneItemCount() {
        var t = this.GetMilestoneItemCount();
        for (const o of this.PEu.values()) o.IsFinished = t >= o.Goal
    }
    kAu() {
        this.BAu = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchActivityConfig(this.Id)
    }
    GetFloroRanchParamConfig() {
        return this.BAu
    }
    get CardLimitCount() {
        return this.GetFloroRanchParamConfig().AnimalNumLimit
    }
    IsInLimitTime() {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return t >= this.vjc && t <= this.yjc
    }
    GetLimitTimeActivityEndTime() {
        return this.yjc
    }
    ReadComic() {
        this.Sjc = !0
    }
    GetIsReadComic() {
        return this.Sjc
    }
    GetUnlockNum(t) {
        let o = 0;
        for (const a of (0 === t ? this.rnu : this.nnu).values()) a.IsUnLock && (o += 1);
        return o
    }
    GetTotalNum(t) {
        return (0 === t ? this.rnu : this.nnu).size
    }
    GetHandBookProgress() {
        return this.GetUnlockNum(0) + this.GetUnlockNum(1) + "/" + (this.GetTotalNum(0) + this.GetTotalNum(1))
    }
    IsHandBookHasRedDot() {
        return this.IsToyHasRedDot() || this.IsCardHasRedDot()
    }
    HasUnFinishedSubIns() {
        return 0 !== this.g2u
    }
    SetUnFinishedSubDungeonId(t) {
        this.g2u = t
    }
    ClearUnFinishedSubDungeonId() {
        this.g2u = 0, this.w$u = 0
    }
    SetSavedStage(t) {
        this.w$u = t
    }
    GetSavedStage() {
        return this.w$u
    }
    GetUnFinishedSubDungeonData() {
        if (0 !== this.g2u) return this.GetFloroRanchSubDungeonData(this.g2u);
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "不存在未完成的关卡")
    }
    GetRecommendQuestLinkId() {
        var o = [this.BAu.RecommendQuestId, ...this.BAu.RecommendQuestLinkList];
        for (let t = o.length - 1; 0 <= t; --t) {
            var a = o[t],
                i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(a),
                e = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(a),
                e = 2 === e || 1 === e;
            if (i && i.CanShowInUiPanel() && e) return a
        }
    }
    IsRecommendQuestFinished() {
        var t = this.BAu.RecommendQuestId;
        return ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t)
    }
}
exports.FloroRanchActivityData = FloroRanchActivityData;
//# sourceMappingURL=FloroRanchActivityData.js.map