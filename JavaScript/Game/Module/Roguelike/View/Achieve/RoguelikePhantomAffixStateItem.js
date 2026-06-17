"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePhantomAffixStateItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikePhantomAffixStateItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    Refresh(t, e, r) {
        this.df0(t.IsUnlock)
    }
    df0(t) {
        this.GetItem(0)
            .SetUIActive(t), this.GetItem(1)
            .SetUIActive(!t)
    }
}
exports.RoguelikePhantomAffixStateItem = RoguelikePhantomAffixStateItem;
//# sourceMappingURL=RoguelikePhantomAffixStateItem.js.map
