"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMainButtonItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballMainButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.awi = 0, this.l4e = void 0, this.rMt = void 0, this.aJd = void 0, this.MAm =
            void 0, this.zDg = void 0, this.ije = () => {
                this.rMt?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.ije]
        ]
    }
    SetConfigData(t) {
        t.FunctionId && (this.awi = t.FunctionId), t.ShowRedDot && (this.aJd = t.ShowRedDot), t
            .SetTextCallback && (this.MAm = t.SetTextCallback), t.OnClickCallback && (this.rMt = t
                .OnClickCallback), t.ShowCallback && (this.zDg = t.ShowCallback), t.RedDotName && (this.l4e = t
                .RedDotName)
    }
    SetButtonState() {
        var t = ModelManager_1.ModelManager.FunctionModel.IsOpen(this.awi),
            i = !this.zDg || this.zDg();
        this.SetUiActive(t && i)
    }
    SetProgressText() {
        this.MAm ? this.MAm(this.GetText(2)) : this.GetText(2)
            ?.SetText("")
    }
    SetRedDot() {
        this.aJd ? this.GetItem(1)
            ?.SetUIActive(this.aJd()) : this.l4e || this.GetItem(1)
            ?.SetUIActive(!1)
    }
    BindRedDot() {
        this.l4e && RedDotController_1.RedDotController.BindRedDot(this.l4e, this.GetItem(1))
    }
    UnBindRedDot() {
        this.l4e && RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, this.GetItem(1))
    }
    Clear() {
        this.rMt = void 0, this.aJd = void 0, this.MAm = void 0, this.zDg = void 0, this.UnBindRedDot()
    }
}
exports.PinballMainButtonItem = PinballMainButtonItem;
//# sourceMappingURL=PinballMainButtonItem.js.map
