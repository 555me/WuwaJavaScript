"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardDetailLockItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class CardDetailLockItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Desc, e.RemainRound)
    }
}
exports.CardDetailLockItem = CardDetailLockItem;
//# sourceMappingURL=CardDetailLockItem.js.map
