"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkTaskTopItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class CyberPunkTaskTopItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PNo = void 0, this.wVc = void 0, this.fFo = () => {
            this.wVc?.()
        }, this._5e = () => {
            this.PNo?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.fFo],
            [3, this._5e]
        ]
    }
    SetOnClose(t) {
        this.PNo = t
    }
    SetOnHelp(t) {
        this.wVc = t
    }
    SetTitleByTextId(t, ...e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t, ...e)
    }
    SetTitleByText(t) {
        this.GetText(1)
            ?.SetText(t)
    }
    SetTitleIconByPath(t) {
        this.SetSpriteByPath(t, this.GetSprite(0), !1)
    }
}
exports.CyberPunkTaskTopItem = CyberPunkTaskTopItem;
//# sourceMappingURL=CyberPunkTaskTopItem.js.map
