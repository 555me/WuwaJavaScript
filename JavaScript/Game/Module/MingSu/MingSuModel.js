"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MingSuModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    DragonPoolAll_1 = require("../../../Core/Define/ConfigQuery/DragonPoolAll"),
    ItemInfoById_1 = require("../../../Core/Define/ConfigQuery/ItemInfoById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    DarkCoastDeliveryData_1 = require("./DarkCoastDeliveryData"),
    MingSuDefine_1 = require("./MingSuDefine"),
    MingSuInstance_1 = require("./MingSuInstance");
class MingSuModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.wbi = new Map, this.U$C = new Set, this.Bbi = void 0, this.bbi = 0, this
            .UpgradeFlow = void 0, this.CurrentPreviewLevel = 0, this.qAr = 0, this
            .CurrentInteractCreatureDataLongId = void 0, this.nHf = new Set, this.qbi = 0, this.qdi = (e,
            t) => {
                var r, o;
                this.nHf.has(e) && (e = ConfigManager_1.ConfigManager.CollectItemConfig
                        .GetDragonPoolConfigByCoreId(e)) && e.CanLevelUpTips && e.CanLevelUpTips.length ===
                    MingSuDefine_1.PLOTPARAM_NUM && this.VGf(e.Id) && (r = e.CanLevelUpTips[0], o = Number(e
                            .CanLevelUpTips[1]), e = Number(e.CanLevelUpTips[2]), ControllerHolder_1
                        .ControllerHolder.FlowController.StartFlow(r, o, e))
            }, this.DSe = (e, t) => {
                var r, o, n, i = ConfigManager_1.ConfigManager.CollectItemConfig.GetAllDragonPoolConfigList();
                if (i)
                    for (const a of i) a.QuestId !== e || !(n = a.PlotStateList) || n.length <= t || 0 === (n =
                            n[t]) || void 0 === n || !(n = ConfigManager_1.ConfigManager.CollectItemConfig
                            .GetMingSuPlotConfigById(n)) || !n.CanLevelUpTips || n.CanLevelUpTips.length <
                        MingSuDefine_1.PLOTPARAM_NUM || (r = n.CanLevelUpTips[0], o = Number(n.CanLevelUpTips[
                                1]), n = Number(n.CanLevelUpTips[2]), ControllerHolder_1.ControllerHolder
                            .FlowController.StartFlow(r, o, n))
            }
    }
    OnInit() {
        return this.InitData(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnQuestStateChange, this.DSe), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this.DSe), !0
    }
    InitData() {
        this.cD0(), this.dD0(), this.mD0()
    }
    IsIdInDragonPoolCompositeRewardIdSet(e) {
        return this.U$C.has(e)
    }
    SetCurrentDragonPoolId(e) {
        this.bbi = e
    }
    GetCurrentDragonPoolId() {
        return this.bbi
    }
    SetCollectItemConfigId(e) {
        this.qAr = e
    }
    GetCollectItemConfigId() {
        return this.qAr
    }
    RefreshDragonPoolActiveStatus(e, t) {
        e = this.wbi.get(e);
        e && e.SetDragonPoolState(t)
    }
    RefreshDragonPoolDropItems(e) {
        var t = this.wbi.get(e.k7n);
        void 0 !== t && t.SetDropItemList(e.XSs)
    }
    RefreshDarkCoastGuardInfo(e, t, r) {
        e = this.wbi.get(e);
        void 0 !== e && e.RefreshLevelDataState(t, r)
    }
    RefreshDragonPoolLevel(e, t) {
        e = this.wbi.get(e);
        e && e.SetDragonPoolLevel(t)
    }
    RefreshDragonPoolHadCoreCount(e, t) {
        e = this.wbi.get(e);
        e && e.SetHadCoreCount(t)
    }
    RefreshDragonPoolLevelGains(e, t) {
        e = this.wbi.get(e);
        e && e.SetLevelGainList(t)
    }
    UpdateDragonPoolInfoMap(e) {
        for (const t of e) this.DoUpdateDragonPoolInfoMap(t)
    }
    DoUpdateDragonPoolInfoMap(e) {
        this.RefreshDragonPoolActiveStatus(e.k7n, e.HE_), this.RefreshDragonPoolLevel(e.k7n, e.F6n), this
            .RefreshDragonPoolHadCoreCount(e.k7n, e.KSs)
    }
    cD0() {
        var e = DragonPoolAll_1.configDragonPoolAll.GetConfigList();
        if (e)
            for (const r of e) {
                var t = this.gD0(r.Id);
                this.wbi.set(r.Id, t)
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("MingSuTi", 58, "龙池配置读取失败", [
                "dragonPoolConfigList", e
            ])
    }
    dD0() {
        var e = ConfigManager_1.ConfigManager.CollectItemConfig.GetIsDragonPoolCompositeRewardIdList();
        if (void 0 !== e)
            for (const t of e) this.U$C.add(t)
    }
    mD0() {
        var e = ConfigManager_1.ConfigManager.CollectItemConfig.GetAllDragonPoolConfigList();
        if (void 0 !== e)
            for (const t of e) this.nHf.add(t.CoreId)
    }
    gD0(e) {
        return new(e === MingSuDefine_1.DARK_COAST_POOL_CONFIG_ID ? DarkCoastDeliveryData_1
            .DarkCoastDeliveryData : MingSuInstance_1.MingSuInstance)(e)
    }
    GetDragonPoolInstanceById(e) {
        return this.wbi.get(e)
    }
    GetTargetDragonPoolLevelById(e) {
        e = this.GetDragonPoolInstanceById(e);
        return e ? e.GetDragonPoolLevel() : 0
    }
    GetTargetDragonPoolMaxLevelById(e) {
        e = this.GetDragonPoolInstanceById(e);
        return e ? e.GetDragonPoolMaxLevel() : 0
    }
    GetTargetDragonPoolCoreCountById(e) {
        e = this.GetDragonPoolInstanceById(e);
        return e ? e.GetHadCoreCount() : 0
    }
    GetTargetDragonPoolLevelNeedCoreById(e, t) {
        e = this.GetDragonPoolInstanceById(e);
        return e ? e.GetNeedCoreCount(t) : 0
    }
    GetTargetDragonPoolLevelRewardById(e, t) {
        e = this.GetDragonPoolInstanceById(e);
        if (e) {
            e = e.GetDropItemList();
            if (e && e.length > t) {
                e = e[t].bMs;
                if (!e) return;
                var r = new Array;
                for (const n of e) {
                    var o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(n.L8n);
                    o && r.push({
                        ItemInfo: o,
                        Count: n.n9n
                    })
                }
                return r
            }
        }
    }
    GetTargetDragonPoolLevelRewardByIdEx(e, t) {
        e = this.GetDragonPoolInstanceById(e);
        if (e) {
            e = e.GetDropItemList();
            if (e && e.length > t) {
                e = e[t].bMs;
                if (!e) return;
                var r = new Array;
                for (const o of e) r.push([{
                    ItemId: o.L8n,
                    IncId: 0
                }, o.n9n]);
                return r
            }
        }
    }
    GetTargetDragonPoolCoreById(e) {
        e = this.GetDragonPoolInstanceById(e);
        return e ? e.GetCoreId() : 0
    }
    GetTargetDragonPoolActiveById(e) {
        e = this.GetDragonPoolInstanceById(e);
        return e ? e.GetDragonPoolState() : 0
    }
    GetItemCount(e) {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)
    }
    GetItemInfoById(e) {
        return ItemInfoById_1.configItemInfoById.GetConfig(e)
    }
    GetDarkCoastDeliveryDataByLevelPlayId(t) {
        return this.GetDragonPoolInstanceById(MingSuDefine_1.DARK_COAST_POOL_CONFIG_ID)
            .GetLevelDataList()
            .find(e => e.Config.LevelPlayId === t)
    }
    CheckUp(e) {
        let t = this.GetTargetDragonPoolLevelById(e);
        var r = this.GetDragonPoolInstanceById(e)
            .GetGoalList(),
            o = this.GetTargetDragonPoolMaxLevelById(e),
            n = this.GetTargetDragonPoolCoreCountById(e);
        let i = 0;
        for (; t < o; t++) {
            var a = r[t];
            i += a
        }
        i -= n;
        var n = this.GetTargetDragonPoolCoreById(e),
            e = this.GetItemCount(n),
            n = this.GetItemInfoById(n);
        return 0 !== e && (n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n.Name), this.Gbi({
            UseCoreCount: e >= i ? i : e,
            CoreName: n ?? ""
        }), !0)
    }
    CanLevelUp(e) {
        var t = this.GetTargetDragonPoolLevelById(e),
            e = this.GetDragonPoolInstanceById(e);
        return !!e && e.GetNeedCoreCount(t) <= e.GetHadCoreCount() + this.GetItemCount(e.GetCoreId())
    }
    GetCanUpPoolId() {
        let e = 0;
        for (var [t, r] of this.wbi) {
            var o = r.GetDragonPoolLevel(),
                o = r.GetNeedCoreCount(o) - r.GetHadCoreCount(),
                r = this.GetTargetDragonPoolCoreById(t);
            if (o <= this.GetItemCount(r)) {
                e = t;
                break
            }
        }
        return e
    }
    Gbi(e) {
        var t = [];
        t.push(e.CoreName, e.UseCoreCount.toString()), this.Bbi = new ConfirmBoxDefine_1.ConfirmBoxDataNew(9),
            this.Bbi.SetTextArgs(...t)
    }
    GetUpData() {
        return this.Bbi
    }
    set MingSuLastLevel(e) {
        this.qbi = e
    }
    get MingSuLastLevel() {
        return this.qbi
    }
    VGf(t) {
        var e = this.GetDragonPoolInstanceById(t),
            r = e.GetGoalList(),
            o = this.GetTargetDragonPoolCoreCountById(t) + this.GetItemCount(e.GetCoreId()),
            n = this.GetTargetDragonPoolMaxLevelById(t);
        let i = 0;
        for (let e = this.GetTargetDragonPoolLevelById(t); e < n; e++) {
            var a = r[e];
            if (o === (i += a)) return !0
        }
        return !1
    }
}
exports.MingSuModel = MingSuModel;
//# sourceMappingURL=MingSuModel.js.map
