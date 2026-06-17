"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryAttrItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class HonamiStoryAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Tzm = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [4, UE.UIText],
            [3, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    Refresh(t, i, r) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name), this.SetTextureByPath(t.IconPath, this
            .GetTexture(0));
        var s = t.NewValue !== t.OldValue;
        let e = t.OldValue.toString(),
            o = t.NewValue.toString();
        t.IsPercent && (U = 0 === t.OldValue ? 0 : 1, e = (t.OldValue / 100)
                .toFixed(U) + "%", U = 0 === t.NewValue ? 0 : 1, o = (t.NewValue / 100)
                .toFixed(U) + "%"), this.GetText(2)
            .SetText(e);
        var U = this.GetText(4);
        U.SetText(o), this.Tzm || (this.Tzm = U.Color), s ? (s = t.NewValue < t.OldValue ? U.changeColor : this
            .Tzm, U.SetColor(s)) : U.SetColor(UE.Color.FromHex("#ffffff"))
    }
}
exports.HonamiStoryAttrItem = HonamiStoryAttrItem;
//# sourceMappingURL=HonamiStoryAttrItem.js.map
