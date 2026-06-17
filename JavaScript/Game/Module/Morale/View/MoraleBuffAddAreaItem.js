"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoraleBuffAddAreaItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class MoraleBuffAddAreaItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem]
        ]
    }
    Refresh(t) {
        this.ItemData = t, this.ItemData.IsAreaBuffActive() ? this.SetActiveState() : this.SetLockState()
    }
    SetActiveState() {
        this.Ydu(!0), this.Uar(!1), this.zdu(this.ItemData.Config.BuffActiveDesc), this.Jdu(1)
    }
    SetLockState() {
        this.Ydu(!1), this.Uar(!1), this.zdu(this.ItemData.Config.BuffLockDesc);
        this.Jdu(.3)
    }
    Ydu(t) {
        this.GetSprite(2)
            ?.SetUIActive(t)
    }
    zdu(t) {
        this.GetText(1)
            ?.ShowTextNew(t)
    }
    Jdu(t) {
        this.GetItem(0)
            ?.SetAlpha(t)
    }
    Uar(t) {
        this.GetItem(3)
            ?.SetUIActive(t)
    }
}
exports.MoraleBuffAddAreaItem = MoraleBuffAddAreaItem;
//# sourceMappingURL=MoraleBuffAddAreaItem.js.map
