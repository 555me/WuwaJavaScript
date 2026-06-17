"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsFunctionButtonItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SurvivorsFunctionButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnBtnClickedCallback = void 0, this.bGd = () => {
            this.OnBtnClickedCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.bGd]
        ]
    }
    OnStart() {
        this.SetNewItemVisible(!1), this.SetRedDotVisible(!1)
    }
    SetRedDotVisible(t) {
        this.GetItem(1)
            .SetUIActive(t)
    }
    SetNewItemVisible(t) {
        this.GetItem(2)
            .SetUIActive(t)
    }
    SetDescText(t, ...e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t, ...e)
    }
    SetFunction(t) {
        this.OnBtnClickedCallback = t
    }
}
exports.SurvivorsFunctionButtonItem = SurvivorsFunctionButtonItem;
//# sourceMappingURL=SurvivorsFunctionButtonItem.js.map
