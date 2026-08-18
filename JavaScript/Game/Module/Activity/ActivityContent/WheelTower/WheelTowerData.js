"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerData = exports.EnergyInfo = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../ActivityCommonDefine");
ActivityData_1 = require("../../ActivityData");
class EnergyInfo
{
    constructor()
    {
        this.RoleEnergyMap = new Map;
        this.WeaponEnergyMap = new Map;
        this.PhantomEnergyMap = new Map;
        this.SkillBranchMap = new Map
    }
    GetRoleEnergy(e)
    {
        e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e);
        return this.RoleEnergyMap.get(e) ?? CommonDefine_1.INVALID_VALUE
    }
    IsRoleEnergyEnough(e)
    {
        return 0 < this.GetRoleEnergy(e)
    }
    GetWeaponCanUse(e, t)
    {
        e = this.WeaponEnergyMap.get(e);
        return !e || t === e
    }
    GetWeaponOccupyRoleId(e, t)
    {
        e = this.WeaponEnergyMap.get(e);
        return e && t !== e ? e : -1
    }
    GetPhantomCanUse(e, t)
    {
        e = this.PhantomEnergyMap.get(e);
        return !e || t === e
    }
    GetPhantomOccupyRoleId(e, t)
    {
        e = this.PhantomEnergyMap.get(e);
        return e && t !== e ? e : -1
    }
}
exports.EnergyInfo = EnergyInfo;
class WheelTowerData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.CycleId = -1;
        this.CycleBeginTime = -1;
        this.CycleEndTime = -1;
        this.x0f = new Map;
        this.B0f = new Map;
        this.QY = new Map;
        this.Y5c = 1;
        this.GfC = 0;
        this.UG_ = 0;
        this.FfC = new Map;
        this.NfC = [];
        this.N_C = new Map;
        this.IsRequestedRecommendLineUp = !1;
        this.yhv = new Map;
        this.Shv = new Map
    }
    PhraseEx(e)
    {
        ModelManager_1.ModelManager.WheelTowerModel.SetActivityId(this.Id);
        e = e.Vif;
        this.r5g(e);
        this.k0f(e.Hif);
        this.q0f(e.Hif);
        this.O0f(e);
        this.ParseSeasonInfo(e)
    }
    r5g(e)
    {
        -1 !== this.CycleId && this.CycleId !== e.bN_ && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WheelTowerCycleChange);
        this.CycleId = e.bN_;
        this.CycleBeginTime = MathUtils_1.MathUtils.LongToNumber(e.RN_);
        this.CycleEndTime = MathUtils_1.MathUtils.LongToNumber(e.XDg)
    }
    k0f(e)
    {
        this.x0f.clear(), e?.forEach(e =>
        {
            var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            this.x0f.set(0 !== t, e);
            this.jng()
        })
    }
    jng()
    {
        this.x0f.forEach(e =>
        {
            e.Qif.forEach(e =>
            {
                e.Jif.forEach(e =>
                {
                    var t = this.CheckMainCharacterCorrect(e.Q6n);
                    e.Q6n = t
                })
            })
        })
    }
    IsInCycle()
    {
        return 0 < this.CycleId
    }
    IsInCycleTime()
    {
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return e >= this.CycleBeginTime && e <= this.CycleEndTime
    }
    GetCycleRemainTime()
    {
        return this.EndShowTime - Time_1.Time.ServerTimeStamp / CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
    GetCycleCountDownData()
    {
        let e = this.GetCycleRemainTime();
        var t = (e = e <= 1 ? 1 : e) >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1;
        r = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, t, r)
    }
    IsTowerUnlocked()
    {
        if (this.IsUnLock())
            for (var [, e] of this.x0f)
                if (e.K6n) return !0;
        return !1
    }
    GetLevelRecord(e)
    {
        return this.x0f.get(e)
    }
    IsLevelUnlocked(e)
    {
        e = this.x0f.get(e);
        return void 0 !== e && e.K6n
    }
    GetHistoryBestScore(e)
    {
        return this.GetLevelRecord(e).zdf
    }
    GetRoundScore(e, t)
    {
        return this.GetLevelRecord(e).Qif[t]?.Jdf ?? 0
    }
    GetRoundTotalScore(t, r)
    {
        let i = 0;
        for (let e = 0; e <= r; e++) i += this.GetRoundScore(t, e);
        return i
    }
    GetTotalScore(e)
    {
        var t = this.GetLevelRecord(e).Qif.length - 1;
        return this.GetRoundTotalScore(e, t)
    }
    q0f(e)
    {
        this.B0f.clear(), e?.forEach(e =>
        {
            var t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            r = new Map;
            for (const n of Object.keys(e.Kif))
            {
                var i = e.Kif[n];
                s = this.CheckMainCharacterCorrect(Number(n));
                r.set(s, i)
            }
            this.B0f.set(t; this.G0f(r, e.Qif))
        })
    }
    GetRoundEnergyInfo(e, t)
    {
        var r = this.GetLevelRecord(e);
        const i = new Map;
        this.B0f.get(e).RoleEnergyMap.forEach((e, t) =>
        {
            i.set(t, e)
        });
        for (let e = t; e < r.Qif.length; e++) r.Qif[e].Jif.forEach(e =>
        {
            var e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
            t = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(e);
            r = i.get(e);
            i.set(e, r + t)
        });
        return this.G0f(i, r.Qif.slice(0, t))
    }
    G0f(e, t)
    {
        const r = new EnergyInfo;
        return e.forEach((e, t) =>
        {
            r.RoleEnergyMap.set(t, e)
        }), t.forEach(e =>
        {
            e.Jif.forEach(e =>
            {
                const t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
                0 !== e.Qtm && r.WeaponEnergyMap.set(e.Qtm, t), e.zif.forEach(e =>
                {
                    0 !== e && r.PhantomEnergyMap.set(e, t)
                }), r.SkillBranchMap.set(t, e.ajC), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 96, "[玩法技能分支] wheel tower energy", ["realRoleId", t], ["skillBranchId", e.ajC])
            })
        }), r
    }
    CheckMainCharacterCorrect(e)
    {
        var t = ModelManager_1.ModelManager.WheelTowerModel;
        r = ModelManager_1.ModelManager.RoleModel;
        i = t.TryGetRealRoleId(e);
        return r.IsMainRole(i) ? (i = r.GetCurSelectMainRoleId() ?? 0, t.IsTemplateRole(e) ? t.GetTemplateRoleId(i) : i) : e
    }
    O0f(e)
    {
        const r = new Map;
        e.Hif?.forEach(e =>
        {
            const t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            ConfigManager_1.ConfigManager.WheelTowerConfig.GetRewardConfigListByLevelId(e.gG_)?.forEach(e =>
            {
                r.set(e.Id, t)
            })
        });
        this.QY.clear(), e.E$s.forEach(e =>
        {
            var t = new ActivityCommonDefine_1.ActivityTaskData;
            t.Refresh(e);
            t.TypeId = r.get(e.s5n);
            this.QY.set(t.Id, t)
        })
    }
    IsRewardCanReceive(e)
    {
        e = this.QY.get(e);
        return !!e && 0 === e.Status
    }
    IsRewardCompleted(e)
    {
        e = this.QY.get(e);
        return !!e && 2 === e.Status
    }
    HasAnyRewardCanReceive(e = 0)
    {
        return 0 < this.GetCanReceiveRewardId(e).length
    }
    GetTaskState(e)
    {
        return this.QY.get(e).Status
    }
    GetTask(e)
    {
        return this.QY.get(e)
    }
    GetFilterTaskList(e = 0)
    {
        var t = [...this.QY.values()];
        switch (e)
        {
            case 0:
                return t;
            case 1:
                return t.filter(e => 0 === e.TypeId);
            case 2:
                return t.filter(e => 0 !== e.TypeId)
        }
        return t
    }
    GetCanReceiveRewardId(e = 0)
    {
        return this.GetFilterTaskList(e).filter(e => 0 === e.Status).map(e => e.Id)
    }
    GetCurrentRewardProgress(e = 0)
    {
        e = this.GetFilterTaskList(e);
        let t = 0;
        return e?.forEach(e =>
        {
            2 === e.Status && t++
        }), t
    }
    GetTotalRewardProgress(e = 0)
    {
        e = this.GetFilterTaskList(e);
        return e ? e.length : 0
    }
    ParseSeasonInfo(e)
    {
        this.Y5c = e.UHn;
        this.GfC = MathUtils_1.MathUtils.LongToNumber(e.HnC);
        this.UG_ = MathUtils_1.MathUtils.LongToNumber(e.jnC);
        this.NfC = e.jif;
        e = e.$nC;
        this.UpdateSeasonTaskList(e)
    }
    UpdateSeasonTaskList(e)
    {
        e.forEach(e =>
        {
            this.VfC(e)
        })
    }
    RemoveSeasonTaskList(e)
    {
        e.forEach(e =>
        {
            this.FfC.delete(e)
        })
    }
    VfC(e)
    {
        let t = this.FfC.get(e.s5n);
        switch ((t = t || new ActivityCommonDefine_1.ActivityTaskData).Id = e.s5n; t.Current = e.lMs; t.Target = e.j6n, e.H6n)
        {
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                t.Status = 1;
                break;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                t.Status = 0;
                break;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                t.Status = 2
        }
        this.FfC.set(e.s5n, t)
    }
    OnSeasonTaskClaim(e)
    {
        e.forEach(e =>
        {
            e = this.FfC.get(e);
            e && (e.Status = 2)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    OnSeasonScoreClaim(e)
    {
        e.forEach(e =>
        {
            this.NfC.includes(e) || this.NfC.push(e)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetCurrentSeasonId()
    {
        return this.Y5c
    }
    GetSeasonBeginTime()
    {
        return this.GfC
    }
    GetSeasonEndTime()
    {
        return this.UG_
    }
    GetSeasonTaskList()
    {
        return [...this.FfC.values()]
    }
    GetSeasonRewardIdsByState(e)
    {
        var t = [];
        for (const r of this.FfC.values()) r.Status === e && t.push(r.Id);
        return t
    }
    GetCanReceiveSeasonRewardIds()
    {
        return this.GetSeasonRewardIdsByState(0)
    }
    GetReceivedSeasonRewardIds()
    {
        return this.GetSeasonRewardIdsByState(2)
    }
    GetCanReceiveSeasonScoreRewardIds()
    {
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonScoreRewardConfigList(this.Y5c);
        if (void 0 === e) return [];
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonScoreItemId(this.Y5c);
        r = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t);
        i = [];
        for (const s of e) !this.NfC.includes(s.Id) && r >= s.Score && i.push(s.Id);
        return i
    }
    IsSeasonScoreRewardReceived(e)
    {
        return this.NfC.includes(e)
    }
    OnAddNewRecord(e)
    {
        var t = e.gG_;
        t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(t).Diff;
        r = this.GetLevelRecord(t);
        r.Qif.push(e.erf);
        r.Wif = e.erf.Zif;
        const s = this.B0f.get(t);
        (e.erf?.Jif)?.forEach(e =>
        {
            const t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e.Q6n);
            var r = ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(t);
            i = s.RoleEnergyMap.get(t);
            s.RoleEnergyMap.set(t, i - r), 0 !== e.Qtm && s.WeaponEnergyMap.set(e.Qtm, t), e.zif.forEach(e =>
            {
                0 !== e && s.PhantomEnergyMap.set(e, t)
            })
        });
        r.SMs = e.emf, r.zdf < e.emf && (r.zdf = e.emf)
    }
    OnLevelRecordUpdateNotify(e)
    {
        this.k0f([e]);
        this.q0f([e])
    }
    OnRoleEnergyUpdateNotify(e)
    {
        this.jng(), e.forEach(e =>
        {
            var t = 0 !== ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
            r = new Map;
            for (const n of Object.keys(e.Kif))
            {
                var i = e.Kif[n];
                r.set(Number(n), i)
            }
            var s = this.G0f(r; this.x0f.get(t).Qif);
            this.B0f.set(t, s)
        })
    }
    OnTaskClaim(e)
    {
        e.forEach(e =>
        {
            e = this.QY.get(e);
            e && (e.Status = 2)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    OnTaskUpdateNotify(e)
    {
        for (const r of e)
        {
            var t = this.QY.get(r.s5n);
            t ? t.Refresh(r) : Log_1.Log.CheckError() && Log_1.Log.Error("WheelTower", 91, "服务器下发任务更新,但任务不存在! taskId:" + r.s5n)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    CheckFirstOpenPage()
    {
        return !this.GetExDataFinishShowState() && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0; this.CycleId, 0)
    }
    ReadRedDot()
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 0; this.CycleId, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotAdventurePeriodicityTabUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    ShouldShowSeasonRewardRedDot()
    {
        return !!this.PWC() || this.HasAnySeasonRewardCanReceive()
    }
    PWC()
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 2; this.Y5c, 0)
    }
    RecordReadSeasonReward()
    {
        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 2; this.Y5c, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    ShouldShowRewardRedDot()
    {
        return !!this.HBg() || this.HasAnyRewardCanReceive()
    }
    HBg()
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 3; this.CycleId, 0)
    }
    RecordReadReward()
    {
        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 3; this.CycleId, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasAnyLevelRedDot()
    {
        return this.HasLevelRedDot(!1) || this.HasLevelRedDot(!0)
    }
    HasLevelRedDot(e)
    {
        e = this.x0f.get(e);
        return !(!e || !e.K6n) && this.jBg(e.gG_)
    }
    jBg(e)
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 1; this.CycleId, e)
    }
    RecordEnterLevel(e)
    {
        e = this.x0f.get(e)?.gG_ ?? 0;
        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 1; this.CycleId, e, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasBossHandBookRedDot()
    {
        return !!this.TvC()
    }
    TvC()
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 4; this.CycleId, 0)
    }
    RecordOpenBossHandBook()
    {
        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 4; this.CycleId, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasAnySeasonRewardCanReceive()
    {
        return 0 < this.GetCanReceiveSeasonRewardIds().length || 0 < this.GetCanReceiveSeasonScoreRewardIds().length
    }
    GetExDataRedPointShowState()
    {
        return !!this.IsInCycle() && (this.CheckFirstOpenPage() || this.ShouldShowSeasonRewardRedDot() || this.ShouldShowRewardRedDot() || ModelManager_1.ModelManager.WheelTowerModel.HasUnreadSeasonMedalRedDot(this.Y5c))
    }
    GetExDataFinishShowState()
    {
        var e, t;
        return !!this.IsInCycle() && (e = this.GetReceivedSeasonRewardIds().length >= this.GetSeasonTaskList().length; t = this.GetCurrentRewardProgress() >= this.GetTotalRewardProgress(), e) && t
    }
    UpdateRecommendLineUp(e)
    {
        for (const t of e) this.N_C.has(t.gG_) || this.N_C.set(t.gG_, new Map);
        this.N_C.get(t.gG_).set(t.Nkd, t.YnC);
        this.IsRequestedRecommendLineUp = !0
    }
    GetLevelRecommendTeam(e, t)
    {
        return this.N_C.get(e)?.get(t) ?? []
    }
    Mhv(e)
    {
        var t = this.Shv.get(e);
        return t || ((t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetMedalConfigListByGroupId(e)) && 0 !== t.length ? (t = [...t].sort((e, t) => e.Target - t.Target); this.Shv.set(e, t), t) : [])
    }
    Ehv(e, t, r, i, s)
    {
        var n = this.Mhv(e);
        let a = 0;
        o = 0;
        h = 0;
        d = !1;
        if (0 < n.length)
        {
            let e = !1;
            for (const _ of n)
            {
                if (!(_.Target <= i))
                {
                    o = _.Id;
                    h = _.Target;
                    e = !0;
                    break
                }
                a = _.Id
            }
            e || (d = !0; h = n[n.length - 1].Target)
        }
        return {
            GroupId: e,
            SeasonId: t,
            CycleId: r,
            Progress: i,
            CompleteTime: s,
            CurrentMedalId: a,
            NextMedalId: o,
            CurrentTarget: h,
            IsMaxLevel: d
        }
    }
    ParseMedalInfos(t)
    {
        var e, r;
        i = new Map;
        for ([e, r] of this.yhv) i.set(e, r.CurrentMedalId);
        if (this.yhv.clear(), t)
        {
            let e = !1;
            for (const a of t)
            {
                var s = this.Ehv(a.cov, a.UHn, a.bN_, a.nvs, MathUtils_1.MathUtils.LongToNumber(a.i4m));
                n = (this.yhv.set(s.GroupId, s), i.get(s.GroupId) ?? 0);
                s.CurrentMedalId > n && (e = !0)
            }
            e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    GetMedalGroupData(e)
    {
        var t = this.yhv.get(e);
        return t || (0 !== (t = this.Mhv(e)).length ? (t = t[0]; this.Ehv(e, t.SeasonId, t.CycleId, 0, 0)) : void 0)
    }
    GetAllMedalGroupData()
    {
        return Array.from(this.yhv.values())
    }
}
exports.WheelTowerData = WheelTowerData;
//# sourceMappingURL=WheelTowerData.js.map
