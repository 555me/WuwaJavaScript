"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildInfoDescItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class VillageInfrBuildInfoDescItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        this.GetText(0)
            .ShowTextNew(e)
    }
}
exports.VillageInfrBuildInfoDescItem = VillageInfrBuildInfoDescItem;
//# sourceMappingURL=VillageInfrBuildInfoDescItem.js.map
