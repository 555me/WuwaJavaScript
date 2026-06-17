"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffPopupRightItem = void 0;
const UE = require("ue"),
    PopupTypeRightItem_1 = require("../../../../Ui/Common/PopupTypeRightItem");
class SheriffPopupRightItem extends PopupTypeRightItem_1.PopupTypeRightItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.OnClickCloseBtn]
        ]
    }
    OnStart() {
        this.GetButton(4)
            ?.RootUIComp.SetUIActive(!1)
    }
    GetAttachParent() {
        return this.GetItem(0)
    }
    SetTitleIcon(t) {
        this.TrySetSpriteByPath(t, this.GetSprite(2), !1)
    }
    SetTitleText(t) {
        this.GetText(3)
            ?.SetText(t)
    }
}
exports.SheriffPopupRightItem = SheriffPopupRightItem;
//# sourceMappingURL=SheriffPopupRightItem.js.map
