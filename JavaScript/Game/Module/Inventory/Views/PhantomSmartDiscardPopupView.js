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
        super(...arguments), this.C0t = void 0, this.ConfigData = void 0, this.v_C = !1, this.y_C = !1, this
            .vSC = [], this.ySC = [], this.S_C = [], this.xIC = !1, this.IDC = void 0, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
            }, this.M_C = () => {
                var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .PhantomDiscardPlanRecycleSet);
                e && e.has(2) || ((e = e ?? new Set)
                        .add(2), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet, e), (e = new LogReportDefine_1
                            .PhantomDiscardPlanSmartDiscardReport)
                        .i_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)),
                    ControllerHolder_1.ControllerHolder.InventoryController.OpenManageConfigNewView()
            }, this.E_C = e => {
                var t = ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1
                    .MANAGE_CONFIG_FUNCTION_ID);
                t && this.xIC ? (this.v_C = 1 === e, this.I_C(), (e = LocalStorage_1.LocalStorage.GetPlayer(
                    LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet)) && e.has(
                    3) || ((e = e ?? new Set)
                    .add(3), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet, e), (e =
                        new LogReportDefine_1.PhantomDiscardPlanSmartDiscardReport)
                    .i_type = 3, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))) : (
                    e = t ? "PrefabTextItem_18455432_Text" : "PhantomManagementLocked_Tips", this
                    .GetExtendToggle(3)
                    ?.SetToggleState(0), ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId(e))
            }, this.T_C = e => {
                var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .PhantomDiscardPlanRecycleSet);
                t && t.has(1) || ((t = t ?? new Set)
                        .add(1), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.PhantomDiscardPlanRecycleSet, t), (t = new LogReportDefine_1
                            .PhantomDiscardPlanSmartDiscardReport)
                        .i_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)), this
                    .y_C = 1 === e, this.I_C()
            }, this.L3e = () => {
                0 === this.S_C.length ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("NoPhantomDiscarded_Tips") : this.R_C()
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
            [2, this.M_C],
            [3, this.E_C],
            [1, this.T_C],
            [6, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        this.IDC = new PhantomSmartDiscardPopupActivatePanel, await this.IDC.CreateByActorAsync(this.GetItem(4)
                .GetOwner()), this.C0t = this.OpenParam, this.ConfigData = ModelManager_1.ModelManager
            .PhantomBattleModel.GetPhantomConfigData(), ModelManager_1.ModelManager.FunctionModel.IsOpen(
                InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID) && !this.ConfigData.CheckHasInited() &&
            await ControllerHolder_1.ControllerHolder.PhantomBattleController.RequestPhBaPlanUsePlan(), this
            .GetButton(6)
            ?.SetCanClickWhenDisable(!0)
    }
    OnBeforeShow() {
        this.SSC(), this.b_C(), this.I_C()
    }
    I_C() {
        this.S_C = this.L_C();
        var e = this.S_C.length,
            t = this.GetText(5);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "PrefabTextItem_1413403477_Text", this.S_C.length), this
            .GetButton(6)
            .SetSelfInteractive(0 < e)
    }
    SSC() {
        this.vSC = this.ConfigData.GetPhantomSmartDiscardRecommendPlan(), this.ySC = this.ConfigData
            .GetPhantomSmartDiscardUserPlan()
    }
    b_C() {
        var e;
        let t = !1;
        for ([, e] of this.ConfigData.IsUsingMap)
            if (e) {
                t = !0;
                break
            } this.xIC = t, this.IDC.SetUiActive(!t), t || (this.v_C = !1, this.GetExtendToggle(3)
            ?.SetToggleState(0))
    }
    L_C() {
        const t = new Set;
        return this.y_C && this.vSC.forEach(e => {
            t.add(e)
        }), this.v_C && this.ySC.forEach(e => {
            t.add(e)
        }), Array.from(t)
    }
    R_C() {
        var e = this.S_C.map(e => e);
        const t = new LogReportDefine_1.PhantomDiscardPlanSmartDiscardConfirmReport;
        e = {
            Title: "PhantomFilterDiscardConfirmTitle",
            SubTitle: "PhantomFilterDiscardDisplayTips",
            PhantomUniqueIdList: e.map(e => e.GetUniqueId()),
            OnMiddle: () => {
                t.i_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t), this
                    .A_C()
            },
            OnRight: () => {
                t.i_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t);
                var e = this.S_C.map(e => e.GetUniqueId());
                ControllerHolder_1.ControllerHolder.InventoryController.ShowPhantomDiscardFusionTip(e)
                    .then(e => {
                        e && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                            "PhantomProject_Warning07"), this.CloseMe())
                    })
            },
            MiddleTxtKey: "PhantomFilterButtonText_Confirm",
            RightTxtKey: "PhantomFilterButtonText_Merge"
        };
        UiManager_1.UiManager.OpenView("PhantomBatchConfirmPopupView", e)
    }
    async A_C() {
        var e = this.S_C.map(e => e.GetUniqueId());
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(e, Protocol_1
            .Aki.Protocol.Fxu.Proto_Disuse) && (ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId("PhantomProject_Warning07"), this.C0t?.OnConfirm?.(), this.CloseMe())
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
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(InventoryDefine_1.MANAGE_CONFIG_FUNCTION_ID) ?
            "PrefabTextItem_18455432_Text" : "PhantomManagementLocked_Tips";
        this.GetText(1)
            ?.ShowTextNew(e)
    }
}
//# sourceMappingURL=PhantomSmartDiscardPopupView.js.map
