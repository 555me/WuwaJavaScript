"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePhantomDotItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikePhantomDotItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh(e, t, r) {
        this.GetItem(0)
            .SetUIActive(t)
    }
    OnDeselected(e) {
        this.GetItem(0)
            .SetUIActive(!1)
    }
    OnSelected(e) {
        this.GetItem(0)
            .SetUIActive(!0)
    }
}
exports.RoguelikePhantomDotItem = RoguelikePhantomDotItem;
//# sourceMappingURL=RoguelikePhantomDotItem.js.map
