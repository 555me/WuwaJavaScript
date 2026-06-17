"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureAreaLockTipItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurnitureAreaLockTipItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.beg = void 0, this.Leg = () => {
            this.beg?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.Leg]
        ]
    }
    Refresh(e, i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e), this.beg = i
    }
}
exports.FurnitureAreaLockTipItem = FurnitureAreaLockTipItem;
//# sourceMappingURL=FurnitureAreaLockTipItem.js.map
