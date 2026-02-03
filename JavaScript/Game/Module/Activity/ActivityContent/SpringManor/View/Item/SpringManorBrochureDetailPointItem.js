"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorBrochureDetailPointItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class SpringManorBrochureDetailPointItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    Refresh(e, t, r) {
        this.Pyg(t)
    }
    Pyg(e) {
        this.GetSprite(1)?.SetUIActive(e)
    }
    OnSelected(e) {
        this.Pyg(!0)
    }
    OnDeselected(e) {
        this.Pyg(!1)
    }
}
exports.SpringManorBrochureDetailPointItem = SpringManorBrochureDetailPointItem;
//# sourceMappingURL=SpringManorBrochureDetailPointItem.js.map