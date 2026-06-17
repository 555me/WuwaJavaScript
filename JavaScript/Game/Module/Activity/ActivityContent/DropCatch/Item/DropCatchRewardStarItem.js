"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRewardStarItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class DropCatchRewardStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    Refresh(r, t, e) {
        this.GetSprite(0)
            .SetUIActive(!0), this.GetSprite(1)
            .SetUIActive(r)
    }
}
exports.DropCatchRewardStarItem = DropCatchRewardStarItem;
//# sourceMappingURL=DropCatchRewardStarItem.js.map
