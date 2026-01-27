"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerData = exports.EnergyInfo = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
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
        super(...arguments), this.CycleId = -1, this.eff = new Map, this.tff = new Map, this.QY = new Map
    }
    PhraseEx(e) {
        ModelManager_1.ModelManager.WheelTowerModel.SetActivityId(this.Id);
        e = e.Aef;
        this.CycleId = e.bN_, this.rff(e.Uef), this.nff(e.Uef), this.sff(e)
    }
    rff(e) {
        this.eff.clear(), e?.forEach(e => {
            var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            this.eff.set(0 !== t, e), this.FWf()
        })
    }
    FWf() {
        this.eff.forEach(e => {
            e.qef.forEach(e => {
                e.Vef.forEach(e => {
                    var t = this.CheckMainCharacterCorrect(e.Q6n);
                    e.Q6n = t
                })
            })
        })
    }
    IsTowerUnlocked() {
        if (this.IsUnLock())
            for (var [, e] of this.eff)
                if (e.K6n) return !0;
        return !1
    }
    GetLevelRecord(e) {
        return this.eff.get(e)
    }
    IsLevelUnlocked(e) {
        e = this.eff.get(e);
        return void 0 !== e && e.K6n
    }
    GetHistoryBestScore(e) {
        return this.GetLevelRecord(e).xuf
    }
    GetRoundScore(e, t) {
        return this.GetLevelRecord(e).qef[t]?.Buf ?? 0
    }
    GetRoundTotalScore(t, r) {
        let n = 0;
        for (let e = 0; e <= r; e++) n += this.GetRoundScore(t, e);
        return n
    }
    GetTotalScore(e) {
        var t = this.GetLevelRecord(e).qef.length - 1;
        return this.GetRoundTotalScore(e, t)
    }
    nff(e) {
        this.tff.clear(), e?.forEach(e => {
            var t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff,
                r = new Map;
            for (const i of Object.keys(e.Oef)) {
                var n = e.Oef[i],
                    a = this.CheckMainCharacterCorrect(Number(i));
                r.set(a, n)
            }
            this.tff.set(t, this.aff(r, e.qef))
        })
    }
    GetRoundEnergyInfo(e, t) {
        var r = this.GetLevelRecord(e);
        const n = new Map;
        this.tff.get(e).RoleEnergyMap.forEach((e, t) => {
            n.set(t, e)
        });
        for (let e = t; e < r.qef.length; e++) r.qef[e].Vef.forEach(e => {
            var e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n),
                t = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(e),
                r = n.get(e);
            n.set(e, r + t)
        });
        return this.aff(n, r.qef.slice(0, t))
    }
    aff(e, t) {
        const r = new EnergyInfo;
        return e.forEach((e, t) => {
            r.RoleEnergyMap.set(t, e)
        }), t.forEach(e => {
            e.Vef.forEach(e => {
                const t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
                0 !== e.Qtm && r.WeaponEnergyMap.set(e.Qtm, t), e.Nef.forEach(e => {
                    0 !== e && r.PhantomEnergyMap.set(e, t)
                })
            })
        }), r
    }
    CheckMainCharacterCorrect(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel,
            r = ModelManager_1.ModelManager.RoleModel,
            n = t.TryGetRealRoleId(e);
        return r.IsMainRole(n) ? (n = r.GetCurSelectMainRoleId() ?? 0, t.IsTemplateRole(e) ? t.GetTemplateRoleId(n) : n) : e
    }
    sff(e) {
        const r = new Map;
        e.Uef?.forEach(e => {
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
        r.qef.push(e.jef), r.kef = e.jef.Hef;
        const a = this.tff.get(t);
        (e.jef?.Vef)?.forEach(e => {
            const t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
            var r = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(t),
                n = a.RoleEnergyMap.get(t);
            a.RoleEnergyMap.set(t, n - r), 0 !== e.Qtm && a.WeaponEnergyMap.set(e.Qtm, t), e.Nef.forEach(e => {
                0 !== e && a.PhantomEnergyMap.set(e, t)
            })
        }), r.SMs = e.quf, r.xuf < e.quf && (r.xuf = e.quf)
    }
    OnLevelRecordUpdateNotify(e) {
        this.rff([e]), this.nff([e])
    }
    OnRoleEnergyUpdateNotify(e) {
        this.FWf(), e.forEach(e => {
            var t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff,
                r = new Map;
            for (const i of Object.keys(e.Oef)) {
                var n = e.Oef[i];
                r.set(Number(i), n)
            }
            var a = this.aff(r, this.eff.get(t).qef);
            this.tff.set(t, a)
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
    GetExDataRedPointShowState() {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, 0, 0) || this.HasAnyRewardCanReceive()
    }
    GetExDataFinishShowState() {
        return this.GetCurrentRewardProgress() >= this.GetTotalRewardProgress()
    }
}
exports.WheelTowerData = WheelTowerData;
//# sourceMappingURL=WheelTowerData.js.map