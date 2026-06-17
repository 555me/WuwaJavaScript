"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballStarItemView = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class PinballStarItemView extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(e) {
        this.GetSprite(0)
            ?.SetUIActive(e)
    }
}
exports.PinballStarItemView = PinballStarItemView;
//# sourceMappingURL=PinballStarItemView.js.map
