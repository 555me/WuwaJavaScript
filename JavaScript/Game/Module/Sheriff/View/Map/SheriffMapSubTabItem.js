"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffMapSubTabItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class SheriffMapSubTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.ClickCallBack = void 0, this.jbe = () => {
            this.Pe && this.ClickCallBack?.(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(t, s, i) {
        this.Pe = t, this.GetText(2)
            ?.SetText(t.TabTxt), this.TrySetSpriteByPath(t.TabIcon, this.GetSprite(1), !1), this.GetItem(3)
            .SetUIActive(!t.IsFinished), this.GetItem(4)
            .SetUIActive(t.IsFinished)
    }
}
exports.SheriffMapSubTabItem = SheriffMapSubTabItem;
//# sourceMappingURL=SheriffMapSubTabItem.js.map
