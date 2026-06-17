"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelStarItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class TrapDefenseLevelStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh(e) {
        this.ItemData = e, this.GetItem(0)
            ?.SetUIActive(e)
    }
}
exports.TrapDefenseLevelStarItem = TrapDefenseLevelStarItem;
//# sourceMappingURL=TrapDefenseLevelStarItem.js.map
