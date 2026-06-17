"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemVillageInfrDelivery = void 0;
const VillageInfrController_1 = require("../../../Module/VillageInfr/VillageInfrController"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemVillageInfrDelivery extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, l) {
        var r = e.VillageInfrBuildStage,
            e = e.VillageInfrDeliveryUiCamera ?? "",
            i = "Village" === r.Type ? 2 : 1,
            r = "Village" === r.Type ? r.Level : r.Id;
        return void 0 !== await VillageInfrController_1.VillageInfrController
            .OpenVillageInfrWorldBuildViewAsync(i, r, e)
    }
    GetViewName(e) {
        return "VillageInfrWorldBuildView"
    }
}
exports.OpenSystemVillageInfrDelivery = OpenSystemVillageInfrDelivery;
//# sourceMappingURL=OpenSystemVillageInfrDelivery.js.map
