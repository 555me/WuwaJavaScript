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
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../Activity/ActivityCommonDefine"),
    ActivityData_1 = require("../../Activity/ActivityData"),
    FloroRanchDungeonData_1 = require("./FloroRanchDungeonData"),
    FloroRanchMilestoneData_1 = require("./FloroRanchMilestoneData"),
    FloroRanchSubDungeonData_1 = require("./FloroRanchSubDungeonData"),
    FloroRanchTaskData_1 = require("./FloroRanchTaskData"),
    FloroRanchTechnologyData_1 = require("./FloroRanchTechnologyData"),
    FloroRanchUnlockCardData_1 = require("./UnlockData/FloroRanchUnlockCardData"),
    FloroRanchUnlockRaceData_1 = require("./UnlockData/FloroRanchUnlockRaceData"),
    FloroRanchUnlockSkillData_1 = require("./UnlockData/FloroRanchUnlockSkillData"),
    FloroRanchUnlockToyData_1 = require("./UnlockData/FloroRanchUnlockToyData");
class FloroRanchActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.QUp = new Map, this.XUp = new Map, this.YUp = new Map, this.zUp = new Map,
            this.snu = new Map, this.anu = new Map, this.UAu = void 0, this.ynu = void 0, this.hnu = new Map,
            this.T3u = [], this.WUu = [], this.wEu = new Map, this.LEu = new Map, this.AEu = new Map, this.lVl =
            (t, e) => t.Status !== e.Status ? t.Status - e.Status : t.Id - e.Id, this.PEu = new Map, this.DAu =
            void 0, this.GetMilestoneItemCount = () => {
                return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.BAu
                    .MilestoneItemId)
            }, this.BAu = void 0, this.ActivityDataType = 0, this.WeeklySubInstanceId = 0, this.vjc = 0, this
            .yjc = 0, this.Sjc = !1, this.g2u = 0, this.w$u = 0
    }
    OnInit(t) {
        var e, t = t.lru;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58,
            "FloroRanchActivityData初始化 无效activityInfo") : t.jRs && (this.WeeklySubInstanceId = t.dMp ?? 0,
            this.kAu(), this.cnu(), this.dnu(), this.UEu(), this.DEu(), e = t.jRs, this.vjc = MathUtils_1
            .MathUtils.LongToNumber(e.QZu), this.yjc = MathUtils_1.MathUtils.LongToNumber(e.KZu), this.Sjc =
            e.WZu, this.BEu(e.uru), this.kEu(e.dru), this.OAu(e.Fld), this.OEu(e.q9u), this.qEu(e.cru), this
            .GEu(e.Wsu), this.FEu(e.nAu), this.NEu(e.mEu), this.UpdateFloroRanchMilestoneDataList(e.Cru),
            this.GAu(e.oAu), this.UpdateFloroRanchSubDungeonRedDot(e.$Zu), this.g2u = t._ru, this.w$u = t
            .Gru)
    }
    PhraseEx(t) {
        var t = t.lru;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58,
            "FloroRanchActivityData刷新 无效activityInfo") : t.jRs && (this.WeeklySubInstanceId = t.dMp ?? 0,
            this.g2u = t._ru, this.w$u = t.Gru, t = t.jRs, this.vjc = MathUtils_1.MathUtils.LongToNumber(t
                .QZu), this.yjc = MathUtils_1.MathUtils.LongToNumber(t.KZu), this.Sjc = t.WZu, this.BEu(t
                .uru), this.kEu(t.dru), this.OAu(t.Fld), this.OEu(t.q9u), this.qEu(t.cru), this.GEu(t.Wsu),
            this.FEu(t.nAu), this.NEu(t.mEu), this.UpdateFloroRanchMilestoneDataList(t.Cru), this.GAu(t
            .oAu), this.UpdateFloroRanchSubDungeonRedDot(t.$Zu), this.UAu = void 0, this.ynu = void 0)
    }
    GetExDataFinishShowState() {
        for (const t of this.LEu.values())
            if (2 !== t.Status) return !1;
        return !0
    }
    GetExDataRedPointShowState() {
        return this.CheckRedDot()
    }
    CheckRedDot() {
        return !!this.JUp && !!this.IsUnLock() && (!(0 !== this.TimeType || !this.IsLimitTaskHasRedDot()) ||
            this.IsPermanentTaskHasRedDot() || this.IsDungeonHasRedDot())
    }
    BEu(t) {
        for (const e of t) this.UpdateFloroRanchCardData(e)
    }
    UpdateFloroRanchCardData(t) {
        var e, o = this.QUp.get(t.Z4n);
        o ? o.UpdateInfo(t.MT_, t.dEu) : (o = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardData(
            t.Z4n)) && ((e = new FloroRanchUnlockCardData_1.FloroRanchUnlockCardData(t.Z4n, t.MT_, t.dEu))
            .SetCardData(o), this.QUp.set(t.Z4n, e))
    }
    IsCardUnlocked(t) {
        return this.QUp.get(t)
            ?.IsUnLock ?? !0
    }
    GetCardConditionText(t) {
        var e, o, t = this.GetCardUnlockData(t);
        return t ? (o = t.GetCardData()
            .GetRace(), e = this.IsRaceUnlocked(o), o = this.GetRaceConditionId(o), e || 0 === o ? t
            .IsDefaultUnlock ? "" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t
                .ConditionId) ?? "" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(
            o) ?? "") : ""
    }
    IsCardHasNewLabel(t) {
        var e;
        return !!this.JUp && !(!(e = this.GetCardUnlockData(t)) || e.IsDefaultUnlock || !e.IsUnLock || (
                LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .FloroRanchCardInGameRedDot) ?? new Set)
            .has(t))
    }
    GetCardUnlockData(t) {
        return this.QUp.get(t)
    }
    GetFloroRanchCardDataListByRace(t) {
        var e = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardDataListByRace(t);
        if (e) return [...e].sort((t, e) => {
            var o = this.IsCardUnlocked(t.Id);
            return o !== this.IsCardUnlocked(e.Id) ? o ? -1 : 1 : t.GetRarity() !== e.GetRarity() ?
                t.GetRarity() - e.GetRarity() : t.Id - e.Id
        });
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchRaceId 无效", ["Id", t])
    }
    IsCardHasRedDot() {
        if (this.JUp)
            for (var [t, e] of this.QUp)
                if (!e?.IsDefaultUnlock && e.IsUnLock)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .FloroRanchCardRedDot) ?? new Set)
                        .has(t)) return !0;
        return !1
    }
    GEu(t) {
        for (const e of t) this.UpdateFloroRanchSkillData(e)
    }
    UpdateFloroRanchSkillData(t) {
        var e, o = this.XUp.get(t.Z4n);
        o ? o.UpdateInfo(t.MT_, t.dEu) : (o = ModelManager_1.ModelManager.FloroRanchModel
            .GetFloroRanchSkillData(t.Z4n)) && ((e = new FloroRanchUnlockSkillData_1
                .FloroRanchUnlockSkillData(t.Z4n, t.MT_, t.dEu))
            .SetSkillData(o), this.XUp.set(t.Z4n, e))
    }
    IsSkillUnlocked(t) {
        return this.XUp.get(t)
            ?.IsUnLock ?? !0
    }
    GetSkillUnlockData(t) {
        return this.XUp.get(t)
    }
    GetSkillConditionText(t) {
        t = this.GetSkillUnlockData(t);
        return t ? LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t.ConditionId) ?? "" : ""
    }
    IsSkillHasNewLabel(t) {
        var e;
        return !!this.JUp && !(!(e = this.GetSkillUnlockData(t)) || e.IsDefaultUnlock || !e.IsUnLock || (
                LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .FloroRanchSkillRedDot) ?? new Set)
            .has(t))
    }
    IsSkillHasRedDot() {
        if (this.JUp)
            for (var [t, e] of this.XUp)
                if (!e.IsDefaultUnlock && e.IsUnLock)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .FloroRanchSkillRedDot) ?? new Set)
                        .has(t)) return !0;
        return !1
    }
    SaveSkillRedDot() {
        if (this.JUp) {
            for (var [t, e] of this.XUp) e.IsDefaultUnlock || !e.IsUnLock || (e = LocalStorage_1.LocalStorage
                    .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillRedDot) ?? new Set)
                .has(t) || (e.add(t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.FloroRanchSkillRedDot, e));
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchDataRedDot)
        }
    }
    NEu(t) {
        for (const e of t) this.UpdateFloroRanchRaceData(e)
    }
    UpdateFloroRanchRaceData(t) {
        var e, o = this.YUp.get(t.Z4n);
        o ? o.UpdateInfo(t.MT_, t.dEu) : (o = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(
            t.Z4n)) && (e = new FloroRanchUnlockRaceData_1.FloroRanchUnlockRaceData(t.Z4n, t.MT_, t.dEu),
            this.YUp.set(t.Z4n, e), e.SetRaceData(o))
    }
    IsRaceUnlocked(t) {
        return this.YUp.get(t)
            ?.IsUnLock ?? !0
    }
    GetRaceConditionId(t) {
        return this.YUp.get(t)
            ?.ConditionId ?? 0
    }
    IsUnlockDataHasNewTag(t) {
        var e;
        return !(!this.JUp || t.IsDefaultUnlock || !t.IsUnLock || (e = 1 === t.Type ? LocalStorageDefine_1
            .ELocalStoragePlayerKey.FloroRanchToyRedDot : LocalStorageDefine_1.ELocalStoragePlayerKey
            .FloroRanchCardRedDot, (LocalStorage_1.LocalStorage.GetPlayer(e) ?? new Set)
            .has(t.Id)))
    }
    MarkUnlockDataAsViewed(t) {
        var e, o;
        this.JUp && !t.IsDefaultUnlock && t.IsUnLock && (e = 1 === t.Type ? LocalStorageDefine_1
            .ELocalStoragePlayerKey.FloroRanchToyRedDot : LocalStorageDefine_1.ELocalStoragePlayerKey
            .FloroRanchCardRedDot, (o = LocalStorage_1.LocalStorage.GetPlayer(e) ?? new Set)
            .has(t.Id) || (o.add(t.Id), LocalStorage_1.LocalStorage.SetPlayer(e, o)))
    }
    IsRaceItemHasRedDot(t) {
        return !!this.JUp && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .FloroRanchRaceRedDot) ?? new Set)
            .has(t)
    }
    IsOtherRaceHasRedDot(t) {
        if (this.JUp)
            for (var [e, o] of this.YUp) {
                var a = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(e);
                if (a && !t.includes(e) && !a.IsCommon)
                    if (!o.IsDefaultUnlock && o.IsUnLock)
                        if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                                .FloroRanchRaceRedDot) ?? new Set)
                            .has(e)) return !0
            }
        return !1
    }
    kEu(t) {
        for (const e of t) this.UpdateFloroRanchToyData(e)
    }
    UpdateFloroRanchToyData(t) {
        var e, o = this.zUp.get(t.Z4n);
        o ? o.UpdateInfo(t.MT_, t.dEu) : (o = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchToyData(t
            .Z4n)) && ((e = new FloroRanchUnlockToyData_1.FloroRanchUnlockToyData(t.Z4n, t.MT_, t.dEu))
            .SetToyData(o), this.zUp.set(t.Z4n, e))
    }
    IsToyUnlocked(t) {
        return this.zUp.get(t)
            ?.IsUnLock ?? !1
    }
    GetToyUnlockData(t) {
        return this.zUp.get(t)
    }
    GetToyConditionText(t) {
        t = this.zUp.get(t)
            ?.ConditionId ?? 0;
        return t <= 0 ? "" : LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t) ?? ""
    }
    GetFloroRanchToyDataList() {
        return [...ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchToyDataMap()
            .values()
        ].sort((t, e) => {
            var o = this.IsToyUnlocked(t.Id);
            return o !== this.IsToyUnlocked(e.Id) ? o ? -1 : 1 : t.GetRarity() !== e.GetRarity() ? t
                .GetRarity() - e.GetRarity() : t.IsAdaptAllRace !== e.IsAdaptAllRace ? t
                .IsAdaptAllRace ? -1 : 1 : t.Id - e.Id
        })
    }
    IsToyHasRedDot() {
        if (this.JUp)
            for (var [t, e] of this.zUp)
                if (!e.IsDefaultUnlock && e.IsUnLock)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .FloroRanchToyRedDot) ?? new Set)
                        .has(t)) return !0;
        return !1
    }
    cnu() {
        for (const a of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchDungeonConfigList(this
            .Id)) {
            var t = new FloroRanchDungeonData_1.FloroRanchDungeonData(a);
            this.snu.set(a.Id, t);
            for (const i of a.SubInsList) {
                var e, o = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchSubDungeonConfig(i);
                void 0 !== o && ((e = new FloroRanchSubDungeonData_1.FloroRanchSubDungeonData(o))
                    .SetInstanceId(a.Id), this.anu.set(o.Id, e), t.PushSubDungeonData(e))
            }
        }
    }
    OAu(t) {
        for (const e of t) this.UpdateFloroRanchDungeonUnLock(e)
    }
    UpdateFloroRanchDungeonUnLock(t) {
        var e = this.GetFloroRanchDungeonData(t.Z4n);
        void 0 !== e && (e.UpdateUnLockState(t.MT_), e.ConditionId = t.dEu)
    }
    OEu(t) {
        for (const e of t) this.UpdateFloroRanchSubDungeonHistoryData(e)
    }
    UpdateFloroRanchSubDungeonHistoryData(t) {
        var e = this.GetFloroRanchSubDungeonData(t.vru);
        void 0 !== e && e.UpdateHistoryData(t)
    }
    GAu(t) {
        for (const e of t) this.UpdateFloroRanchSubDungeon(e, !1)
    }
    UpdateFloroRanchSubDungeon(t, e = !0) {
        var o = this.GetFloroRanchSubDungeonData(t.Z4n);
        void 0 !== o && (o.UpdateUnLockState(t.MT_), o.ConditionId = t.dEu, o.IsFinished = t.eE_, e) &&
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    UpdateFloroRanchSubDungeonRedDot(t) {
        if (this.JUp)
            for (const o of t) {
                var e = this.GetFloroRanchSubDungeonData(o);
                void 0 !== e && (e.HasRedDot = !1)
            }
    }
    UpdateFloroRanchSubDungeonPass(t) {
        t = this.GetFloroRanchSubDungeonData(t);
        void 0 !== t && (t.IsFinished = !0)
    }
    GetFloroRanchDungeonData(t) {
        var e = this.snu.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchDungeonData 无效Id", ["Id", t])
    }
    GetFloroRanchSubDungeonData(t) {
        var e = this.anu.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchSubDungeonData 无效Id", ["Id", t])
    }
    IsSubDungeonRecommendItem(t, e, o) {
        if (t <= 0 || e <= 0) return !1;
        var a = this.anu.get(t);
        if (!a) return !1;
        switch (o) {
            case 1:
                return a.RecommendToysList.includes(e);
            case 0:
                return a.RecommendCardsList.includes(e);
            default:
                return !1
        }
    }
    GetFloroRanchDungeonDataList() {
        return this.UAu || (this.UAu = [...this.snu.values()], this.UAu.sort((t, e) => t.SortId - e.SortId)),
            this.UAu
    }
    GetFloroRanchSubDungeonDataList() {
        return this.ynu || (this.ynu = [...this.anu.values()], this.ynu.sort((t, e) => t.Id - e.Id)), this.ynu
    }
    IsDungeonHasRedDot() {
        if (this.JUp)
            for (const t of this.snu.values())
                if (t.HasRedDot) return !0;
        return !1
    }
    GetLatestUnlockSubDungeon() {
        var t = this.GetFloroRanchSubDungeonDataList();
        let e = t[0];
        for (const a of t) {
            var o = this.GetFloroRanchDungeonData(a.InstanceId);
            if (!a.IsUnLock || !o.IsUnLock) return e;
            e = a
        }
        return e
    }
    dnu() {
        for (const e of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTechnologyConfigList(this
                .Id)) {
            var t = new FloroRanchTechnologyData_1.FloroRanchTechnologyData(e);
            this.hnu.set(e.Id, t), this.T3u.push(t), this.WUu[t.Column] || (this.WUu[t.Column] = []), this.WUu[t
                .Column].push(t)
        }
        for (const o of this.WUu) o?.sort((t, e) => t.Row - e.Row);
        this.T3u.sort((t, e) => t.Id - e.Id)
    }
    qEu(t) {
        for (const o of t) {
            var e = this.GetFloroRanchTechnologyData(o);
            void 0 !== e && e.UpdateUnLockState(!0)
        }
    }
    UpdateFloroRanchTechnologyData(t) {
        t = this.GetFloroRanchTechnologyData(t);
        void 0 !== t && t.UpdateUnLockState(!0)
    }
    GetFloroRanchTechnologyData(t) {
        var e = this.hnu.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 58, "FloroRanchTechnologyData 无效Id", ["Id", t])
    }
    GetTechnologyTreeList() {
        return this.WUu
    }
    GetTechnologyProgress() {
        var t = this.hnu.size;
        let e = 0;
        for (const o of this.hnu.values()) o.IsUnLock && (e += 1);
        return e + "/" + t
    }
    GetTechnologyCoinNum() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.BAu.TechPointItem)
    }
    IsPreNodeAllUnlock(t) {
        for (const e of t.PreNode)
            if (!this.GetFloroRanchTechnologyData(e)
                ?.IsUnLock) return !1;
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
        for (const e of this.T3u)
            if (-1 !== t || e.IsUnLock || (t = e.Id), !e.IsUnLock && this.IsPreNodeAllUnlock(e))
                if (this.GetTechnologyCoinNum() >= e.Cost) return e.Id;
        return -1 === t ? this.T3u[0].Id : t
    }
    UEu() {
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTaskConfigList(this.Id)) {
            var t, e = new FloroRanchTaskData_1.FloroRanchTaskData(o);
            e.IsLimitTime ? (this.wEu.set(o.Id, e), (t = this.AEu.get(e.TabType) ?? [])
                .push(e), this.AEu.set(e.TabType, t)) : this.LEu.set(o.Id, e)
        }
    }
    FEu(t) {
        for (const e of t) this.UpdateFloroRanchTaskData(e, !1)
    }
    UpdateFloroRanchTaskData(t, e = !0) {
        var o = this.GetFloroRanchTaskData(t.s5n);
        void 0 !== o && (o.Status = ActivityCommonDefine_1.taskStateResolver[t.H6n], o.Current = t.lMs, o
            .Target = t.j6n, e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, this.Id)
    }
    GetFloroRanchTaskData(t) {
        let e = this.wEu.get(t);
        if (void 0 !== e || void 0 !== (e = this.LEu.get(t))) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchTaskData 无效Id", ["Id", t])
    }
    GetTaskDataByTabType(t) {
        t = this.AEu.get(t) ?? [];
        return t.sort(this.lVl), t
    }
    GetPermanentTaskData() {
        var t = [];
        for (const e of this.LEu.values()) e.IsUnLock && t.push(e);
        return t.sort(this.lVl), t
    }
    GetFloroRanchReceivableTaskIds(t, e = 1) {
        var o = [];
        for (const a of t ? this.AEu.get(e) ?? [] : this.LEu.values()) 0 === a.Status && o.push(a.Id);
        return o
    }
    UpdateTaskRewardStatus(t) {
        for (const e of t) this.GetFloroRanchTaskData(e)
            .Status = 2;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetPermanentRewardProgress() {
        var t = this.LEu.size;
        let e = 0;
        for (const o of this.LEu.values()) 2 === o.Status && (e += 1);
        return e + "/" + t
    }
    IsLimitTaskHasRedDot() {
        if (this.JUp) {
            for (const t of this.wEu.values())
                if (0 === t.Status) return !0;
            for (const e of this.PEu.values())
                if (e.IsReceivable) return !0
        }
        return !1
    }
    IsPermanentTaskHasRedDot() {
        if (this.JUp)
            for (const t of this.LEu.values())
                if (0 === t.Status) return !0;
        return !1
    }
    IsTaskHasRedDotByTab(t) {
        if (this.JUp)
            for (const e of this.AEu.get(t) ?? [])
                if (0 === e.Status) return !0;
        return !1
    }
    DEu() {
        var t = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchRewardConfigList(this.Id),
            e = this.GetMilestoneItemCount();
        for (const a of t) {
            var o = new FloroRanchMilestoneData_1.FloroRanchMilestoneData(a);
            o.IsFinished = e >= o.Goal, this.PEu.set(a.Id, o)
        }
    }
    UpdateFloroRanchMilestoneDataList(t) {
        for (const o of t) {
            var e = this.GetFloroRanchMilestoneData(o);
            void 0 !== e && (e.IsReceive = !0)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetFloroRanchMilestoneData(t) {
        var e = this.PEu.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 71, "FloroRanchMilestoneData 无效Id", ["Id", t])
    }
    GetFloroRanchMilestoneDataList() {
        return this.DAu || (this.DAu = [...this.PEu.values()], this.DAu.sort((t, e) => t.Id - e.Id)), this.DAu
    }
    GetFloroRanchReceivableMilestoneIds() {
        var t = [];
        for (const e of this.PEu.values()) e.IsReceivable && t.push(e.Id);
        return t
    }
    UpdateFloroRanchMilestoneItemCount() {
        var t = this.GetMilestoneItemCount();
        for (const e of this.PEu.values()) e.IsFinished = t >= e.Goal
    }
    get JUp() {
        switch (this.ActivityDataType) {
            case 0:
                return !0;
            case 1:
                return !1;
            default:
                return !0
        }
    }
    kAu() {
        this.BAu = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchActivityConfig(this.Id), this
            .ActivityDataType = this.BAu.ActivityType
    }
    GetFloroRanchParamConfig() {
        return this.BAu
    }
    GetVoiceCharacterType() {
        return 1 !== this.ActivityDataType ? 0 : 0 === ModelManager_1.ModelManager.PlayerInfoModel
            .GetPlayerGender() ? 1 : 2
    }
    get CardLimitCount() {
        return this.GetFloroRanchParamConfig()
            .AnimalNumLimit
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
        let e = 0;
        for (const o of (0 === t ? this.QUp : this.zUp)
                .values()) o.IsUnLock && (e += 1);
        return e
    }
    GetTotalNum(t) {
        return (0 === t ? ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardDataMap() :
                ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchToyDataMap())
            .size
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
        var e = [this.BAu.RecommendQuestId, ...this.BAu.RecommendQuestLinkList];
        for (let t = e.length - 1; 0 <= t; --t) {
            var o = e[t],
                a = ModelManager_1.ModelManager.QuestNewModel.GetQuest(o),
                i = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(o),
                i = 2 === i || 1 === i;
            if (a && a.CanShowInUiPanel() && i) return o
        }
    }
    IsRecommendQuestFinished() {
        var t = this.BAu.RecommendQuestId;
        return ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(t)
    }
}
exports.FloroRanchActivityData = FloroRanchActivityData;
//# sourceMappingURL=FloroRanchActivityData.js.map
