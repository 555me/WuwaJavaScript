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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange, this.lEa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange, this.lEa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, this.Q5e)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(22488, InventoryController.Tci), Net_1.Net.Register(15204, InventoryController.Lci), Net_1.Net.Register(29252, InventoryController.Dci), Net_1.Net.Register(16399, InventoryController.Rci), Net_1.Net.Register(20965, InventoryController.Uci), Net_1.Net.Register(25120, InventoryController.Aci), Net_1.Net.Register(18852, InventoryController.Pci), Net_1.Net.Register(23757, InventoryController.xci), Net_1.Net.Register(26709, InventoryController.wci), Net_1.Net.Register(24601, InventoryController.Bci), Net_1.Net.Register(24489, InventoryController.bci), Net_1.Net.Register(19498, InventoryController.qci), Net_1.Net.Register(20198, InventoryController.WQc)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(22488), Net_1.Net.UnRegister(15204), Net_1.Net.UnRegister(29252), Net_1.Net.UnRegister(16399), Net_1.Net.UnRegister(20965), Net_1.Net.UnRegister(25120), Net_1.Net.UnRegister(18852), Net_1.Net.UnRegister(23757), Net_1.Net.UnRegister(26709), Net_1.Net.UnRegister(24601), Net_1.Net.UnRegister(24489), Net_1.Net.UnRegister(19498), Net_1.Net.UnRegister(20198)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("InventoryView", InventoryController.iVe, "InventoryController.CanOpenView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("InventoryView", InventoryController.iVe)
    }
    static ItemLockRequest(t, o) {
        if (!(t <= 0)) {
            var e = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t);
            if (e && e.CanLock()) {
                var n = new Protocol_1.Aki.Protocol.hns;
                n.b9n = e.GetUniqueId(), n.q9n = o ? 1 : 2, ModelManager_1.ModelManager.InventoryModel.SetCurrentLockItemUniqueId(t);
                const r = e.GetIsDeprecated();
                Net_1.Net.Call(15066, n, e => {
                    e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21076) : (o ? r ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EchoAbandonToLock") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemLockSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ItemUnlockSuccess"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemLock, t, o))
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
                Net_1.Net.Call(22055, n, e => {
                    e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 25040) : t ? r ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EchoLockToAbandon") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EchoAbandonSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EchoAbandonRelease")
                })
            }
        }
    }
    static RequestItemUse(t, o) {
        const n = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(t);
        if (n.SpecialItem) {
            var e = n.Parameters.get(ItemDefines_1.EItemFunctionType.UseExploreSkill);
            if (e)
                if ((ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity.GetComponent(45))?.IsSkillInCd(e)) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 17, "特殊道具对应的技能处于CD中", ["skillId", e], ["configId", t]))
        }
        n.SpecialItem && !SpecialItemController_1.SpecialItemController.AllowReqUseSpecialItem(t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Inventory", 39, "试图请求使用的特殊道具被禁用", ["configId", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemNotAllow)) : ((e = new Protocol_1.Aki.Protocol._ns).L8n = t, e.m9n = o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "5207_客户端请求使用物品:massage", ["massage", e]), Net_1.Net.Call(17046, e, e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "5208_服务端返回使用道具结果:massage", ["massage", e]), e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 24455) : n.SpecialItem && n && 0 === n.Parameters.size ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUse, t, o) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemUse, t, o)
        }))
    }
    static NormalItemRequest() {
        var e = new Protocol_1.Aki.Protocol.gns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemRequest 获取所有普通道具请求"), Net_1.Net.Call(17067, Protocol_1.Aki.Protocol.gns.create(e), this.Gci)
    }
    static ValidTimeItemRequest() {
        var e = new Protocol_1.Aki.Protocol.qns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemRequest 获取所有特殊限时道具请求"), Net_1.Net.Call(22746, Protocol_1.Aki.Protocol.gns.create(e), this.Nci)
    }
    static WeaponItemRequest() {
        var e = new Protocol_1.Aki.Protocol.Sns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemRequest 获取所有武器道具请求"), Net_1.Net.Call(21432, Protocol_1.Aki.Protocol.Sns.create(e), this.Oci)
    }
    static PhantomItemRequest() {
        var e = new Protocol_1.Aki.Protocol.Tns;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemRequest 获取所有幻象道具请求"), Net_1.Net.Call(26267, Protocol_1.Aki.Protocol.Tns.create(e), this.kci)
    }
    static InitCalabashSkinItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewCalabashSkinItemData(o);
        t.RefreshItemRedDotSet(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseCommonItemFinished)
    }
    static AddCalabashSkinItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewCalabashSkinItemData(o), t.TryAddNewCommonItem(o), t.TryAddRedDotCommonItem(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, 1);
        t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
    }
    static InitOrnamentItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewOrnamentItemData(o);
        t.RefreshItemRedDotSet()
    }
    static AddOrnamentItemData(e) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const o of e) t.NewOrnamentItemData(o), t.TryAddNewCommonItem(o), t.TryAddRedDotCommonItem(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, 1);
        t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
    }
    static i1C() {
        return ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList().filter(e => e.GetIsDeprecated()).length
    }
    static r1C() {
        return ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList().length
    }
    static CheckAndShowPhantomTips() {
        var e, t;
        return !this.YgC && !UiManager_1.UiManager.IsViewOpen("PhantomSmartDiscardPopupView") && !ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() && (e = this.i1C(), t = this.r1C(), e >= ConfigManager_1.ConfigManager.InventoryConfig.GetPhantomFusionThreshold() ? (this.o1C(e), !0) : t >= ConfigManager_1.ConfigManager.InventoryConfig.GetPhantomDiscardThreshold() && (this.n1C(t), !0))
    }
    static o1C(e) {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(456);
        const o = new LogReportDefine_1.PhantomDiscardPlanRecycleReport;
        o.i_type = 0, t.FunctionMap.set(1, () => {
            o.i_operation = 0, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
        }), t.FunctionMap.set(2, () => {
            o.i_operation = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o), ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView("VisionRecoveryTabView")
        }), t.SetTextArgs(e.toString()), t.HasToggle = !0, t.ToggleTextKey = "ConfirmBox_363_Desc", t.SetToggleFunction(e => {
            this.YgC = e
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    static n1C(e) {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(457);
        const o = new LogReportDefine_1.PhantomDiscardPlanRecycleReport;
        o.i_type = 1, t.FunctionMap.set(1, () => {
            o.i_operation = 0, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
        }), t.FunctionMap.set(2, () => {
            o.i_operation = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o), UiManager_1.UiManager.OpenView("PhantomSmartDiscardPopupView", void 0, (e, t) => {
                let o = void 0;
                UiManager_1.UiManager.IsViewOpen("PhantomManageView") ? o = UiManager_1.UiManager.GetViewByName("PhantomManageView") : UiManager_1.UiManager.IsViewOpen("InventoryView") && (o = UiManager_1.UiManager.GetViewByName("InventoryView")), o && o.AddChildViewById(t)
            })
        }), t.SetTextArgs(e.toString()), t.HasToggle = !0, t.ToggleTextKey = "ConfirmBox_363_Desc", t.SetToggleFunction(e => {
            this.YgC = e
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    static async ShowPhantomDiscardFusionTip(e) {
        if (this.H0C) return !!await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(e, Protocol_1.Aki.Protocol.Fxu.Proto_Disuse) && (ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView("VisionRecoveryTabView"), !0);
        const t = new CustomPromise_1.CustomPromise;
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(474);
        let n = !1;
        return o.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(e, Protocol_1.Aki.Protocol.Fxu.Proto_Disuse).then(e => {
                t.SetResult(e), this.H0C = n, ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView("VisionRecoveryTabView")
            })
        }), o.HasToggle = !0, o.ToggleTextKey = "ConfirmBox_363_Desc", o.SetToggleFunction(e => {
            n = e
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o), t.Promise
    }
    static TryOpenPhantomFullConfirmBox(e) {
        var t;
        this.QQc || (this.QQc = !0, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(350)).FunctionMap.set(1, e), t.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView("VisionRecoveryTabView")
        }), t.SetCloseFunction(() => {
            this.QQc = !1
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
    }
    static ItemDestructPreviewRequest(l) {
        var e = new Protocol_1.Aki.Protocol.sns;
        e.O9n = l, Net_1.Net.Call(25226, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18807);
                else {
                    var t = [];
                    for (const _ of l) {
                        var o = [{
                            IncId: _.b9n,
                            ItemId: _.L8n
                        }, _.m9n];
                        t.push(o)
                    }
                    var n = [];
                    for (const a of Object.keys(e._vs)) {
                        var r = [{
                            IncId: 0,
                            ItemId: Number.parseInt(a)
                        }, e._vs[a]];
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
        e.O9n = t, Net_1.Net.Call(21583, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 15506) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "执行道具销毁成功", ["ItemList", t]))
        })
    }
    static InvalidItemRemoveRequest() {
        var e;
        this.Fci || (this.Fci = !0, e = new Protocol_1.Aki.Protocol.wns, Net_1.Net.Call(24670, e, e => {
            this.Fci = !1, e && e.zws && UiManager_1.UiManager.IsViewOpen("InventoryView") && this.InvalidItemCheckRequest()
        }))
    }
    static InvalidItemCheckRequest() {
        var e = new Protocol_1.Aki.Protocol.bns;
        Net_1.Net.Call(24423, e, e => {
            if (e && 0 !== e.Zws.length) {
                var t = new Map;
                for (const l of e.Zws) {
                    var o = t.get(l.L8n) ?? 0;
                    t.set(l.L8n, o + l.m9n)
                }
                var n, r, i = [];
                for ([n, r] of t.entries()) {
                    var _ = [{
                        IncId: 0,
                        ItemId: n
                    }, r];
                    i.push(_)
                }
                i.sort((e, t) => e[0].ItemId - t[0].ItemId);
                var a = new Map;
                for (const s of i) a.set(s[0].ItemId, s[1]);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NotifyInvalidItem, a)
            }
        })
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
            o = (o.b9n = e, o.q9n = t, await Net_1.Net.CallAsync(28570, o));
        if (!o) return !1;
        if (o.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.G9n, 27655), !1;
        let n = 0;
        t === Protocol_1.Aki.Protocol.Fxu.Z6n ? n = 1 : t === Protocol_1.Aki.Protocol.Fxu.Proto_Disuse && (n = 2);
        for (const i of e) {
            var r = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(i);
            r && r.SetFunctionValue(n)
        }
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemFuncValueBatchChange, e), !0
    }
    static async RequestPhBaPlanBatchOper(e, t) {
        if (0 !== e.length || 0 !== t.length) {
            var o = new Protocol_1.Aki.Protocol.f8C,
                n = (0 < e.length && ((n = new Protocol_1.Aki.Protocol.v8C).q9n = Protocol_1.Aki.Protocol.Fxu.Z6n, n.b9n = e, o.p8C.push(n)), 0 < t.length && ((n = new Protocol_1.Aki.Protocol.v8C).q9n = Protocol_1.Aki.Protocol.Fxu.Proto_Disuse, n.b9n = t, o.p8C.push(n)), await Net_1.Net.CallAsync(15823, o));
            if (!n) return !1;
            if (n.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(n.G9n, 25727), !1;
            for (const _ of e) {
                var r = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(_);
                r && r.SetFunctionValue(1)
            }
            for (const a of t) {
                var i = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(a);
                i && i.SetFunctionValue(2)
            }
            0 < e.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemFuncValueBatchChange, e), 0 < t.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemFuncValueBatchChange, t)
        }
        return !0
    }
    static PhantomManageConfigRequest(t) {
        var e = new Protocol_1.Aki.Protocol.Exu;
        Net_1.Net.Call(26596, e, e => {
            e && (ModelManager_1.ModelManager.InventoryModel.InitPhantomManageConfig(e), t) && t()
        })
    }
    static async PhantomManageConfigRequestAsync() {
        var e = new Protocol_1.Aki.Protocol.Exu,
            e = await Net_1.Net.CallAsync(26596, e);
        e && ModelManager_1.ModelManager.InventoryModel.InitPhantomManageConfig(e)
    }
    static async PhantomSettingBatchUpdateRequestAsync(e) {
        var t = new Protocol_1.Aki.Protocol.JJu,
            t = (t.eZu = e, await Net_1.Net.CallAsync(24264, t));
        return !!t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 24638), !1) : (ModelManager_1.ModelManager.InventoryModel.CoverAllPhantomManageConfig(e), !0))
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
        }, UiManager_1.UiManager.OpenView("CalabashRootView", e)) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("GenericPrompt_FunctionDisable_TipsText")
    }
}
exports.InventoryController = InventoryController, (_a = InventoryController).Q5e = () => {
    InventoryController.NormalItemRequest(), InventoryController.WeaponItemRequest(), InventoryController.PhantomItemRequest(), InventoryController.ValidTimeItemRequest()
}, InventoryController.lEa = (e, t) => {
    UiManager_1.UiManager.IsViewShow("InventoryView") && (UiManager_1.UiManager.CloseView("InventoryView"), UiManager_1.UiManager.OpenView("InventoryView"))
}, InventoryController.Gci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemResponse 获取所有普通道具返回", ["response", e]);
    var t = ModelManager_1.ModelManager.InventoryModel,
        e = (t.ClearCommonItemData(), e.Dws);
    if (e && 0 !== e.length) {
        for (const i of e) {
            var o = i.s5n,
                n = i.m9n,
                r = Number(MathUtils_1.MathUtils.LongToBigInt(i.Xws));
            t.NewCommonItemData(o, n, 0, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseCommonItem, i)
        }
        t.RefreshItemRedDotSet(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseCommonItemFinished)
    }
}, InventoryController.Tci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "NormalItemUpdateNotify 普通道具更新通知", ["notify", e]);
    var t = e.Dws;
    if (t && 0 !== t.length) {
        var o = ModelManager_1.ModelManager.InventoryModel,
            n = !e.Aws;
        for (const l of t) {
            var r, i = l.s5n,
                _ = l.m9n,
                a = o.GetCommonItemData(i);
            a && (r = a.GetCount(), a.SetCount(_), r < _ && n ? o.TryAddRedDotCommonItem(i) : o.RemoveRedDotCommonItem(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountRefresh, l, _, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, i, _), o.IsNewCommonItem(i)) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, i)
        }
        n && ItemHintController_1.ItemHintController.AddCommonItemList(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemList, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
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
        ModelManager_1.ModelManager.InventoryModel.RemoveCommonItemDataAndSaveNewList(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveCommonItem, e);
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
                _ = l.m9n,
                a = Number(MathUtils_1.MathUtils.LongToBigInt(l.Xws));
            o.NewCommonItemData(i, _, 0, a), n ? (o.TryAddNewCommonItem(i), o.TryAddRedDotCommonItem(i)) : o.RemoveRedDotCommonItem(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItem, l, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, i, _)
        }
        n && r && ItemHintController_1.ItemHintController.AddCommonItemList(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemList, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemNotify, t), o.SaveNewCommonItemConfigIdList(), o.SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
    }
}, InventoryController.Nci = e => {
    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemRequest 获取所有特殊限时道具返回", ["response", e]), e) {
        e = e.O9n;
        if (e && 0 !== e.length)
            for (const i of e) {
                var t = i.s5n,
                    o = i.m9n,
                    n = i.b9n,
                    r = Number(MathUtils_1.MathUtils.LongToBigInt(i.Xws));
                ModelManager_1.ModelManager.InventoryModel.NewCommonItemData(t, o, n, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseCommonItem, i)
            }
    }
}, InventoryController.Rci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemUpdateNotify 特殊限时道具更新通知", ["notify", e]);
    e = e.O9n;
    if (e && 0 !== e.length) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const _ of e) {
            var o = _.s5n,
                n = _.m9n,
                r = _.b9n,
                i = Number(MathUtils_1.MathUtils.LongToBigInt(_.Xws)),
                r = t.GetCommonItemData(o, r);
            r && (r.SetCount(n), r.SetEndTime(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, n), ModelManager_1.ModelManager.InventoryModel.IsNewCommonItem(o)) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, o)
        }
        ItemHintController_1.ItemHintController.AddCommonItemList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemList, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
    }
}, InventoryController.Uci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemRemoveNotify 特殊限时道具通知删除", ["notify", e]);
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
        ModelManager_1.ModelManager.InventoryModel.RemoveCommonItemDataAndSaveNewList(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveCommonItem, o);
        for (const i of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, i.L8n, 0)
    }
}, InventoryController.Aci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ValidTimeItemAddNotify 添加特殊限时道具通知", ["notify", e]);
    e = e.O9n;
    if (e && 0 !== e.length) {
        var t = ModelManager_1.ModelManager.InventoryModel;
        for (const _ of e) {
            var o = _.s5n,
                n = _.m9n,
                r = _.b9n,
                i = Number(MathUtils_1.MathUtils.LongToBigInt(_.Xws));
            t.NewCommonItemData(o, n, r, i), t.TryAddNewCommonItem(o), t.TryAddRedDotCommonItem(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, o, n)
        }
        ItemHintController_1.ItemHintController.AddCommonItemList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemList, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemNotify, e), t.SaveNewCommonItemConfigIdList(), t.SaveRedDotCommonItemConfigIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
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
            t.NewWeaponItemData(o, n, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseWeaponItem, i)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponseWeaponAll)
    }
}, InventoryController.Pci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemAddNotify 添加武器道具通知", ["notify", e]);
    var t = ModelManager_1.ModelManager.InventoryModel,
        o = e.Uws;
    if (o && 0 !== o.length) {
        var n = e.x9n !== GACHA_REASON;
        for (const a of o) {
            var r = a.s5n,
                i = a.b9n,
                _ = a.Vws;
            t.NewWeaponItemData(r, i, _), t.TryAddNewAttributeItem(i), t.TryAddRedDotAttributeItem(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddWeaponItem, a, e.wws, n)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddWeaponItemList, o, e.wws, n), t.SaveNewAttributeItemUniqueIdList(), t.SaveRedDotAttributeItemUniqueIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
    }
}, InventoryController.xci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "WeaponItemRemoveNotify 删除武器道具通知", ["notify", e]);
    e = e.xws;
    e && 0 !== e.length && (ModelManager_1.ModelManager.InventoryModel.RemoveWeaponItemDataAndSaveNewList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveWeaponItem, e))
}, InventoryController.kci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemResponse 获取所有幻象道具返回", ["response", e]), ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime = e.gyg, ModelManager_1.ModelManager.PhantomBattleModel.SetMaxCost(e.kws);
    var t = e?.Nws,
        o = (t && ModelManager_1.ModelManager.PhantomBattleModel.SetUnlockSkinList(t), ModelManager_1.ModelManager.InventoryModel),
        t = (o.ClearPhantomItemData(), e.qws);
    if (t && 0 !== t.length) {
        for (const _ of t) {
            var n = _.s5n,
                r = _.b9n,
                i = _.Vws;
            o.NewPhantomItemData(n, r, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResponsePhantomItem, _)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEquipPhantomItem, e)
    }
}, InventoryController.wci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemAddNotify 获取幻象道具通知", ["notify", e]);
    const t = e.qws;
    if (t && 0 !== t.length) {
        var o = ModelManager_1.ModelManager.InventoryModel;
        for (const _ of t) {
            var n = _.s5n,
                r = _.b9n,
                i = _.Vws;
            o.NewPhantomItemData(n, r, i), o.TryAddNewAttributeItem(r), o.TryAddRedDotAttributeItem(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddPhantomItem, _)
        }
        e.x9n === VISION_CATCH_REASON ? TimerSystem_1.GameplayTimerSystem.Delay(() => {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddPhantomItemList, t, !0)
        }, ConfigManager_1.ConfigManager.CalabashConfig.DelayTime) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddPhantomItemList, t, !1), o.SaveNewAttributeItemUniqueIdList(), o.SaveRedDotAttributeItemUniqueIdList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshItemData)
    }
}, InventoryController.Bci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "PhantomItemRemoveNotify 删除幻象道具通知", ["notify", e]);
    e = e.Fws;
    e && 0 !== e.length && (ModelManager_1.ModelManager.InventoryModel.RemovePhantomItemDataAndSaveNewList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemovePhantomItem, e))
}, InventoryController.bci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ItemFuncValueUpdateNotify 物品FunctionValue改变通知", ["notify", e]);
    var t = e.b9n,
        o = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t);
    o && (e = e.Vws, o.SetFunctionValue(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnItemFuncValueChange, t))
}, InventoryController.qci = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ItemPkgOpenNotify 背包开启列表通知", ["notify", e]), ModelManager_1.ModelManager.InventoryModel.SetInventoryTabOpenIdList(e.Jws)
}, InventoryController.WQc = e => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "ItemPkgFullNotify 背包已满通知", ["Type", e.OQc])
}, InventoryController.iVe = e => ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhantomFormationEnterInventoryTip"), !1) : ModelManager_1.ModelManager.FunctionModel.IsOpen(10002), InventoryController.YgC = !1, InventoryController.H0C = !1, InventoryController.QQc = !0, InventoryController.Fci = !1, InventoryController.Vci = [ItemUseLogic_1.ItemUseLogic.TryUseOrnamentItem, ItemUseLogic_1.ItemUseLogic.TryUseVisionRefineItem, ItemUseLogic_1.ItemUseLogic.TryUseVisionRefineSubItem, ItemUseLogic_1.ItemUseLogic.TryUseUiPlayItem, ItemUseLogic_1.ItemUseLogic.TryUseBuffItem, ItemUseLogic_1.ItemUseLogic.TryUsePowerItem, ItemUseLogic_1.ItemUseLogic.TryUseTotalTopUpRolePickItem, ItemUseLogic_1.ItemUseLogic.TryUseGiftItem, ItemUseLogic_1.ItemUseLogic.TryUseMonthCardItem, ItemUseLogic_1.ItemUseLogic.TryUseBattlePassItem, ItemUseLogic_1.ItemUseLogic.TryUseBirthdayItem, ItemUseLogic_1.ItemUseLogic.TryUseBrochureItem, ItemUseLogic_1.ItemUseLogic.TryUseBuffEquipItem, ItemUseLogic_1.ItemUseLogic.TryUsePayShopCouponItem, ItemUseLogic_1.ItemUseLogic.TryUseStudentCardItem, ItemUseLogic_1.ItemUseLogic.TryUseParameterItem, ItemUseLogic_1.ItemUseLogic.TryUseShipTowerItem], InventoryController.PhantomManageConfigUpdateRequest = async (e, t) => {
    var o = new Protocol_1.Aki.Protocol.Txu,
        t = (o.Pxu = e, o.Axu = t, await Net_1.Net.CallAsync(27087, o));
    return t ? (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 27887) : ModelManager_1.ModelManager.InventoryModel.UpdatePhantomManageConfig(e, t), t.Q4n) : Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError
};
//# sourceMappingURL=InventoryController.js.map