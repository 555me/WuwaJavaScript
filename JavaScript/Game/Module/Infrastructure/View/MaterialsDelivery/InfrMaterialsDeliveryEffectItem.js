"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrMaterialsDeliveryEffectItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class InfrMaterialsDeliveryEffectItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        this.GetText(0)
            .SetText(e)
    }
}
exports.InfrMaterialsDeliveryEffectItem = InfrMaterialsDeliveryEffectItem;
//# sourceMappingURL=InfrMaterialsDeliveryEffectItem.js.map
