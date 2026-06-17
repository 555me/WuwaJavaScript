"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomManagerConfigFetterData = exports.PhantomManagerConfigData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CalabashDefine_1 = require("../../../Calabash/CalabashDefine");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
class PhantomManagerConfigData
{

    constructor()
    {

        this.FetterMap = new Map;
        this.IsUsingMap = new Map;
        this.SelfPhantomConfigCode = "";
        this.PhantomSelfConfigNeedUpdate = !1;
        this.DownFiveStarSwitch = !1;
        this.ConfirmBoxLoginSet = new Set;
        this.ConfigViewEditCloseSelect = 0;
        this.ConfigViewShareUpdateSelect = 0;
        this.LastSharedCheckTime = 0;
        this.RecommendAllDiscardMap = new Map
    }
    UpdateFetterMap(t)
    {

        var r = new Set;
        for (const a of t)
        {

            var e;
            o = a.Vzg;
            r.add(o);
            this.FetterMap.has(o) || (e = new PhantomManagerConfigFetterData(o); this.FetterMap.set(o, e));
            this.UpdateFetterUsing(a.Vzg, a.Sps);
            this.FetterMap.get(o).UpdateMainPropMap(a.Hzg)
        }
        for (const [i, t] of this.FetterMap) r.has(i) || (this.UpdateFetterUsing(i, !1), t.UpdateMainPropMap([]))
    }
    CacheShareFetterMap(t)
    {

        var r = new Set;
        for (const a of t)
        {

            var e;
            o = a.Vzg;
            r.add(o);
            this.FetterMap.has(o) || (e = new PhantomManagerConfigFetterData(o); this.FetterMap.set(o, e));
            this.FetterMap.get(o).CacheSharePropMap(a.Hzg)
        }
        for (const [i, t] of this.FetterMap) r.has(i) || t.CacheSharePropMap([])
    }
    UpdateFetterUsing(t, r)
    {

        this.IsUsingMap.set(t, r)
    }
    CheckHasInited()
    {

        return 0 < this.FetterMap.size
    }
    GetPropCurrentState(t)
    {

        var r = t.FetterId;
        r = this.FetterMap.get(r);
        return r ? r.GetPropCurrentState(t) : 0
    }
    SetPropCurrentState(t, r, e)
    {

        var o = t.FetterId;
        this.FetterMap.has(o) || this.FetterMap.set(o, new PhantomManagerConfigFetterData(o));
        this.FetterMap.get(o).SetPropState(t, r, e)
    }
    DoCacheDataUpdate(t)
    {

        for (var [, r] of this.FetterMap) r.DoCacheDataUpdate(t)
    }
    GetCacheStateProto()
    {

        var t;
        r = new Protocol_1.Aki.Protocol.eZg;
        let e = !1;
        for ([, t] of this.FetterMap)
        {

            var [o, a] = t.GetCacheProtoData();
            e = e || o, 0 !== a.Hzg.length && r.jzg.push(a)
        }
        if (e) return r
    }
    ResetFetterConfig(t)
    {

        t = this.FetterMap.get(t);
        t && t.ResetFetterConfig()
    }
    CheckEditFetterConfigRecommendDirty(t)
    {

        return this.FetterMap.has(t) || this.FetterMap.set(t, new PhantomManagerConfigFetterData(t));
        this.FetterMap.get(t).GetEditFetterConfigRecommendDirty()
    }
    SetFetterConfigRecommend(t)
    {

        return this.FetterMap.has(t) || this.FetterMap.set(t, new PhantomManagerConfigFetterData(t));
        this.FetterMap.get(t).SetFetterConfigRecommend()
    }
    GetFetterConfigIsOpen(t)
    {

        return this.IsUsingMap.get(t) ?? !1
    }
    async ResetAllFetterOpen(t)
    {

        var r = [];
        for (const o of ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterGroupList()) r.push(o.Id);
        if (t)
        {

            const e = await ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanSaveUsePlan(!0, new Set);
            return this.DoLogReport(r), e
        }
        t = Array.from(this.IsUsingMap.keys());
        const e = ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanSetPlanStatus(t, !1);
        return this.DoLogReport(r), e
    }
    CheckDirty()
    {

        let t = !1;
        for (var [, r] of this.FetterMap)
        {

            var [r] = r.GetCacheProtoData();
            t = t || r
        }
        return t
    }
    GetPhantomPlanMatchApplyData()
    {

        var t = {

            DiscardList: [],
            LockList: []
        };
        for (const a of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList())
        {

            var r = a.GetUniqueId();
            r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r);
            e = !!this.DownFiveStarSwitch && r.GetQuality() < CalabashDefine_1.VISION_REFINE_FILTER_QUALITY;
            o = a.GetFetterGroupConfig().Id;
            r.GetVisionNoCultivated() && !e && this.IsUsingMap.get(o) && (e = r.GetMainPropShowAttributeList(1)[0].Id; o = {

                FetterId: o,
                Cost: r.GetCost(),
                MainPropId: e,
                IsEdit: !0
            }, 2 !== (r = this.GetPropCurrentState(o)) || a.GetIsDeprecated() ? 1 !== r || a.GetIsLock() || t.LockList.push(a) : t.DiscardList.push(a))
        }
        return t
    }
    async DoApplyOpera(t)
    {

        var r = [];
        for (const o of t.DiscardList) r.push(o.GetUniqueId());
        var e = [];
        for (const a of t.LockList) e.push(a.GetUniqueId());
        return await ControllerHolder_1.ControllerHolder.InventoryController.RequestPhBaPlanBatchOper(e, r)
    }
    GetPhantomSmartDiscardUserPlan()
    {

        var t, r, e;
        o = [];
        for (const a of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList()) a.GetIsLock() || (t = a.GetUniqueId(); t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t); e = a.GetFetterGroupConfig().Id; this.IsUsingMap.get(e) && this.MSC(t) && (r = t.GetMainPropShowAttributeList(1)[0].Id; e = {

            FetterId: e,
            Cost: t.GetCost(),
            MainPropId: r,
            IsEdit: !0
        }, 2 !== this.GetPropCurrentState(e) || a.GetIsDeprecated() || o.push(a)));
        return o
    }
    GetPhantomSmartDiscardRecommendPlan()
    {

        var t, r, e;
        o = [];
        if (0 === this.RecommendAllDiscardMap.size)
            for (const a of ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerPlanAll()) 0 !== a.DiscardGroup.length && (this.RecommendAllDiscardMap.has(a.FetterId) || this.RecommendAllDiscardMap.set(a.FetterId, new Map); this.RecommendAllDiscardMap.get(a.FetterId).set(a.Cost, new Set(a.DiscardGroup)));
        for (const i of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList()) i.GetIsLock() || (e = i.GetUniqueId(); e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(e); t = i.GetFetterGroupConfig().Id; this.MSC(e) && (r = e.GetCost(); this.RecommendAllDiscardMap.has(t)) && this.RecommendAllDiscardMap.get(t).has(r) && (e = e.GetMainPropShowAttributeList(1)[0].Id; this.RecommendAllDiscardMap.get(t).get(r).has(e)) && o.push(i));
        return o
    }
    DoLogReport(t; r = !1)
    {

        for (const a of t)
        {

            var e = new LogReportDefine_1.PhantomDiscardLockPlanReport;
            o = this.FetterMap.get(a);
            e.i_suit_id = a;
            e.i_success = this.IsUsingMap.get(a) ? 1 : 0;
            e.i_type = !o || o.GetEditFetterConfigRecommendDirty() ? 0 : 1;
            e.i_if_finish = r ? 1 : 0, o && (e.o_setting_plan = o.GetLogReport()), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
        }
    }
    MSC(t)
    {

        return !!t.GetVisionNoCultivated() && !t.GetIsDeprecated() && !ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(t.GetUniqueId())
    }
}
exports.PhantomManagerConfigData = PhantomManagerConfigData;
class PhantomManagerConfigFetterData
{

    constructor(t)
    {

        this.FetterId = t;
        this.CostMap = new Map
    }
    UpdateMainPropMap(t)
    {

        var r, e;
        o = new Set;
        for (const a of t) o.add(a.Fzg);
        this.TryInitCost(a.Fzg);
        this.CostMap.get(a.Fzg).UpdateMainProp(a.Nzg);
        for ([r, e] of this.CostMap) o.has(r) || e.UpdateMainProp([])
    }
    CacheSharePropMap(t)
    {

        var r, e;
        o = new Set;
        for (const a of t) o.add(a.Fzg);
        this.TryInitCost(a.Fzg);
        this.CostMap.get(a.Fzg).CacheShareProp(a.Nzg);
        for ([r, e] of this.CostMap) o.has(r) || e.CacheShareProp([])
    }
    TryInitCost(t)
    {

        this.CostMap.has(t) || this.CostMap.set(t, new PhantomManagerConfigCostGroupData(this.FetterId, t))
    }
    GetPropCurrentState(t)
    {

        var r = this.CostMap.get(t.Cost);
        return r ? r.GetPropCurrentState(t.MainPropId) : 0
    }
    SetPropState(t, r, e)
    {

        this.TryInitCost(t.Cost);
        this.CostMap.get(t.Cost).SetPropState(t.MainPropId, r, e)
    }
    DoCacheDataUpdate(t)
    {

        for (var [, r] of this.CostMap) r.DoCacheDataUpdate(t)
    }
    GetCacheProtoData()
    {

        var t, r;
        e = new Protocol_1.Aki.Protocol.Zzg;
        e.Vzg = this.FetterId;
        let o = !1;
        for ([t, r] of this.CostMap)
        {

            var a = new Protocol_1.Aki.Protocol.zzg,
                [i, n] = (a.Fzg = t; r.GetCacheProtoData());
            o = o || i, 0 !== n.length && (a.Nzg = n, e.Hzg.push(a))
        }
        return [o, e]
    }
    ResetFetterConfig()
    {

        for (var [, t] of this.CostMap) t.ResetConfig()
    }
    GetEditFetterConfigRecommendDirty()
    {

        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerPlanByFetterId(this.FetterId);
        if (this.CostMap.size !== t.length) return !0;
        var r = new Set;
        for (const e of t)
        {

            if (!this.CostMap.has(e.Cost)) return !0;
            if (r.add(e.Cost); this.CostMap.get(e.Cost).GetRecommendDirty(e)) return !0
        }
        for (const o of Array.from(this.CostMap.keys()))
            if (!r.has(o)) return !0;
        return !1
    }
    SetFetterConfigRecommend()
    {

        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomManagerPlanByFetterId(this.FetterId);
        let r = !1;
        var e = new Set;
        for (const a of t)
        {

            this.CostMap.has(a.Cost) || this.CostMap.set(a.Cost, new PhantomManagerConfigCostGroupData(this.FetterId, a.Cost)), e.add(a.Cost);
            var o = this.CostMap.get(a.Cost);
            r = o.CacheRecommend(a) || r
        }
        for (const i of Array.from(this.CostMap.keys())) e.has(i) || this.CostMap.delete(i);
        return r
    }
    GetLogReport()
    {

        if (0 !== this.CostMap.size)
        {

            let t = [];
            for (var [, r] of this.CostMap)
            {

                r = r.GetLogReport();
                t = t.concat(r)
            }
            return 0 < t.length ? t : void 0
        }
    }
}
exports.PhantomManagerConfigFetterData = PhantomManagerConfigFetterData;
class PhantomManagerConfigCostGroupData
{

    constructor(t, r)
    {

        this.FetterId = t;
        this.Cost = r;
        this.MainPropMap = new Map;
        this.CachePropMap = new Map
    }
    UpdateMainProp(t)
    {

        var r;
        e = new Set;
        for (const a of t)
        {

            var o = a.E6n;
            e.add(o);
            this.MainPropMap.set(o, a.Gzg)
        }
        for ([r] of this.MainPropMap) e.has(r) || this.MainPropMap.delete(r)
    }
    CacheShareProp(t)
    {

        var r;
        e = new Set;
        for (const a of t)
        {

            var o = a.E6n;
            e.add(o);
            this.CachePropMap.set(o, a.Gzg)
        }
        for ([r] of this.MainPropMap) e.has(r) || this.CachePropMap.set(r, 0)
    }
    SetPropState(t, r, e)
    {

        (e ? this.CachePropMap : this.MainPropMap).set(t, r)
    }
    DoCacheDataUpdate(t)
    {

        if (t)
            for (var [r, e] of this.CachePropMap) this.MainPropMap.set(r, e);
        this.CachePropMap.clear()
    }
    GetCacheProtoData()
    {

        var t, r, e, o, a;
        i = [];
        let n = !1;
        for ([t, r] of this.MainPropMap) this.CachePropMap.has(t) || 0 === r || ((e = new Protocol_1.Aki.Protocol.Yzg).E6n = t; e.Gzg = r, i.push(e));
        for ([o, a] of this.CachePropMap)
        {

            (!this.MainPropMap.has(o) && 0 !== a || this.MainPropMap.has(o) && this.MainPropMap.get(o) !== a) && (n = !0);
            var s = new Protocol_1.Aki.Protocol.Yzg;
            s.E6n = o;
            s.Gzg = a, i.push(s)
        }
        return [n, i]
    }
    ResetConfig()
    {

        this.CachePropMap.clear();
        for (var [t, r] of this.MainPropMap) 0 !== r && this.CachePropMap.set(t, 0)
    }
    GetPropCurrentState(t)
    {

        return this.CachePropMap.has(t) ? this.CachePropMap.get(t) : this.MainPropMap.get(t) ?? 0
    }
    GetRecommendDirty(t)
    {

        for (const i of t.DiscardGroup)
            if (2 !== this.GetPropCurrentState(i)) return !0;
        for (const n of t.LockGroup)
            if (1 !== this.GetPropCurrentState(n)) return !0;
        for (var [r, e] of this.MainPropMap)
            if (!t.DiscardGroup.includes(r) && !t.LockGroup.includes(r) && 0 !== e) return !0;
        for (var [o, a] of this.CachePropMap)
            if (!t.DiscardGroup.includes(o) && !t.LockGroup.includes(o) && 0 !== a) return !0;
        return !1
    }
    CacheRecommend(t)
    {

        this.CachePropMap.clear();
        for (var [r, e] of this.MainPropMap) t.DiscardGroup.includes(r) || t.LockGroup.includes(r) || 0 === e || this.CachePropMap.set(r, 0);
        for (const o of t.DiscardGroup) this.MainPropMap.has(o) && 2 === this.MainPropMap.get(o) || this.CachePropMap.set(o, 2);
        for (const a of t.LockGroup) this.MainPropMap.has(a) && 1 === this.MainPropMap.get(a) || this.CachePropMap.set(a, 1);
        return 0 < this.CachePropMap.size
    }
    GetLogReport()
    {

        var t, r;
        e = new LogReportDefine_1.PhantomDiscardPlanPlanLogData;
        o = new LogReportDefine_1.PhantomDiscardPlanPlanLogData;
        e.i_cost = this.Cost;
        e.i_type = 1;
        o.i_cost = this.Cost;
        o.i_type = 0;
        for ([t, r] of this.MainPropMap) 1 === r ? e.s_setting.push(t) : 2 === r && o.s_setting.push(t);
        var a = [];
        return 0 < e.s_setting.length && a.push(e), 0 < o.s_setting.length && a.push(o), a
    }
}
//# sourceMappingURL=PhantomManagerConfigData.js.map
