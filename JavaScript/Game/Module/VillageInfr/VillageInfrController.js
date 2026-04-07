"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    VillageInfrActivityData_1 = require("./Data/VillageInfrActivityData"),
    VillageInfrActivityMainView_1 = require("./View/Activity/VillageInfrActivityMainView");
class VillageInfrController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_VillageInfrActivityMain"
    }
    OnCreateSubPageComponent(e) {
        return new VillageInfrActivityMainView_1.VillageInfrActivityMainView
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of [])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    OnCreateActivityData(e) {
        var r = new VillageInfrActivityData_1.VillageInfrActivityData;
        return ModelManager_1.ModelManager.VillageInfrModel.SetActivityData(r), r
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(23661, VillageInfrController.Ymf), Net_1.Net.Register(15271, VillageInfrController.wFC), Net_1.Net.Register(19048, VillageInfrController.PFC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(23661), Net_1.Net.UnRegister(15271), Net_1.Net.UnRegister(19048)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItem, VillageInfrController.KCi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountRefresh, VillageInfrController.qdi)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItem, VillageInfrController.KCi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountRefresh, VillageInfrController.qdi)
    }
    static async RequestInfrV2Info() {
        var e = Protocol_1.Aki.Protocol.hGC.create(),
            e = await Net_1.Net.CallAsync(18209, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21440) && (ModelManager_1.ModelManager.VillageInfrModel.SetData(e.F3m), !0)
    }
    static async RequestInfrV2LevelUp() {
        var e = Protocol_1.Aki.Protocol._GC.create(),
            e = await Net_1.Net.CallAsync(25728, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 15051)
    }
    static async RequestInfrV2TreeBuild(e) {
        var r = Protocol_1.Aki.Protocol.cGC.create(),
            e = (r.s5n = e, await Net_1.Net.CallAsync(27768, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20589)
    }
    static async RequestInfrV2ManualSwitchTraceTree(e) {
        var r = Protocol_1.Aki.Protocol.gGC.create(),
            r = (r.fcf = e, await Net_1.Net.CallAsync(28770, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 27127) && (ModelManager_1.ModelManager.VillageInfrModel.SetTraceTreeId(e), !0)
    }
    static async RequestInfrV2ManualCancelTraceTree() {
        var e = Protocol_1.Aki.Protocol.CGC.create(),
            e = await Net_1.Net.CallAsync(15639, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18314)
    }
    static async RequestInfrV2ScoreReward() {
        var e, r = ModelManager_1.ModelManager.VillageInfrModel.GetCanReceiveScoreRewardIds();
        return 0 !== r.length && ((e = Protocol_1.Aki.Protocol.SGC.create()).yfg = r, !!(e = await Net_1.Net.CallAsync(21724, e))) && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21952), !1) : (ModelManager_1.ModelManager.VillageInfrModel.SetScoreRewardData(r), !0))
    }
    static async RequestInfrV2TaskReward(e) {
        var r = Protocol_1.Aki.Protocol.EGC.create(),
            r = (r.B6n = e, await Net_1.Net.CallAsync(16101, r));
        return !!r && (r.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.G9n, 21949), !1) : (ModelManager_1.ModelManager.VillageInfrModel.SetTaskReceive(e), !0))
    }
    static async OpenVillageInfrMainView(e) {
        return UiManager_1.UiManager.OpenViewAsync("VillageInfrMainView", e)
    }
    static OpenVillageInfrWorldBuildView(e, r, t) {
        e = {
            SelectType: e,
            SelectId: r,
            ActionId: t
        };
        UiManager_1.UiManager.OpenView("VillageInfrWorldBuildView", e)
    }
}(exports.VillageInfrController = VillageInfrController).Ymf = e => {
    ModelManager_1.ModelManager.VillageInfrModel.UpdateActivityTask(e.vlu)
}, VillageInfrController.wFC = e => {
    ModelManager_1.ModelManager.VillageInfrModel.SetAllTreeData(e.$Es)
}, VillageInfrController.PFC = e => {
    ModelManager_1.ModelManager.VillageInfrModel.SetVillageData(e.j3m)
}, VillageInfrController.KCi = (e, r) => {
    ModelManager_1.ModelManager.VillageInfrModel.CanShowNewTip(e.s5n, e.m9n) && (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeIdByItemId(e.s5n), ModelManager_1.ModelManager.ItemModel.PushWaitVillageInfrTree(e))
}, VillageInfrController.qdi = (e, r, t) => {
    ModelManager_1.ModelManager.VillageInfrModel.CanShowNewTip(e.s5n, t) && (t = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeIdByItemId(e.s5n), ModelManager_1.ModelManager.ItemModel.PushWaitVillageInfrTree(t))
};
//# sourceMappingURL=VillageInfrController.js.map