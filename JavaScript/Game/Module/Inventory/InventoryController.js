"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InventoryController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../Item/Data/ItemDefines"),
    SpecialItemController_1 = require("../Item/SpecialItem/SpecialItemController"),
    ItemHintController_1 = require("../ItemHint/ItemHintController"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    InventoryDefine_1 = require("./InventoryDefine"),
    ItemUseLogic_1 = require("./ItemUseLogic"),
    VISION_CATCH_REASON = 19e3,
    GACHA_REASON = 14e3;
class InventoryController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange, this.lEa), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange, this.lEa), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(24813, InventoryController.Tci), Net_1.Net.Register(26789, InventoryController.Lci),
            Net_1.Net.Register(20423, InventoryController.Dci), Net_1.Net.Register(25155, InventoryController
                .Rci), Net_1.Net.Register(24973, InventoryController.Uci), Net_1.Net.Register(27763,
                InventoryController.Aci), Net_1.Net.Register(22371, InventoryController.Pci), Net_1.Net
            .Register(17170, InventoryController.xci), Net_1.Net.Register(28197, InventoryController.wci), Net_1
            .Net.Register(25953, InventoryController.Bci), Net_1.Net.Register(15945, InventoryController.bci),
            Net_1.Net.Register(27174, InventoryController.qci), Net_1.Net.Register(27971, InventoryController
                .WQc)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(24813), Net_1.Net.UnRegister(26789), Net_1.Net.UnRegister(20423), Net_1.Net
            .UnRegister(25155), Net_1.Net.UnRegister(24973), Net_1.Net.UnRegister(27763), Net_1.Net.UnRegister(
                22371), Net_1.Net.UnRegister(17170), Net_1.Net.UnRegister(28197), Net_1.Net.UnRegister(25953),
            Net_1.Net.UnRegister(15945), Net_1.Net.UnRegister(27174), Net_1.Net.UnRegister(27971)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("InventoryView", InventoryController.iVe,
            "InventoryController.CanOpenView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("InventoryView", InventoryController.iVe)
    }
    static ItemLockRequest(t, o) {
        if (!(t <= 0)) {
            var e = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t);
            if (e && e.CanLock()) {
                var n = new Protocol_1.Aki.Protocol.hns;
                n.b9n = e.GetUniqueId(), n.q9n = o ? 1 : 2, ModelManager_1.ModelManager.InventoryModel
                    .SetCurrentLockItemUniqueId(t);
                const r = e.GetIsDeprecated();
                Net_1.Net.Call(29074, n, e => {
                    e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 19115) : (o ? r ?
                            ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                                "EchoAbandonToLock") : ScrollingTipsController_1.ScrollingTipsController
                            .ShowTipsById("ItemLockSuccess") : ScrollingTipsController_1
                            .ScrollingTipsController.ShowTipsById("ItemUnlockSuccess"), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.OnItemLock, t, o))
                })
            }
        }
    }
    static ItemDeprecateRequest(e, t) {
        if (!(e <= 0)) {
            var o = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(e);
            if (o && o.CanDeprecate()) {
                var n = new Protocol_1.Aki.Protocol.jm_;
                n.b9n = e, n.q9n = t ? 1 : 2;
                const r = o.GetIsLock();
                Net_1.Net.Call(29312, n, e => {
                    e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 20639) : t ? r ?
                        ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                            "EchoLockToAbandon") : ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsById("EchoAbandonSuccess") : ScrollingTipsController_1
                        .ScrollingTipsController.ShowTipsById("EchoAbandonRelease")
                })
            }
        }
    }
    static RequestItemUse(o, n) {
        const r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(o);
        if (r.SpecialItem) {
            var e = r.Parameters.get(ItemDefines_1.EItemFunctionType.UseExploreSkill);
            if (e)
                if ((ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity.GetComponent(45))
                    ?.IsSkillInCd(e)) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 17,
                    "特殊道具对应的技能处于CD中", ["skillId", e], ["configId", o]))
        }
        r.SpecialItem && !SpecialItemController_1.SpecialItemController.AllowReqUseSpecialItem(o) ? (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Inventory", 39, "试图请求使用的特殊道具被禁用", ["configId", o]),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemNotAllow)) : ((e =
                new Protocol_1.Aki.Protocol._ns)
            .L8n = o, e.m9n = n, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37,
                "5207_客户端请求使用物品:massage", ["massage", e]), Net_1.Net.Call(22120, e, e => {
                var t;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "5208_服务端返回使用道具结果:massage", [
                        "massage", e
                    ]), e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29496) : r.SpecialItem && r &&
                    0 === r.Parameters.size ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSpecialItemUse, o, n) : (EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnItemUse, o, n), 0 < (e = Array.from(r.Parameters.entries()))
                        .length && ([e, t] = e[0], ItemUseLogic_1.ItemUseLogic.ParametersItemUse(o, n,
                            e, t)))
            }))
    }
    static NormalItemRequest() {
        var e = new Protocol_1.Aki.Protocol.gns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemRequest 获取所有普通道具请求"), Net_1.Net
            .Call(16394, Protocol_1.Aki.Protocol.gns.create(e), this.Gci)
    }
    static ValidTimeItemRequest() {
        var e = new Protocol_1.Aki.Protocol.qns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemRequest 获取所有特殊限时道具请求"), Net_1
            .Net.Call(25013, Protocol_1.Aki.Protocol.gns.create(e), this.Nci)
    }
    static WeaponItemRequest() {
        var e = new Protocol_1.Aki.Protocol.Sns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemRequest 获取所有武器道具请求"), Net_1.Net
            .Call(21063, Protocol_1.Aki.Protocol.Sns.create(e), this.Oci)
    }
    static PhantomItemRequest() {
        var e = new Protocol_1.Aki.Protocol.Tns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemRequest 获取所有幻象道具请求"), Net_1.Net
            .Call(22064, Protocol_1.Aki.Protocol.Tns.create(e), this.kci)
    }
    static InitCalabashSkinItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewCalabashSkinItemData(o);
        t.RefreshItemRedDotSet(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnResponseCommonItemFinished)
    }
    static AddCalabashSkinItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewCalabashSkinItemData(o), t.TryAddNewCommonItem(o), t.TryAddRedDotCommonItem(o),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, 1);
        t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RedDotRefreshItemData)
    }
    static InitOrnamentItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewOrnamentItemData(o);
        t.RefreshItemRedDotSet()
    }
    static AddOrnamentItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewOrnamentItemData(o), t.TryAddNewCommonItem(o), t.TryAddRedDotCommonItem(o),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, 1);
        t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RedDotRefreshItemData)
    }
    static c_C() {
        return ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList()
            .filter(e => e.GetIsDeprecated())
            .length
    }
    static d_C() {
        return ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList()
            .length
    }
    static CheckAndShowPhantomTips() {
        var e, t;
        return !this.SpC && !UiManager_1.UiManager.IsViewOpen("PhantomSmartDiscardPopupView") && !
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() && (e = this.c_C(),
                t = this.d_C(), e >= ConfigManager_1.ConfigManager.InventoryConfig.GetPhantomFusionThreshold() ?
                (this.m_C(e), !0) : t >= ConfigManager_1.ConfigManager.InventoryConfig
                .GetPhantomDiscardThreshold() && (this.f_C(t), !0))
    }
    static m_C(e) {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(456);
        const o = new LogReportDefine_1.PhantomDiscardPlanRecycleReport;
        o.i_type = 0, t.FunctionMap.set(1, () => {
                o.i_operation = 0, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
            }), t.FunctionMap.set(2, () => {
                o.i_operation = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o),
                    ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView(
                        "VisionRecoveryTabView")
            }), t.SetTextArgs(e.toString()), t.HasToggle = !0, t.ToggleTextKey = "ConfirmBox_363_Desc", t
            .SetToggleFunction(e => {
                this.SpC = e
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    static f_C(e) {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(457);
        const o = new LogReportDefine_1.PhantomDiscardPlanRecycleReport;
        o.i_type = 1, t.FunctionMap.set(1, () => {
                o.i_operation = 0, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
            }), t.FunctionMap.set(2, () => {
                o.i_operation = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o),
                    UiManager_1.UiManager.OpenView("PhantomSmartDiscardPopupView", void 0, (e, t) => {
                        let o = void 0;
                        UiManager_1.UiManager.IsViewOpen("PhantomManageView") ? o = UiManager_1
                            .UiManager.GetViewByName("PhantomManageView") : UiManager_1.UiManager
                            .IsViewOpen("InventoryView") && (o = UiManager_1.UiManager.GetViewByName(
                                "InventoryView")), o && o.AddChildViewById(t)
                    })
            }), t.SetTextArgs(e.toString()), t.HasToggle = !0, t.ToggleTextKey = "ConfirmBox_363_Desc", t
            .SetToggleFunction(e => {
                this.SpC = e
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    static async ShowPhantomDiscardFusionTip(e) {
        if (this.pSC) return !!await ControllerHolder_1.ControllerHolder.InventoryController
            .PhantomFuncValueBatchRequest(e, Protocol_1.Aki.Protocol.Fxu.Proto_Disuse) && (
                ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView(
                    "VisionRecoveryTabView"), !0);
        const t = new CustomPromise_1.CustomPromise;
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(474);
        let n = !1;
        return o.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(e,
                    Protocol_1.Aki.Protocol.Fxu.Proto_Disuse)
                .then(e => {
                    t.SetResult(e), this.pSC = n, ControllerHolder_1.ControllerHolder
                        .CalabashController.JumpToCalabashRootView("VisionRecoveryTabView")
                })
        }), o.HasToggle = !0, o.ToggleTextKey = "ConfirmBox_363_Desc", o.SetToggleFunction(e => {
            n = e
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o), t.Promise
    }
    static TryOpenPhantomFullConfirmBox(e) {
        var t;
        this.QQc || (this.QQc = !0, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(350))
            .FunctionMap.set(1, e), t.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView(
                    "VisionRecoveryTabView")
            }), t.SetCloseFunction(() => {
                this.QQc = !1
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
    }
    static ItemDestructPreviewRequest(l) {
        var e = new Protocol_1.Aki.Protocol.sns;
        e.O9n = l, Net_1.Net.Call(20864, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20579);
                else {
                    var t = [];
                    for (const a of l) {
                        var o = [{
                            IncId: a.b9n,
                            ItemId: a.L8n
                        }, a.m9n];
                        t.push(o)
                    }
                    var n = [];
                    for (const _ of Object.keys(e._vs)) {
                        var r = [{
                            IncId: 0,
                            ItemId: Number.parseInt(_)
                        }, e._vs[_]];
                        n.push(r)
                    }
                    n.sort((e, t) => e[0].ItemId - t[0].ItemId);
                    var i = {
                        OriginList: t,
                        ResultList: n
                    };
                    UiManager_1.UiManager.OpenView("DestroyPreviewView", i)
                }
        })
    }
    static ItemDestructRequest(t) {
        var e = new Protocol_1.Aki.Protocol.ons;
        e.O9n = t, Net_1.Net.Call(17139, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 22509) : Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Inventory", 37, "执行道具销毁成功", ["ItemList", t]))
        })
    }
    static InvalidItemRemoveRequest() {
        var e;
        this.Fci || (this.Fci = !0, e = new Protocol_1.Aki.Protocol.wns, Net_1.Net.Call(25735, e, e => {
            this.Fci = !1, e && (e.zws || e.ZEp) && UiManager_1.UiManager.IsViewOpen(
                "InventoryView") && this.InvalidItemCheckRequest()
        }))
    }
    static InvalidItemCheckRequest() {
        var e = new Protocol_1.Aki.Protocol.bns;
        Net_1.Net.Call(25103, e, e => {
            e && (this.Wqp(e), this.Kqp(e))
        })
    }
    static Kqp(e) {
        if (0 !== e.eIp.length) {
            var t = new Map,
                o = new Map;
            for (const c of e.eIp) {
                var n = t.get(c.L8n) ?? 0;
                t.set(c.L8n, n + c.n9n);
                for (const I of c.tIp) {
                    var r = o.get(I.L8n) ?? 0;
                    o.set(I.L8n, r + I.n9n)
                }
            }
            var i, a, _, l, s = [],
                v = [];
            for ([i, a] of t.entries()) {
                var m = [{
                    IncId: 0,
                    ItemId: i
                }, a];
                s.push(m)
            }
            for ([_, l] of o.entries()) {
                var f = [{
                    IncId: 0,
                    ItemId: _
                }, l];
                v.push(f)
            }
            s.sort((e, t) => e[0].ItemId - t[0].ItemId), v.sort((e, t) => e[0].ItemId - t[0].ItemId),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NotifyExpireConvertItem, s, v)
        }
    }
    static Wqp(e) {
        if (0 !== e.Zws.length) {
            var t = new Map;
            for (const l of e.Zws) {
                var o = t.get(l.L8n) ?? 0;
                t.set(l.L8n, o + l.m9n)
            }
            var n, r, i = [];
            for ([n, r] of t.entries()) {
                var a = [{
                    IncId: 0,
                    ItemId: n
                }, r];
                i.push(a)
            }
            i.sort((e, t) => e[0].ItemId - t[0].ItemId);
            var _ = new Map;
            for (const s of i) _.set(s[0].ItemId, s[1]);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NotifyInvalidItem, _)
        }
    }
    static TryUseItem(e, t = 1) {
        for (const o of InventoryController.Vci)
            if (o(e, t)) return !0;
        return !1
    }
    static TryUseGiftItemWithSelectedItem(e, t, o = 1) {
        return ItemUseLogic_1.ItemUseLogic.TryUseGiftItemWithSelectedItem(e, t, o)
    }
    static async PhantomFuncValueBatchRequest(e, t) {
        var o = new Protocol_1.Aki.Protocol.Rxu,
            o = (o.b9n = e, o.q9n = t, await Net_1.Net.CallAsync(18356, o));
        if (!o) return !1;
        if (o.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(o.G9n, 16345), !1;
        let n = 0;
        t === Protocol_1.Aki.Protocol.Fxu.Z6n ? n = 1 : t === Protocol_1.Aki.Protocol.Fxu.Proto_Disuse && (n =
            2);
        for (const i of e) {
            var r = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(i);
            r && r.SetFunctionValue(n)
        }
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemFuncValueBatchChange, e), !0
    }
    static async RequestPhBaPlanBatchOper(e, t) {
        if (0 !== e.length || 0 !== t.length) {
            var o = new Protocol_1.Aki.Protocol.ZHC,
                n = (0 < e.length && ((n = new Protocol_1.Aki.Protocol.ijC)
                        .q9n = Protocol_1.Aki.Protocol.Fxu.Z6n, n.b9n = e, o.tjC.push(n)), 0 < t.length && ((n =
                            new Protocol_1.Aki.Protocol.ijC)
                        .q9n = Protocol_1.Aki.Protocol.Fxu.Proto_Disuse, n.b9n = t, o.tjC.push(n)), await Net_1
                    .Net.CallAsync(26401, o));
            if (!n) return !1;
            if (n.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(n.G9n, 18607), !1;
            for (const a of e) {
                var r = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(a);
                r && r.SetFunctionValue(1)
            }
            for (const _ of t) {
                var i = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(_);
                i && i.SetFunctionValue(2)
            }
            0 < e.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemFuncValueBatchChange,
                e), 0 < t.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnItemFuncValueBatchChange, t)
        }
        return !0
    }
    static PhantomManageConfigRequest(t) {
        var e = new Protocol_1.Aki.Protocol.Exu;
        Net_1.Net.Call(17121, e, e => {
            e && (ModelManager_1.ModelManager.InventoryModel.InitPhantomManageConfig(e), t) && t()
        })
    }
    static async PhantomManageConfigRequestAsync() {
        var e = new Protocol_1.Aki.Protocol.Exu,
            e = await Net_1.Net.CallAsync(17121, e);
        e && ModelManager_1.ModelManager.InventoryModel.InitPhantomManageConfig(e)
    }
    static async PhantomSettingBatchUpdateRequestAsync(e) {
        var t = new Protocol_1.Aki.Protocol.JJu,
            t = (t.eZu = e, await Net_1.Net.CallAsync(21942, t));
        return !!t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 23541), !1) : (ModelManager_1.ModelManager
            .InventoryModel.CoverAllPhantomManageConfig(e), !0))
    }
    static OpenManageConfigView() {
        var e;
        ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID) && (e = {
            TabViewName: "PhantomManageConfigView",
            Param: void 0
        }, UiManager_1.UiManager.OpenView("CalabashRootView", e))
    }
    static OpenManageConfigNewView() {
        var e;
        ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID) ? (e = {
                TabViewName: "PhantomManageConfigNewView",
                Param: void 0
            }, UiManager_1.UiManager.OpenView("CalabashRootView", e)) : ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("GenericPrompt_FunctionDisable_TipsText")
    }
}
exports.InventoryController = InventoryController, (_a = InventoryController)
    .Q5e = () => {
        InventoryController.NormalItemRequest(), InventoryController.WeaponItemRequest(), InventoryController
            .PhantomItemRequest(), InventoryController.ValidTimeItemRequest()
    }, InventoryController.lEa = (e, t) => {
        UiManager_1.UiManager.IsViewShow("InventoryView") && (UiManager_1.UiManager.CloseView("InventoryView"),
            UiManager_1.UiManager.OpenView("InventoryView"))
    }, InventoryController.Gci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemResponse 获取所有普通道具返回", ["response", e]);
        var t = ModelManager_1.ModelManager.InventoryModel,
            e = (t.ClearCommonItemData(), e.Dws);
        if (e && 0 !== e.length) {
            for (const i of e) {
                var o = i.s5n,
                    n = i.m9n,
                    r = Number(MathUtils_1.MathUtils.LongToBigInt(i.Xws));
                t.NewCommonItemData(o, n, 0, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnResponseCommonItem, i)
            }
            t.RefreshItemRedDotSet(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnResponseCommonItemFinished)
        }
    }, InventoryController.Tci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemUpdateNotify 普通道具更新通知", ["notify", e]);
        var t = e.Dws;
        if (t && 0 !== t.length) {
            var o = ModelManager_1.ModelManager.InventoryModel,
                n = !e.Aws;
            for (const l of t) {
                var r, i = l.s5n,
                    a = l.m9n,
                    _ = o.GetCommonItemData(i);
                _ && (r = _.GetCount(), _.SetCount(a), r < a && n ? o.TryAddRedDotCommonItem(i) : o
                    .RemoveRedDotCommonItem(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCommonItemCountRefresh, l, a, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCommonItemCountAnyChange, i, a), o.IsNewCommonItem(i)) && EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnGetNewItem, i)
            }
            n && ItemHintController_1.ItemHintController.AddCommonItemList(t), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnAddCommonItemList, t), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.RedDotRefreshItemData)
        }
    }, InventoryController.Lci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemRemoveNotify 普通道具通知删除", ["notify", e]);
        e = e.Pws;
        if (e && 0 !== e.length) {
            var t = [];
            for (const n of e) {
                var o = {
                    ItemId: n,
                    IncId: 0
                };
                t.push(o)
            }
            ModelManager_1.ModelManager.InventoryModel.RemoveCommonItemDataAndSaveNewList(t), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnRemoveCommonItem, e);
            for (const r of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, r, 0)
        }
    }, InventoryController.Dci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemAddNotify 添加普通道具通知", ["notify", e]);
        var t = e.Dws;
        if (t && 0 !== t.length) {
            var o = ModelManager_1.ModelManager.InventoryModel,
                n = !e.Aws,
                r = e.x9n !== GACHA_REASON;
            for (const l of t) {
                var i = l.s5n,
                    a = l.m9n,
                    _ = Number(MathUtils_1.MathUtils.LongToBigInt(l.Xws));
                o.NewCommonItemData(i, a, 0, _), n ? (o.TryAddNewCommonItem(i), o.TryAddRedDotCommonItem(i)) : o
                    .RemoveRedDotCommonItem(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItem,
                        l, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, i, a)
            }
            n && r && ItemHintController_1.ItemHintController.AddCommonItemList(t), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnAddCommonItemList, t), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnAddCommonItemNotify, t), o.SaveNewCommonItemConfigIdList(), o
                .SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RedDotRefreshItemData)
        }
    }, InventoryController.Nci = e => {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemRequest 获取所有特殊限时道具返回", ["response",
                e
            ]), e) {
            e = e.O9n;
            if (e && 0 !== e.length)
                for (const i of e) {
                    var t = i.s5n,
                        o = i.m9n,
                        n = i.b9n,
                        r = Number(MathUtils_1.MathUtils.LongToBigInt(i.Xws));
                    ModelManager_1.ModelManager.InventoryModel.NewCommonItemData(t, o, n, r), EventSystem_1.EventSystem
                        .Emit(EventDefine_1.EEventName.OnResponseCommonItem, i)
                }
        }
    }, InventoryController.Rci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemUpdateNotify 特殊限时道具更新通知", ["notify",
            e]);
        e = e.O9n;
        if (e && 0 !== e.length) {
            var t = ModelManager_1.ModelManager.InventoryModel;
            for (const a of e) {
                var o = a.s5n,
                    n = a.m9n,
                    r = a.b9n,
                    i = Number(MathUtils_1.MathUtils.LongToBigInt(a.Xws)),
                    r = t.GetCommonItemData(o, r);
                r && (r.SetCount(n), r.SetEndTime(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCommonItemCountAnyChange, o, n), ModelManager_1.ModelManager.InventoryModel
                    .IsNewCommonItem(o)) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, o)
            }
            ItemHintController_1.ItemHintController.AddCommonItemList(e), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.OnAddCommonItemList, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RedDotRefreshItemData)
        }
    }, InventoryController.Uci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemRemoveNotify 特殊限时道具通知删除", ["notify",
            e]);
        e = e.O9n;
        if (e && 0 !== e.length) {
            var t = [],
                o = [];
            for (const r of e) {
                var n = {
                    ItemId: r.L8n,
                    IncId: r.b9n
                };
                t.push(n), o.push(r.L8n)
            }
            ModelManager_1.ModelManager.InventoryModel.RemoveCommonItemDataAndSaveNewList(t), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnRemoveCommonItem, o);
            for (const i of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, i
                .L8n, 0)
        }
    }, InventoryController.Aci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemAddNotify 添加特殊限时道具通知", ["notify", e]);
        e = e.O9n;
        if (e && 0 !== e.length) {
            var t = ModelManager_1.ModelManager.InventoryModel;
            for (const a of e) {
                var o = a.s5n,
                    n = a.m9n,
                    r = a.b9n,
                    i = Number(MathUtils_1.MathUtils.LongToBigInt(a.Xws));
                t.NewCommonItemData(o, n, r, i), t.TryAddNewCommonItem(o), t.TryAddRedDotCommonItem(o), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, n)
            }
            ItemHintController_1.ItemHintController.AddCommonItemList(e), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnAddCommonItemList, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnAddCommonItemNotify, e), t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
        }
    }, InventoryController.Oci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemResponse 获取所有武器道具返回", ["response", e]);
        var t = ModelManager_1.ModelManager.InventoryModel,
            e = (t.ClearWeaponItemData(), e.Uws);
        if (e && 0 !== e.length) {
            for (const i of e) {
                var o = i.s5n,
                    n = i.b9n,
                    r = i.Vws;
                t.NewWeaponItemData(o, n, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnResponseWeaponItem, i)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseWeaponAll)
        }
    }, InventoryController.Pci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemAddNotify 添加武器道具通知", ["notify", e]);
        var t = ModelManager_1.ModelManager.InventoryModel,
            o = e.Uws;
        if (o && 0 !== o.length) {
            var n = e.x9n !== GACHA_REASON;
            for (const _ of o) {
                var r = _.s5n,
                    i = _.b9n,
                    a = _.Vws;
                t.NewWeaponItemData(r, i, a), t.TryAddNewAttributeItem(i), t.TryAddRedDotAttributeItem(i), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnAddWeaponItem, _, e.wws, n)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddWeaponItemList, o, e.wws, n), t
                .SaveNewAttributeItemUniqueIdList(), t.SaveRedDotAttributeItemUniqueIdList(), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
        }
    }, InventoryController.xci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemRemoveNotify 删除武器道具通知", ["notify", e]);
        e = e.xws;
        e && 0 !== e.length && (ModelManager_1.ModelManager.InventoryModel.RemoveWeaponItemDataAndSaveNewList(e),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveWeaponItem, e))
    }, InventoryController.kci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemResponse 获取所有幻象道具返回", ["response", e]),
            ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime = e.gyg, ModelManager_1.ModelManager
            .PhantomBattleModel.SetMaxCost(e.kws);
        var t = e?.Nws,
            o = (t && ModelManager_1.ModelManager.PhantomBattleModel.SetUnlockSkinList(t), ModelManager_1.ModelManager
                .InventoryModel),
            t = (o.ClearPhantomItemData(), e.qws);
        if (t && 0 !== t.length) {
            for (const a of t) {
                var n = a.s5n,
                    r = a.b9n,
                    i = a.Vws;
                o.NewPhantomItemData(n, r, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnResponsePhantomItem, a)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEquipPhantomItem, e)
        }
    }, InventoryController.wci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemAddNotify 获取幻象道具通知", ["notify", e]);
        const t = e.qws;
        if (t && 0 !== t.length) {
            var o = ModelManager_1.ModelManager.InventoryModel;
            for (const a of t) {
                var n = a.s5n,
                    r = a.b9n,
                    i = a.Vws;
                o.NewPhantomItemData(n, r, i), o.TryAddNewAttributeItem(r), o.TryAddRedDotAttributeItem(r),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddPhantomItem, a)
            }
            e.x9n === VISION_CATCH_REASON ? TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddPhantomItemList, t, !0)
                }, ConfigManager_1.ConfigManager.CalabashConfig.DelayTime) : EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnAddPhantomItemList, t, !1), o.SaveNewAttributeItemUniqueIdList(), o
                .SaveRedDotAttributeItemUniqueIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RedDotRefreshItemData)
        }
    }, InventoryController.Bci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemRemoveNotify 删除幻象道具通知", ["notify", e]);
        e = e.Fws;
        e && 0 !== e.length && (ModelManager_1.ModelManager.InventoryModel.RemovePhantomItemDataAndSaveNewList(e),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemovePhantomItem, e))
    }, InventoryController.bci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ItemFuncValueUpdateNotify 物品FunctionValue改变通知", [
            "notify", e
        ]);
        var t = e.b9n,
            o = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t);
        o && (e = e.Vws, o.SetFunctionValue(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnItemFuncValueChange, t))
    }, InventoryController.qci = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ItemPkgOpenNotify 背包开启列表通知", ["notify", e]),
            ModelManager_1.ModelManager.InventoryModel.SetInventoryTabOpenIdList(e.Jws)
    }, InventoryController.WQc = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ItemPkgFullNotify 背包已满通知", ["Type", e.OQc])
    }, InventoryController.iVe = e => ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam ? (
        ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhantomFormationEnterInventoryTip"), !1) :
    ModelManager_1.ModelManager.FunctionModel.IsOpen(10002), InventoryController.SpC = !1, InventoryController.pSC = !1,
    InventoryController.QQc = !0, InventoryController.Fci = !1, InventoryController.Vci = [ItemUseLogic_1.ItemUseLogic
        .TryUseOrnamentItem, ItemUseLogic_1.ItemUseLogic.TryUseVisionRefineItem, ItemUseLogic_1.ItemUseLogic
        .TryUseVisionRefineSubItem, ItemUseLogic_1.ItemUseLogic.TryUseUiPlayItem, ItemUseLogic_1.ItemUseLogic
        .TryUseBuffItem, ItemUseLogic_1.ItemUseLogic.TryUsePowerItem, ItemUseLogic_1.ItemUseLogic
        .TryUseTotalTopUpRolePickItem, ItemUseLogic_1.ItemUseLogic.TryUseGiftItem, ItemUseLogic_1.ItemUseLogic
        .TryUseResonantChainOptionalItem, ItemUseLogic_1.ItemUseLogic.TryUseMonthCardItem, ItemUseLogic_1.ItemUseLogic
        .TryUseBattlePassItem, ItemUseLogic_1.ItemUseLogic.TryUseBirthdayItem, ItemUseLogic_1.ItemUseLogic
        .TryUseBrochureItem, ItemUseLogic_1.ItemUseLogic.TryUseBuffEquipItem, ItemUseLogic_1.ItemUseLogic
        .TryUsePayShopCouponItem, ItemUseLogic_1.ItemUseLogic.TryUseStudentCardItem, ItemUseLogic_1.ItemUseLogic
        .TryUseParameterItem, ItemUseLogic_1.ItemUseLogic.TryUseShipTowerItem
    ], InventoryController.PhantomManageConfigUpdateRequest = async (e, t) => {
        var o = new Protocol_1.Aki.Protocol.Txu,
            t = (o.Pxu = e, o.Axu = t, await Net_1.Net.CallAsync(28831, o));
        return t ? (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 19933) : ModelManager_1.ModelManager.InventoryModel
            .UpdatePhantomManageConfig(e, t), t.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
    };
//# sourceMappingURL=InventoryController.js.map
