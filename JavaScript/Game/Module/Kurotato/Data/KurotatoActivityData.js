"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoActivityData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityData_1 = require("../../Activity/ActivityData");
KurotatoItemData_1 = require("./KurotatoItemData");
KurotatoLevelData_1 = require("./KurotatoLevelData");
KurotatoRewardData_1 = require("./KurotatoRewardData");
KurotatoRoleData_1 = require("./KurotatoRoleData");
KurotatoWeaponData_1 = require("./KurotatoWeaponData");
class KurotatoActivityData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.Is0 = 0;
        this.sTp = new Map;
        this.aTp = new Map;
        this.Avc = new Map;
        this.Vlo = [];
        this.dgt = new Map;
        this.qGe = [];
        this.hTp = [];
        this.Lko = new Map;
        this.Dki = [];
        this.lTp = [];
        this.Jkp = new Map;
        this.tqp = new Map;
        this.iqp = new Map;
        this.rwg = 0;
        this.fOp = new Set
    }
    get KurotatoConfigId()
    {
        return this.Is0
    }
    OnInit(t)
    {
        t.CEp ? (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetActivityConfig(this.Id); this.Is0 = t?.Id ?? 0; this.ncg(); this.hcg(); this._Tp(); this.uTp()) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "Kurotato活动数据不存在")
    }
    PhraseEx(t)
    {
        t = t.CEp;
        t ? (this.UpdateLevelData(t.pEp); this.UpdateRoleData(t.vEp); this.UpdateKurotatoItemDataList(t.SEp); this.UpdateKurotatoWeaponDataList(t.yEp); this.rqp(t.MEp); this.oqp(t.EEp); this.COp(t.jif)) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "Kurotato活动数据不存在")
    }
    GetExDataFinishShowState()
    {
        var t, e, r, o;
        return !!this.IsUnLock() && ([t, e] = this.GetNormalRewardProgress(), [r, o] = this.GetLimitedTimeRewardProgress(), e <= t) && o <= r
    }
    GetExDataRedPointShowState()
    {
        return this.IsActHaveRedDot()
    }
    IsActHaveRedDot()
    {
        return this.IsNormalRewardViewHasRedDot() || this.IsLimitTimeRewardViewHasRedDot() || this.IsRoleHasRedDot() || this.IsKurotatoItemHasRedDot() || this.IsKurotatoWeaponHasRedDot() || this.IsStageEntranceRedDot(1) || this.IsStageEntranceRedDot(3) || this.IsScoreRewardHasRedDot()
    }
    ncg()
    {
        for (const r of ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelList())
        {
            var t = new KurotatoLevelData_1.KurotatoLevelData(r; this.Id);
            e = (this.sTp.set(r.Id, t), r.LevelGroup);
            this.aTp.has(e) || this.aTp.set(e, []);
            this.aTp.get(e).push(t)
        }
        for (const o of this.aTp.values()) o.sort((t, e) => t.SortId - e.SortId)
    }
    GetKurotatoLevelData(t)
    {
        var e = this.sTp.get(t);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoLevelData失败", ["id", t])
    }
    IsLevelUnLock(t)
    {
        t = this.GetKurotatoLevelData(t);
        return !!t && t.IsUnLock
    }
    IsLevelFinished(t)
    {
        t = this.GetKurotatoLevelData(t);
        return !!t && t.IsFinished
    }
    UpdateLevelData(t; e = !1)
    {
        for (const a of t)
        {
            var r;
            o = this.GetKurotatoLevelData(a.gG_);
            o && (o.IsUnLock = a.K6n; o.IsFinished = a.dMs; o.UnlockTime = MathUtils_1.MathUtils.LongToNumber(a.yzs), a.IEp && 0 < a.IEp.bEp.length && (o.HistoryWave = a.IEp.REp; o.HistoryRoleId = a.IEp.bEp[0]; o.HistoryKillNum = a.IEp.LEp); r = a.TEp ?? void 0; o.ArchivedData = r?.Q6n ? r : void 0)
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetLevelProgress()
    {
        let t = 0;
        for (const e of this.sTp.values()) e.IsFinished && t++;
        return [t;
this.sTp.size]
    }
    GetLevelProgressByLevelGroup(t)
    {
        let e = 0;
        var r = this.aTp.get(t);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoLevelData列表失败,LevelGroup下不存在关卡", ["LevelGroupId", t]), [0, 0];
        for (const o of r) o.IsFinished && e++;
        return [e, r.length]
    }
    GetLatestUnfinishedLevelId(t)
    {
        var e = this.aTp.get(t);
        if (!e || 0 === e.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoLevelData列表失败,LevelGroup下不存在关卡", ["LevelGroupId", t]), 0;
        for (const r of e)
            if (!r.IsFinished) return r.Id;
        return e[e.length - 1].Id
    }
    IsStageEntranceUnLock(t)
    {
        return 1 === t || !!(t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelGroupConfig(t)) && !(!(t = this.GetKurotatoLevelData(t.LevelId)) || !t.IsUnLock)
    }
    IsStageEntranceRedDot(t)
    {
        t = this.aTp.get(t);
        if (t && 0 !== t.length)
            for (const e of t)
                if (e.HasRedDot) return !0;
        return !1
    }
    GetCurrentEndlessModeWave()
    {
        var t = this.aTp.get(3);
        return t && 0 !== t.length ? t[0].HistoryWave : 0
    }
    GetEndlessLevelUnlockTime()
    {
        var t = this.aTp.get(3);
        return t && 0 !== t.length ? t[0].UnlockTime : 0
    }
    GetCurrentScoreLevelIcon(t)
    {
        for (const e of ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveLevelConfigList())
            if (e.WaveRange[0] <= t && t <= e.WaveRange[1]) return e.Icon;
        return ""
    }
    GetNextLevelId(e)
    {
        var t;
        r = this.GetKurotatoLevelData(e);
        return !r || !(r = this.aTp.get(r.LevelGroup)) || (t = r.findIndex(t => t.Id === e)) < 0 || t >= r.length - 1 ? 0 : r[t + 1].Id
    }
    hcg()
    {
        var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (const r of ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterListByActivityId(this.KurotatoConfigId))
        {
            var e = new KurotatoRoleData_1.KurotatoRoleData(r; this.Id);
            this.Avc.set(r.Id, e);
            this._cg(r.Type, t) && this.Vlo.push(e)
        }
        this.Vlo.sort((t, e) => t.SortId - e.SortId)
    }
    _cg(t, e)
    {
        return 0 === t || 1 === t && 1 === e || 2 === t && 0 === e
    }
    GetKurotatoRoleData(t)
    {
        var e = this.Avc.get(t);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoRoleData失败", ["id", t])
    }
    UpdateRoleData(t; e = !1)
    {
        for (const a of t)
        {
            var r;
            o = this.GetKurotatoRoleData(a.Q6n);
            o && (o.IsUnLock = a.K6n; o.HistoryWave = a.wEp; o.HistoryKillNum = a.UPv; r = a.TEp ?? void 0; o.ArchivedData = r?.Q6n ? r : void 0)
        }
        e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoRoleRedDot))
    }
    GetKurotatoRoleList()
    {
        return this.Vlo
    }
    GetKurotatoRoleListInLevel(o, a)
    {
        var t = this.Vlo.map(t => t.Id);
        return t.sort((t, e) =>
        {
            var r = o.includes(t);
            return r !== o.includes(e) || (r = a.includes(t)) !== a.includes(e) ? r ? -1 : 1 : (r = this.GetKurotatoRoleData(t); t = this.GetKurotatoRoleData(e), r.HasRoleSelectRedDot !== t.HasRoleSelectRedDot ? r.HasRoleSelectRedDot ? -1 : 1 : r.IsUnLock !== t.IsUnLock ? r.IsUnLock ? -1 : 1 : r.SortId - t.SortId)
        }), t
    }
    IsRoleHasRedDot()
    {
        for (const t of this.Avc.values())
            if (t.HasHandBookRedDot) return !0;
        return !1
    }
    ReadRoleRedDot()
    {
        if (this.IsRoleHasRedDot())
        {
            for (const t of this.Avc.values()) t.HasHandBookRedDot && t.ReadHandBookRedDot(!1);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoRoleRedDot)
        }
    }
    GetRoleUnlockNum()
    {
        let t = 0;
        for (const e of this.Vlo) e.IsUnLock && t++;
        return [t;
this.Vlo.length]
    }
    _Tp()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetKurotatoHandBookListByActivityIdAndType(this.KurotatoConfigId, 2);
        if (t)
            for (const o of t)
            {
                var e;
                r = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(o.Index);
                r ? (e = new KurotatoItemData_1.KurotatoItemData(r; this.Id); this.dgt.set(r.Id, e); this.qGe.push(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoItem配置失败", ["index", o.Index])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoHandbook道具列表失败", ["activityId";
this.Id])
    }
    UpdateKurotatoItemDataList(t; e = !1)
    {
        for (const r of t) this.UpdateKurotatoItemData(r);
        this.Ts0();
        this.hTp.length = 0, e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot))
    }
    UpdateKurotatoItemData(t)
    {
        t = this.GetKurotatoItemData(t);
        void 0 !== t && (t.IsUnLock = !0)
    }
    Ts0()
    {
        this.qGe.sort((t, e) => t.IsUnLock !== e.IsUnLock ? t.IsUnLock ? -1 : 1 : t.Quality !== e.Quality ? e.Quality - t.Quality : t.Id - e.Id)
    }
    GetKurotatoItemData(t)
    {
        return this.dgt.get(t)
    }
    GetItemUnlockNum()
    {
        let t = 0;
        for (const e of this.qGe) e.IsUnLock && t++;
        return [t;
this.qGe.length]
    }
    IsKurotatoItemHasRedDot()
    {
        for (const t of this.dgt.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    ReadKurotatoItemRedDot()
    {
        if (this.IsKurotatoItemHasRedDot())
        {
            for (const t of this.dgt.values()) t.ReadRedDot(!1);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot)
        }
    }
    GetKurotatoItemList()
    {
        if (!(0 < this.hTp.length))
            for (const e of this.qGe)
            {
                var t = {
                    Id: e.Id,
                    Type: 1,
                    IncId: 0,
                    Count: 0
                };
                this.hTp.push(t)
            }
        return this.hTp
    }
    uTp()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetKurotatoHandBookListByActivityIdAndType(this.KurotatoConfigId, 1);
        if (t)
            for (const o of t)
            {
                var e;
                r = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(o.Index);
                r ? (e = new KurotatoWeaponData_1.KurotatoWeaponData(r; this.Id); this.Lko.set(r.Id, e); this.Dki.push(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoWeapon配置失败", ["index", o.Index])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "获取KurotatoHandbook武器列表失败", ["activityId";
this.Id])
    }
    Rs0()
    {
        this.Dki.sort((t, e) => t.IsUnLock !== e.IsUnLock ? t.IsUnLock ? -1 : 1 : t.Quality !== e.Quality ? e.Quality - t.Quality : t.Id - e.Id)
    }
    UpdateKurotatoWeaponDataList(t; e = !1)
    {
        for (const r of t) this.UpdateKurotatoWeaponData(r);
        this.Rs0();
        this.lTp.length = 0, e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot))
    }
    UpdateKurotatoWeaponData(t)
    {
        t = this.GetKurotatoWeaponData(t);
        void 0 !== t && (t.IsUnLock = !0)
    }
    GetKurotatoWeaponData(t)
    {
        return this.Lko.get(t)
    }
    GetWeaponUnlockNum()
    {
        let t = 0;
        for (const e of this.Dki) e.IsUnLock && t++;
        return [t;
this.Dki.length]
    }
    IsKurotatoWeaponHasRedDot()
    {
        for (const t of this.Lko.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    ReadKurotatoWeaponRedDot()
    {
        if (this.IsKurotatoWeaponHasRedDot())
        {
            for (const t of this.Lko.values()) t.ReadRedDot(!1);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot)
        }
    }
    GetKurotatoWeaponList()
    {
        if (!(0 < this.lTp.length))
            for (const e of this.Dki)
            {
                var t = {
                    Id: e.Id,
                    Type: 0,
                    IncId: 0,
                    Count: 0
                };
                this.lTp.push(t)
            }
        return this.lTp
    }
    rqp(t)
    {
        this.Jkp.clear();
        for (const r of t)
        {
            var e = new KurotatoRewardData_1.KurotatoNormalRewardItemData(r.s5n, r.lMs, r.j6n, Number(r.H6n));
            this.Jkp.set(r.s5n, e)
        }
    }
    oqp(t)
    {
        this.tqp.clear();
        this.iqp.clear();
        for (const o of t)
        {
            var e = new KurotatoRewardData_1.KurotatoLimitedTimeRewardItemData(o.s5n, o.lMs, o.j6n, Number(o.H6n));
            r = (this.tqp.set(o.s5n, e); e.GetTabId());
            this.iqp.has(r) || this.iqp.set(r, []);
            this.iqp.get(r).push(e)
        }
    }
    UpdateNormalRewardData(t)
    {
        for (const r of t)
        {
            var e = this.Jkp.get(r.s5n);
            e && e.Refresh(r)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoNormalRewardData), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateLimitTimeRewardData(t)
    {
        for (const r of t)
        {
            var e = this.tqp.get(r.s5n);
            e && e.Refresh(r)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    SetNormalRewardReceived(t)
    {
        for (const r of t)
        {
            var e = this.Jkp.get(r);
            e && (e.Status = 2)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoNormalRewardData), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    SetLimitTimeRewardReceived(t)
    {
        for (const r of t)
        {
            var e = this.tqp.get(r);
            e && (e.Status = 2)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsNormalRewardViewHasRedDot()
    {
        for (const t of this.Jkp.values())
            if (1 === t.Status) return !0;
        return !1
    }
    GetNormalRewardData(t)
    {
        return this.Jkp.get(t)
    }
    GetNormalRewardDataList()
    {
        return [...this.Jkp.values()]
    }
    GetNormalRewardCanClaimableIdList()
    {
        var t = [];
        for (const e of this.Jkp.values()) 1 === e.Status && t.push(e.Id);
        return t
    }
    GetNormalRewardProgress()
    {
        let t = 0;
        var e = this.Jkp.size;
        for (const r of this.Jkp.values()) 2 === r.Status && t++;
        return [t, e]
    }
    GetCurrentMilestone()
    {
        var t;
        return 0 === this.rwg && (t = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig(); this.rwg = t?.ScoreItem ?? 0), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.rwg)
    }
    COp(t)
    {
        if (this.fOp.clear(), t)
            for (const e of t) this.fOp.add(e)
    }
    SetScoreRewardReceived(t)
    {
        for (const e of t) this.fOp.add(e);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsScoreRewardCanReceived(t)
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetKurotatoScoreAwardConfigById(t);
        return !!e && this.GetCurrentMilestone() >= e.Score && !this.IsScoreRewardReceived(t)
    }
    IsScoreRewardReceived(t)
    {
        return this.fOp.has(t)
    }
    GetCanClaimedScoreRewardList()
    {
        var t = [];
        for (const e of ConfigManager_1.ConfigManager.KurotatoConfig.GetAllKurotatoScoreAwardConfig()) this.IsScoreRewardCanReceived(e.Id) && t.push(e.Id);
        return t
    }
    IsScoreRewardHasRedDot()
    {
        for (const t of ConfigManager_1.ConfigManager.KurotatoConfig.GetAllKurotatoScoreAwardConfig())
            if (this.IsScoreRewardCanReceived(t.Id)) return !0;
        return !1
    }
    GetLastNotTakenScoreRewardIndex()
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllKurotatoScoreAwardConfig();
        for (let t = e.length - 1; 0 <= t; t--)
            if (this.IsScoreRewardCanReceived(e[t].Id)) return t + 1;
        return 0
    }
    IsLimitTimeRewardViewHasRedDot()
    {
        for (const t of this.tqp.values())
            if (1 === t.Status) return !0;
        return !1
    }
    GetLimitedTimeTaskListByTabId(t)
    {
        return this.iqp.has(t) ? [...this.iqp.get(t)] : []
    }
    GetLimitedTimeTaskCanClaimableIdListByTabId(t)
    {
        if (!this.iqp.has(t)) return [];
        var e = [];
        for (const r of this.iqp.get(t)) 1 === r.Status && e.push(r.Id);
        return e
    }
    IsLimitedTimeTaskTabHasAnyClaimable(t)
    {
        return !(!this.iqp.has(t) || this.iqp.get(t).length <= 0) && this.iqp.get(t).some(t => 1 === t.Status)
    }
    GetLimitedTimeTaskRewardTaskData(t)
    {
        return this.tqp.get(t)
    }
    GetLimitedTimeRewardProgress()
    {
        let t = 0;
        var e = this.tqp.size;
        for (const r of this.tqp.values()) 2 === r.Status && t++;
        return [t, e]
    }
    GetLimitedTimeTabRewardProgress(t)
    {
        t = this.iqp.get(t);
        if (!t) return [0, 0];
        let e = 0;
        var r = t.length;
        for (const o of t) 2 === o.Status && e++;
        return [e, r]
    }
}
exports.KurotatoActivityData = KurotatoActivityData;
//# sourceMappingURL=KurotatoActivityData.js.map
