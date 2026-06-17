"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMainChapterProgressItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class PinballMainChapterProgressItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UISprite],
            [0, UE.UISprite]
        ]
    }
    Refresh(e, r, t) {
        this.GetSprite(1)
            .SetUIActive(1 === e.PassStatus), this.GetSprite(0)
            .SetUIActive(0 === e.PassStatus)
    }
}
exports.PinballMainChapterProgressItem = PinballMainChapterProgressItem;
//# sourceMappingURL=PinballMainChapterProgressItem.js.map
