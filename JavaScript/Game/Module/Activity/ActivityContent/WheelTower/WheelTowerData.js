"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerData = exports.EnergyInfo = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../ActivityCommonDefine"),
    ActivityData_1 = require("../../ActivityData");
class EnergyInfo {
    constructor() {
        this.RoleEnergyMap = new Map, this.WeaponEnergyMap = new Map, this.PhantomEnergyMap = new Map
    }
    GetRoleEnergy(e) {
        e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e);
        return this.RoleEnergyMap.get(e) ?? CommonDefine_1.INVALID_VALUE
    }
    GetWeaponCanUse(e, t) {
        e = this.WeaponEnergyMap.get(e);
        return !e || t === e && 0 < this.GetRoleEnergy(t)
    }
    GetPhantomCanUse(e, t) {
        e = this.PhantomEnergyMap.get(e);
        return !e || t === e && 0 < this.GetRoleEnergy(t)
    }
}
exports.EnergyInfo = EnergyInfo;
class WheelTowerData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.CycleId = -1, this.CycleBeginTime = -1, this.CycleEndTime = -1, this.v0f = new Map, this.y0f = new Map, this.QY = new Map
    }
    PhraseEx(e) {
        ModelManager_1.ModelManager.WheelTowerModel.SetActivityId(this.Id);
        e = e.Gif;
        this.J3g(e), this.S0f(e.Fif), this.M0f(e.Fif), this.E0f(e)
    }
    J3g(e) {
        -1 !== this.CycleId && this.CycleId !== e.bN_ && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WheelTowerCycleChange), this.CycleId = e.bN_, this.CycleBeginTime = MathUtils_1.MathUtils.LongToNumber(e.RN_), this.CycleEndTime = MathUtils_1.MathUtils.LongToNumber(e.qDg)
    }
    S0f(e) {
        this.v0f.clear(), e?.forEach(e => {
            var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            this.v0f.set(0 !== t, e), this.Hng()
        })
    }
    Hng() {
        this.v0f.forEach(e => {
            e.jif.forEach(e => {
                e.Xif.forEach(e => {
                    var t = this.CheckMainCharacterCorrect(e.Q6n);
                    e.Q6n = t
                })
            })
        })
    }
    IsInCycle() {
        return 0 < this.CycleId
    }
    IsInCycleTime() {
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return e >= this.CycleBeginTime && e <= this.CycleEndTime
    }
    IsTowerUnlocked() {
        if (this.IsUnLock())
            for (var [, e] of this.v0f)
                if (e.K6n) return !0;
        return !1
    }
    GetLevelRecord(e) {
        return this.v0f.get(e)
    }
    IsLevelUnlocked(e) {
        e = this.v0f.get(e);
        return void 0 !== e && e.K6n
    }
    GetHistoryBestScore(e) {
        return this.GetLevelRecord(e).Adf
    }
    GetRoundScore(e, t) {
        return this.GetLevelRecord(e).jif[t]?.Ddf ?? 0
    }
    GetRoundTotalScore(t, r) {
        let i = 0;
        for (let e = 0; e <= r; e++) i += this.GetRoundScore(t, e);
        return i
    }
    GetTotalScore(e) {
        var t = this.GetLevelRecord(e).jif.length - 1;
        return this.GetRoundTotalScore(e, t)
    }
    M0f(e) {
        this.y0f.clear(), e?.forEach(e => {
            var t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff,
                r = new Map;
            for (const s of Object.keys(e.$if)) {
                var i = e.$if[s],
                    n = this.CheckMainCharacterCorrect(Number(s));
                r.set(n, i)
            }
            this.y0f.set(t, this.I0f(r, e.jif))
        })
    }
    GetRoundEnergyInfo(e, t) {
        var r = this.GetLevelRecord(e);
        const i = new Map;
        this.y0f.get(e).RoleEnergyMap.forEach((e, t) => {
            i.set(t, e)
        });
        for (let e = t; e < r.jif.length; e++) r.jif[e].Xif.forEach(e => {
            var e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n),
                t = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(e),
                r = i.get(e);
            i.set(e, r + t)
        });
        return this.I0f(i, r.jif.slice(0, t))
    }
    I0f(e, t) {
        const r = new EnergyInfo;
        return e.forEach((e, t) => {
            r.RoleEnergyMap.set(t, e)
        }), t.forEach(e => {
            e.Xif.forEach(e => {
                const t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
                0 !== e.Qtm && r.WeaponEnergyMap.set(e.Qtm, t), e.Kif.forEach(e => {
                    0 !== e && r.PhantomEnergyMap.set(e, t)
                })
            })
        }), r
    }
    CheckMainCharacterCorrect(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel,
            r = ModelManager_1.ModelManager.RoleModel,
            i = t.TryGetRealRoleId(e);
        return r.IsMainRole(i) ? (i = r.GetCurSelectMainRoleId() ?? 0, t.IsTemplateRole(e) ? t.GetTemplateRoleId(i) : i) : e
    }
    E0f(e) {
        const r = new Map;
        e.Fif?.forEach(e => {
            const t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            ConfigManager_1.ConfigManager.WheelTowerConfig.GetRewardConfigListByLevelId(e.gG_)?.forEach(e => {
                r.set(e.Id, t)
            })
        }), this.QY.clear(), e.E$s.forEach(e => {
            var t = new ActivityCommonDefine_1.ActivityTaskData;
            t.Refresh(e), t.TypeId = r.get(e.s5n), this.QY.set(t.Id, t)
        })
    }
    IsRewardCanReceive(e) {
        e = this.QY.get(e);
        return !!e && 0 === e.Status
    }
    IsRewardCompleted(e) {
        e = this.QY.get(e);
        return !!e && 2 === e.Status
    }
    HasAnyRewardCanReceive(e = 0) {
        return 0 < this.GetCanReceiveRewardId(e).length
    }
    GetTaskState(e) {
        return this.QY.get(e).Status
    }
    GetTask(e) {
        return this.QY.get(e)
    }
    GetFilterTaskList(e = 0) {
        var t = [...this.QY.values()];
        switch (e) {
            case 0:
                return t;
            case 1:
                return t.filter(e => 0 === e.TypeId);
            case 2:
                return t.filter(e => 0 !== e.TypeId)
        }
        return t
    }
    GetCanReceiveRewardId(e = 0) {
        return this.GetFilterTaskList(e).filter(e => 0 === e.Status).map(e => e.Id)
    }
    GetCurrentRewardProgress(e = 0) {
        e = this.GetFilterTaskList(e);
        let t = 0;
        return e?.forEach(e => {
            2 === e.Status && t++
        }), t
    }
    GetTotalRewardProgress(e = 0) {
        e = this.GetFilterTaskList(e);
        return e ? e.length : 0
    }
    OnAddNewRecord(e) {
        var t = e.gG_,
            t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(t).Diff,
            r = this.GetLevelRecord(t);
        r.jif.push(e.zif), r.Hif = e.zif.Yif;
        const n = this.y0f.get(t);
        (e.zif?.Xif)?.forEach(e => {
            const t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
            var r = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(t),
                i = n.RoleEnergyMap.get(t);
            n.RoleEnergyMap.set(t, i - r), 0 !== e.Qtm && n.WeaponEnergyMap.set(e.Qtm, t), e.Kif.forEach(e => {
                0 !== e && n.PhantomEnergyMap.set(e, t)
            })
        }), r.SMs = e.xdf, r.Adf < e.xdf && (r.Adf = e.xdf)
    }
    OnLevelRecordUpdateNotify(e) {
        this.S0f([e]), this.M0f([e])
    }
    OnRoleEnergyUpdateNotify(e) {
        this.Hng(), e.forEach(e => {
            var t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff,
                r = new Map;
            for (const s of Object.keys(e.$if)) {
                var i = e.$if[s];
                r.set(Number(s), i)
            }
            var n = this.I0f(r, this.v0f.get(t).jif);
            this.y0f.set(t, n)
        })
    }
    OnTaskClaim(e) {
        e.forEach(e => {
            e = this.QY.get(e);
            e && (e.Status = 2)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    OnTaskUpdateNotify(e) {
        for (const r of e) {
            var t = this.QY.get(r.s5n);
            t ? t.Refresh(r) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 90, "服务器下发任务更新,但任务不存在! taskId:" + r.s5n)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    ReadRedDot() {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 0, 0, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    ShouldShowRewardRedDot() {
        return !!this.kBg() || this.HasAnyRewardCanReceive()
    }
    kBg() {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 2, this.CycleId, 0)
    }
    RecordReadReward() {
        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 2, this.CycleId, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    HasAnyLevelRedDot() {
        return this.HasLevelRedDot(!1) || this.HasLevelRedDot(!0)
    }
    HasLevelRedDot(e) {
        e = this.v0f.get(e);
        return !(!e || !e.K6n) && this.qBg(e.gG_)
    }
    qBg(e) {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 1, this.CycleId, e)
    }
    RecordEnterLevel(e) {
        e = this.v0f.get(e)?.gG_ ?? 0;
        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 1, this.CycleId, e, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetExDataRedPointShowState() {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, 0, 0) || !!this.IsInCycle() && (!!this.ShouldShowRewardRedDot() || this.HasAnyLevelRedDot())
    }
    GetExDataFinishShowState() {
        return !!this.IsInCycle() && this.GetCurrentRewardProgress() >= this.GetTotalRewardProgress()
    }
}
exports.WheelTowerData = WheelTowerData;
//# sourceMappingURL=WheelTowerData.js.map