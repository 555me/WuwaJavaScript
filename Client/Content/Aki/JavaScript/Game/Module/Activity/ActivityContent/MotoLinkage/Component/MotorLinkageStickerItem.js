"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorLinkageStickerItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class MotorLinkageStickerItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.l2f = 0, this.ClickToggleCallback = void 0, this.kqe = () => {
            0 !== this.l2f && this.ClickToggleCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e) {
        this.l2f = e;
        e = this.IsReceived();
        this.GetItem(1)?.SetUIActive(e)
    }
    IsReceived() {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData.IsStickerReceived(this.l2f)
    }
    SetToggleSelect(e, t) {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, t)
    }
}
exports.MotorLinkageStickerItem = MotorLinkageStickerItem;
//# sourceMappingURL=MotorLinkageStickerItem.js.map