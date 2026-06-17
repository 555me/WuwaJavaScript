"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TowerModel = exports.TOWER_LOOP_ACTIVITY_ID = exports.LOCK_COLOR = exports.NORMOL_COLOR = exports
    .FINISH_COLOR = exports.FLOOR_STAR = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../ServerStorage/ServerStorageUtil"),
    UiManager_1 = require("../../Ui/UiManager"),
    EditBattleTeamController_1 = require("../EditBattleTeam/EditBattleTeamController"),
    TowerData_1 = require("./TowerData");
exports.FLOOR_STAR = 3, exports.FINISH_COLOR = "#FFD12F", exports.NORMOL_COLOR = "#ECE5D8", exports.LOCK_COLOR =
    "#ADADAD", exports.TOWER_LOOP_ACTIVITY_ID = 100300002;
class TowerModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.TowerBeginTime = void 0, this.TowerEndTime = void 0, this.CurrentSeason = -1,
            this.DataSeason = 0, this.CurrentSelectDifficulties = -1, this.CurrentTowerId = -1, this
            .CurrentTowerFormation = void 0, this.NeedChangeFormation = !1, this.CurrentNotConfirmedFloor =
            void 0, this.NeedOpenConfirmViewTowerId = -1, this.NeedOpenConfirmView = !1, this
            .CurrentSelectFloor = -1, this.RoleDifficultyFormationMap = new Map, this.RecommendFormation =
            void 0, this.CurrentTowerLock = !1, this.DefaultFloor = -1, this.HLo = 0, this.TowerGuideDelayTime =
            0, this.TowerSettlementDelayTime = 0, this.jLo = new Map, this.WLo = void 0, this.KLo = -1, this
            .QLo = new Map, this.XLo = new Map, this.$Lo = void 0, this.NeedOpenReviveView = !1, this
            .MaxUnlockDifficulty = 0, this.QuickPassId = 0, this.IsWaitTowerStart = !1, this
            .IsWaitTowerSettlement = !1
    }
    OnInit() {
        return this.HLo = CommonParamById_1.configCommonParamById.GetIntConfig("TowerRoleTotalCost"), this
            .TowerGuideDelayTime = CommonParamById_1.configCommonParamById.GetIntConfig("TowerGuideDelayTime"),
            this.TowerSettlementDelayTime = CommonParamById_1.configCommonParamById.GetIntConfig(
                "TowerSettleDelayTime"), !0
    }
    OnLeaveLevel() {
        return this.CurrentSelectFloor = -1, !0
    }
    FGt() {
        this.YLo(TowerData_1.LOW_RISK_DIFFICULTY, void 0), this.YLo(TowerData_1.HIGH_RISK_DIFFICULTY, void 0),
            this.YLo(TowerData_1.VARIATION_RISK_DIFFICULTY, void 0), this.YLo(TowerData_1
                .OVERLOCK_RISK_DIFFICULTY, void 0)
    }
    RefreshTowerInfo(e) {
        this.TowerBeginTime = e.cps, this.TowerEndTime = e.dps, this.MaxUnlockDifficulty = e.wGs, this
            .QuickPassId = e.qod, this.CurrentSeason !== e.EGs && EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.RefreshCommonActivityRedDot, exports.TOWER_LOOP_ACTIVITY_ID), this.CurrentSeason = e
            .EGs, this.FGt(), this.DataSeason = e.yGs, this.RefreshTowerInfoByDifficulty(e.IGs), this.gbC()
    }
    RefreshTowerInfoByFloor(e) {
        for (const t of e) this.JLo(t)
    }
    RefreshTowerInfoByDifficulty(e) {
        for (const t of e) this.YLo(t.ljn, t.I9n), this.zLo(t.TGs), this.XLo.set(t.ljn, t.LGs)
    }
    DeleteVariationTowerInfo() {
        for (var [e, t] of this.jLo) t.Difficulties === TowerData_1.VARIATION_RISK_DIFFICULTY && this.jLo
            .delete(e);
        this.QLo.delete(TowerData_1.VARIATION_RISK_DIFFICULTY), this.XLo.set(TowerData_1
            .VARIATION_RISK_DIFFICULTY, 0);
        for (var [, r] of this.RoleDifficultyFormationMap) r.set(TowerData_1.VARIATION_RISK_DIFFICULTY, 0)
    }
    GetFloorStars(e) {
        return this.jLo.get(e)
            ?.Star
    }
    GetFloorStarsIndex(e) {
        return this.jLo.get(e)
            ?.StarIndex
    }
    GetAreaStars(e, t, r = !1) {
        let o = 0;
        if (r)
            for (var [, i] of this.WLo) i.Difficulties === e && i.Area === t && (o += i.Star);
        else
            for (var [, a] of this.jLo) a.Difficulties === e && a.Area === t && (o += a.Star);
        return o
    }
    GetDifficultyMaxStars(e, t = !1) {
        let r = void 0;
        return (r = t ? this.$Lo?.get(e) : this.XLo.get(e)) ?? 0
    }
    GetDifficultyStars(e) {
        let t = 0;
        for (var [, r] of this.jLo) r.Difficulties === e && (t += r.Star);
        return t
    }
    GetAreaAllStars(e, t) {
        return exports.FLOOR_STAR * ConfigManager_1.ConfigManager.TowerClimbConfig.GetAreaFloorNumber(this
            .CurrentSeason, e, t)
    }
    GetDifficultyAllStars(e, t = !1) {
        return exports.FLOOR_STAR * ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyFloorNumber(t ?
            this.KLo : this.CurrentSeason, e)
    }
    GetDifficultyReward(e) {
        e = this.QLo.get(e);
        if (e) return e
    }
    GetHaveChallengeFloor(e) {
        return !!this.jLo.get(e)
    }
    GetHaveChallengeFloorAndFormation(e) {
        e = this.jLo.get(e);
        return !(!e || !e.Formation || 0 === e.Formation.length)
    }
    GetFloorData(e) {
        return this.jLo.get(e)
    }
    YLo(e, t) {
        var r = this.GetDifficultyReward(e);
        if (r)
            for (const n of r) n.IsReceived = t?.includes(n.Index);
        else {
            var r = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerSeason(this.CurrentSeason),
                o = ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyReward(e, r?.RewardGroup ?? 0),
                i = o.length,
                a = [];
            for (let e = 0; e < i; e++) {
                var s = o[e],
                    s = new TowerData_1.TowerReward(s.Item1, s.Item2, e);
                s.IsReceived = t?.includes(e), a.push(s)
            }
            this.QLo.set(e, a)
        }
    }
    zLo(e) {
        for (const t of e)
            for (const r of t.DGs) this.JLo(r)
    }
    JLo(e) {
        let t = this.jLo.get(e.hjn);
        if (t) {
            t.Star = e.rxs, t.StarIndex = e.AGs, t.IsQuickPass = e.zWc;
            for (const r of t.Formation) this.ReduceRoleFormationCost(r.Q6n, t.Difficulties, t.Cost);
            t.Formation = e.ajn
        } else t = new TowerData_1.TowerFloorInfo(e.hjn, e.rxs, e.ajn, e.AGs, e.zWc), this.jLo.set(e.hjn, t),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTowerRecordUpdate, e.hjn, t.Difficulties);
        for (const o of t.Formation) this.ZLo(o.Q6n, t.Difficulties, t.Cost)
    }
    ZLo(e, t, r) {
        let o = this.RoleDifficultyFormationMap.get(e);
        var i;
        o ? (i = o.get(t)) ? (i += r, o.set(t, i)) : o.set(t, r) : (o = new Map)
            .set(t, r), this.RoleDifficultyFormationMap.set(e, o)
    }
    ReduceRoleFormationCost(e, t, r) {
        var o, e = this.RoleDifficultyFormationMap.get(e);
        e && (o = e.get(t)) && e.set(t, o -= r)
    }
    GetDifficultyProgress(e) {
        e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyAllFloor(this.CurrentSeason, e);
        let t = 0;
        for (const r of e) void 0 !== this.jLo.get(r) && t++;
        return [t, e.length]
    }
    GetDifficultyIsClear(e) {
        if (!(this.MaxUnlockDifficulty > e))
            for (const t of ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyAllFloor(this
                    .CurrentSeason, e))
                if (!this.jLo.get(t)) return !1;
        return !0
    }
    GetMaxDifficulty() {
        return this.GetDifficultyIsClear(TowerData_1.LOW_RISK_DIFFICULTY) ? this.GetDifficultyIsClear(
                TowerData_1.HIGH_RISK_DIFFICULTY) ? 1 !== this.GetDifficultyRewardProgress(TowerData_1
                .VARIATION_RISK_DIFFICULTY) || 1 === this.GetDifficultyRewardProgress(TowerData_1
                .OVERLOCK_RISK_DIFFICULTY) ? TowerData_1.VARIATION_RISK_DIFFICULTY : TowerData_1
            .OVERLOCK_RISK_DIFFICULTY : TowerData_1.HIGH_RISK_DIFFICULTY : TowerData_1.LOW_RISK_DIFFICULTY
    }
    GetDifficultyAllAreaFirstFloor(e, t = !1) {
        return ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyAllAreaFirstFloor(t ? this.KLo : this
            .CurrentSeason, e)
    }
    GetDifficultyAreaAllFloor(e, t) {
        return ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyAreaAllFloor(this.CurrentSeason, e,
            t)
    }
    GetDifficultyAllFloor(e) {
        return ConfigManager_1.ConfigManager.TowerClimbConfig.GetDifficultyAllFloor(this.CurrentSeason, e)
    }
    GetFloorIsUnlock(e) {
        return !!this.GetHaveChallengeFloor(e) || !(e = ConfigManager_1.ConfigManager.TowerClimbConfig
            .GetLastFloorInArea(e)) || this.GetHaveChallengeFloor(e)
    }
    GetRoleRemainCost(e, t) {
        var e = this.RoleDifficultyFormationMap.get(e);
        return (e = e && e.get(t)) ? this.HLo - e : this.HLo
    }
    GetFloorIncludeRole(e, t) {
        t = this.jLo.get(t);
        if (t)
            for (const r of t.Formation)
                if (r.Q6n === e) return !0;
        return !1
    }
    OpenTowerFormationView(e) {
        this.CurrentSelectFloor = e;
        e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(e);
        EditBattleTeamController_1.EditBattleTeamController.PlayerOpenEditBattleTeamView(e.InstanceId)
    }
    IsOpenFloorFormation() {
        return -1 !== this.CurrentSelectFloor
    }
    GetCurrentFloorName() {
        var e = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("TowerAreaFloor"),
            e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e),
            t = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(this.CurrentTowerId),
            r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.AreaName);
        return e.replace("{0}", r)
            .replace("{1}", "" + t.Floor)
    }
    GetFloorFormation(e) {
        var t = [],
            e = this.jLo.get(e);
        if (e && e.Formation)
            for (const r of e.Formation) t.push(r.Q6n);
        return t
    }
    SaveNeedOpenConfirmView() {
        this.NeedOpenConfirmViewTowerId = this.CurrentTowerId, this.NeedOpenConfirmView = !0
    }
    ClearNotConfirmedData() {
        this.NeedOpenConfirmViewTowerId = -1, this.NeedOpenConfirmView = !1, this.CurrentNotConfirmedFloor =
            void 0
    }
    OpenReviewView() {
        this.NeedOpenReviveView && (this.NeedOpenReviveView = !1, 0 < this.GetDifficultyMaxStars(TowerData_1
                .VARIATION_RISK_DIFFICULTY, !0) && UiManager_1.UiManager.OpenView("TowerReviewView"), this
            .DataSeason = this.CurrentSeason)
    }
    SaveHandleData() {
        this.WLo = new Map(this.jLo), this.$Lo = new Map(this.XLo), this.KLo = this.DataSeason
    }
    ClearHandleData() {
        this.WLo?.clear(), this.WLo = void 0, this.$Lo?.clear(), this.$Lo = void 0, this.KLo = -1
    }
    CheckInTower() {
        return -1 !== this.CurrentTowerId
    }
    GetSeasonCountDownData() {
        let e = MathUtils_1.MathUtils.LongToNumber(this.TowerEndTime) - TimeUtil_1.TimeUtil.GetServerTime();
        var t = (e = e <= 1 ? 1 : e) >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1
            .SECOND_PER_HOUR ? 2 : 1,
            r = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, t, r)
    }
    CanGetReward() {
        var e = this.GetDifficultyReward(this.CurrentSelectDifficulties);
        if (e) {
            var t = this.GetDifficultyMaxStars(this.CurrentSelectDifficulties);
            for (const r of e)
                if (t >= r.Target && !r.IsReceived) return !0
        }
        return !1
    }
    CanGetRewardByDifficulties(e) {
        var t = this.GetDifficultyReward(e);
        if (t) {
            var r = this.GetDifficultyMaxStars(e);
            for (const o of t)
                if (r >= o.Target && !o.IsReceived) return !0
        }
        return !1
    }
    CanGetRewardAllDifficulties() {
        for (let e = TowerData_1.LOW_RISK_DIFFICULTY; e <= TowerData_1.VARIATION_RISK_DIFFICULTY; e++) {
            var t = this.GetDifficultyReward(e),
                r = this.GetDifficultyMaxStars(e);
            if (t)
                for (const o of t)
                    if (r >= o.Target && !o.IsReceived) return !0
        }
        return !1
    }
    IsRewardAllFinished(e = this.CurrentSelectDifficulties) {
        e = this.GetDifficultyReward(e);
        if (e)
            for (const t of e)
                if (!t.IsReceived) return !1;
        return !0
    }
    IsRoleCostEnough(e) {
        return !!this.GetFloorIncludeRole(e, this.CurrentSelectFloor) || (e = this.GetRoleRemainCost(e, this
                .CurrentSelectDifficulties), ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(
                this.CurrentSelectFloor)
            ?.Cost <= e)
    }
    GetIsInOnceTower() {
        var e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(this.CurrentTowerId);
        return e.Difficulty === TowerData_1.LOW_RISK_DIFFICULTY || e.Difficulty === TowerData_1
            .HIGH_RISK_DIFFICULTY
    }
    GetDifficultyRewardProgress(e) {
        e = this.GetDifficultyReward(e);
        let t = 0;
        for (const r of e) r.IsReceived && t++;
        return t / e.length
    }
    GetOverLockHasShow() {
        let e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_TowerOverLockArea)
            .Get();
        return (e = e || LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .TowerOverLockArea)) ?? !1
    }
    SetOverLockHasShow() {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_TowerOverLockArea)
            .Set(!0)
    }
    GetLoopTowerIsClickSeason() {
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalNumberToServerNumber(LocalStorageDefine_1
                .ELocalStoragePlayerKey.LoopTowerIsClickSeason, Protocol_1.Aki.Protocol.Wjg
                .Proto_LoopTowerIsClickSeason), ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1
                .Aki.Protocol.Wjg.Proto_LoopTowerIsClickSeason)
            .Get() ?? -1
    }
    SetLoopTowerIsClickSeason(e) {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_LoopTowerIsClickSeason)
            .Set(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RedDotAdventurePeriodicityTabUpdate)
    }
    GetLoopTowerIsClickShop() {
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalBooleanToServerBoolean(LocalStorageDefine_1
                .ELocalStoragePlayerKey.LoopTowerIsClickShop, Protocol_1.Aki.Protocol.Wjg
                .Proto_LoopTowerIsClickShop), ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki
                .Protocol.Wjg.Proto_LoopTowerIsClickShop)
            .Get() ?? !1
    }
    SetLoopTowerIsClickShop(e) {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_LoopTowerIsClickShop)
            .Set(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                exports.TOWER_LOOP_ACTIVITY_ID)
    }
    GetRewardIdsByDifficulties(e, t) {
        var r = this.GetDifficultyReward(e);
        if (r) {
            var o = this.GetDifficultyMaxStars(e),
                i = [];
            for (const a of r) t ? o >= a.Target && !a.IsReceived && i.push(a.RewardId) : a.IsReceived && i
                .push(a.RewardId);
            return i
        }
    }
    gbC() {
        ModelManager_1.ModelManager.ActivityModel.GetActivityById(exports.TOWER_LOOP_ACTIVITY_ID)
            ?.RedPointShowState && ModelManager_1.ModelManager.AdventureGuideModel
            ?.ReportPeriodicActivityRedAppear(9)
    }
}
exports.TowerModel = TowerModel;
//# sourceMappingURL=TowerModel.js.map
