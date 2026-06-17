"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapVerticalLayoutItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class MapVerticalLayoutItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.PHm = () => {
            this.Pe?.OnBtnClickCb?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UITexture],
            [4, UE.UISprite],
            [5, UE.UISprite]
        ], this.BtnBindInfo = [
            [2, this.PHm]
        ]
    }
    Refresh(t, i, s) {
        (this.Pe = t)
        .LeftText ? this.GetText(0)
            .SetText(t.LeftText) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.LeftTextId), t
            .RightText ? (this.GetText(1)
                .SetUIActive(!0), this.GetText(1)
                .SetText(t.RightText)) : t.RightTextId ? (this.GetText(1)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.RightTextId)) : this
            .GetText(1)
            .SetUIActive(!1), this.GetButton(2)
            .RootUIComp.SetUIActive(t.ShowBtnHelp), this.GetTexture(3)
            .SetUIActive(t.ShowIcon), this.GetSprite(4)
            .SetUIActive(t.ShowSprite), this.GetSprite(5)
            .SetUIActive(t.ShowScaleIcon ?? !1), t.ShowScaleIcon && this.SetSpriteByPath(t.ScaleIconPath, this
                .GetSprite(5), !0)
    }
}
exports.MapVerticalLayoutItem = MapVerticalLayoutItem;
//# sourceMappingURL=MapVerticalLayoutItem.js.map
