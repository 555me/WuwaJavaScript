"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotTrackToggle = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class AutoPilotTrackToggle extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.nx = t, this.t7m = void 0, this.i7m = t => {
            this.t7m?.(1 === t), this.gno(t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.i7m]
        ]
    }
    SetTrackToggleCallback(t) {
        this.t7m = t
    }
    SetTrackToggleState(t, i) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(t, i), i || this.gno(t)
    }
    gno(t) {
        switch (t) {
            case 1:
                LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), "AutoPilot_NavigationCancel"), this
                    .GetSprite(3)
                    ?.SetUIActive(!1), this.GetExtendToggle(0)
                    ?.SetSelfInteractive(!0);
                break;
            case 0:
                LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), this.nx.IsNeedCustomMarkCreate() ?
                        "AutoPilot_MarkToGuide" : "AutoPilot_NavigationConfirm"), this.GetSprite(3)
                    ?.SetUIActive(!0), this.GetExtendToggle(0)
                    ?.SetSelfInteractive(!0);
                break;
            case 2:
                LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), this.nx.IsNeedCustomMarkCreate() ?
                        "AutoPilot_MarkToGuide" : "AutoPilot_NavigationConfirm"), this.GetSprite(3)
                    ?.SetUIActive(!0), this.GetExtendToggle(0)
                    ?.SetSelfInteractive(!1)
        }
    }
    GetIsInteractive() {
        return !!this.RootItem && !!this.RootItem.IsUIActiveSelf() && 2 !== this.GetExtendToggle(0)
            ?.GetToggleState()
    }
}
exports.AutoPilotTrackToggle = AutoPilotTrackToggle;
//# sourceMappingURL=AutoPilotTrackToggle.js.map
