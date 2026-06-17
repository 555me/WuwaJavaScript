"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchStarItemView = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class DropCatchStarItemView extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    Refresh(t) {
        this.GetSprite(1)
            ?.SetUIActive(t)
    }
}
exports.DropCatchStarItemView = DropCatchStarItemView;
//# sourceMappingURL=DropCatchStarItemView.js.map
