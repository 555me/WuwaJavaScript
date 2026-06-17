"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabMachineCaptionPanel = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class DollGrabMachineCaptionPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xpt = () => {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.PauseDollGrabMachine()
        }, this.epp = () => {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.PauseDollGrabMachine(!0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIHorizontalLayout]
        ], this.BtnBindInfo = [
            [3, this.xpt],
            [2, this.epp]
        ]
    }
    OnBeforeCreate() {
        this.RootItem?.SetUIActive(!0)
    }
}
exports.DollGrabMachineCaptionPanel = DollGrabMachineCaptionPanel;
//# sourceMappingURL=DollGrabMachineCaptionPanel.js.map
