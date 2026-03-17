"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomSmartDiscardPopupView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    InventoryDefine_1 = require("../InventoryDefine"),
    HELP_ID = 532;
class PhantomSmartDiscardPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.C0t = void 0, this.ConfigData = void 0, this.ulC = !1, this.clC = !1, this.VgC = [], this.HgC = [], this.dlC = [], this.l0C = !1, this.NvC = void 0, this.pcr = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
        }, this.mlC = () => {
            var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet);
            e && e.has(2) || ((e = e ?? new Set).add(2), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet, e), (e = new LogReportDefine_1.PhantomDiscardPlanSmartDiscardReport).i_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)), ControllerHolder_1.ControllerHolder.InventoryController.OpenManageConfigNewView()
        }, this.flC = e => {
            var t = ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID);
            t && this.l0C ? (this.ulC = 1 === e, this.glC(), (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet)) && e.has(3) || ((e = e ?? new Set).add(3), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet, e), (e = new LogReportDefine_1.PhantomDiscardPlanSmartDiscardReport).i_type = 3, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))) : (e = t ? "PrefabTextItem_18455432_Text" : "PhantomManagementLocked_Tips", this.GetExtendToggle(3)?.SetToggleState(0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e))
        }, this.ClC = e => {
            var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet);
            t && t.has(1) || ((t = t ?? new Set).add(1), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet, t), (t = new LogReportDefine_1.PhantomDiscardPlanSmartDiscardReport).i_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)), this.clC = 1 === e, this.glC()
        }, this.L3e = () => {
            0 === this.dlC.length ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("NoPhantomDiscarded_Tips") : this.plC()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIButtonComponent],
            [3, UE.UIExtendToggle],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.pcr],
            [2, this.mlC],
            [3, this.flC],
            [1, this.ClC],
            [6, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        this.NvC = new PhantomSmartDiscardPopupActivatePanel, await this.NvC.CreateByActorAsync(this.GetItem(4).GetOwner()), this.C0t = this.OpenParam, this.ConfigData = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData(), ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID) && !this.ConfigData.CheckHasInited() && await ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanUsePlan(), this.GetButton(6)?.SetCanClickWhenDisable(!0)
    }
    OnBeforeShow() {
        this.jgC(), this.vlC(), this.glC()
    }
    glC() {
        this.dlC = this.ylC();
        var e = this.dlC.length,
            t = this.GetText(5);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "PrefabTextItem_1413403477_Text", this.dlC.length), this.GetButton(6).SetSelfInteractive(0 < e)
    }
    jgC() {
        this.VgC = this.ConfigData.GetPhantomSmartDiscardRecommendPlan(), this.HgC = this.ConfigData.GetPhantomSmartDiscardUserPlan()
    }
    vlC() {
        var e;
        let t = !1;
        for ([, e] of this.ConfigData.IsUsingMap)
            if (e) {
                t = !0;
                break
            } this.l0C = t, this.NvC.SetUiActive(!t), t || (this.ulC = !1, this.GetExtendToggle(3)?.SetToggleState(0))
    }
    ylC() {
        const t = new Set;
        return this.clC && this.VgC.forEach(e => {
            t.add(e)
        }), this.ulC && this.HgC.forEach(e => {
            t.add(e)
        }), Array.from(t)
    }
    plC() {
        var e = this.dlC.map(e => e);
        const t = new LogReportDefine_1.PhantomDiscardPlanSmartDiscardConfirmReport;
        e = {
            Title: "PhantomFilterDiscardConfirmTitle",
            SubTitle: "PhantomFilterDiscardDisplayTips",
            PhantomUniqueIdList: e.map(e => e.GetUniqueId()),
            OnCancel: () => {
                t.i_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t), this.ElC()
            },
            OnConfirm: () => {
                t.i_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t);
                var e = this.dlC.map(e => e.GetUniqueId());
                ControllerHolder_1.ControllerHolder.InventoryController.ShowPhantomDiscardFusionTip(e).then(e => {
                    e && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("PhantomProject_Warning07"), this.CloseMe())
                })
            },
            LeftTxtKey: "PhantomFilterButtonText_Confirm",
            RightTxtKey: "PhantomFilterButtonText_Merge"
        };
        UiManager_1.UiManager.OpenView("PhantomBatchConfirmPopupView", e)
    }
    async ElC() {
        var e = this.dlC.map(e => e.GetUniqueId());
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(e, Protocol_1.Aki.Protocol.Fxu.Proto_Disuse) && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("PhantomProject_Warning07"), this.C0t?.OnConfirm?.(), this.CloseMe())
    }
}
exports.PhantomSmartDiscardPopupView = PhantomSmartDiscardPopupView;
class PhantomSmartDiscardPopupActivatePanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID) ? "PrefabTextItem_18455432_Text" : "PhantomManagementLocked_Tips";
        this.GetText(1)?.ShowTextNew(e)
    }
}
//# sourceMappingURL=PhantomSmartDiscardPopupView.js.map