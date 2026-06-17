"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRewardTabItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class SurvivorsRewardTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.pua = void 0, this.Mua = () => {
            this.pua?.ClickedCallback?.(this.pua)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Mua]
        ]
    }
    SetToggleState(t, e) {
        t = t ? 1 : 0;
        this.GetExtendToggle(1)
            .SetToggleState(t, e)
    }
    Sua(t) {
        this.GetItem(2)
            .SetUIActive(t)
    }
    RefreshRedDot() {
        var t = this.pua?.RefreshRedDot?.(this.pua) ?? !1;
        this.Sua(t)
    }
    Refresh(t, e, s) {
        (this.pua = t)
        .NameTextId && this.GetText(0)
            ?.ShowTextNew(t.NameTextId), this.RefreshRedDot()
    }
    GetKey(t, e) {
        return t.Type
    }
}
exports.SurvivorsRewardTabItem = SurvivorsRewardTabItem;
//# sourceMappingURL=SurvivorsRewardTabItem.js.map
