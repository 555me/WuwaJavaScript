"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureAreaCameraSelectionItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurnitureAreaCameraSelectionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PreBtnClickDelegate = void 0, this.NextBtnClickDelegate = void 0, this.i8g =
        () => {
            this.PreBtnClickDelegate?.()
        }, this.hrd = () => {
            this.NextBtnClickDelegate?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.i8g],
            [4, this.hrd]
        ]
    }
    Refresh(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
}
exports.FurnitureAreaCameraSelectionItem = FurnitureAreaCameraSelectionItem;
//# sourceMappingURL=FurnitureAreaCameraSelectionItem.js.map
