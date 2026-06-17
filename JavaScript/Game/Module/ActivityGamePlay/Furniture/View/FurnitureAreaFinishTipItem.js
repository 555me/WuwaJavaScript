"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureAreaFinishTipItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurnitureAreaFinishTipItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    Refresh(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
}
exports.FurnitureAreaFinishTipItem = FurnitureAreaFinishTipItem;
//# sourceMappingURL=FurnitureAreaFinishTipItem.js.map
