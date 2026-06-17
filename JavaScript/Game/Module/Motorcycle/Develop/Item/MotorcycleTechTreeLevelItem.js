"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeLevelItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleTechTreeLevelItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(e, r, t) {
        e = e.TargetLevel <= e.CurLevel;
        this.GetSprite(0)
            .SetUIActive(e)
    }
}
exports.MotorcycleTechTreeLevelItem = MotorcycleTechTreeLevelItem;
//# sourceMappingURL=MotorcycleTechTreeLevelItem.js.map
