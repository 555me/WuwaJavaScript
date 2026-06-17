"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemVillageInfrBuildSuccessView = void 0;
const VillageInfrController_1 = require("../../../Module/VillageInfr/VillageInfrController"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemVillageInfrBuildSuccessView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, i) {
        e = e.VillageInfrBuildStage;
        let l = void 0;
        return "Tree" === e.Type ? l = await VillageInfrController_1.VillageInfrController
            .OpenVillageInfrMainView({
                BuildFinishParam: {
                    SelectType: 1,
                    SelectId: e.Id
                }
            }) : UiManager_1.UiManager.OpenView("VillageInfrBuildFinishTipView", {
                SelectType: 2,
                SelectId: e.Level
            }), void 0 !== l
    }
    GetViewName(e) {
        return "Tree" === e.VillageInfrBuildStage.Type ? "VillageInfrMainView" : "VillageInfrBuildFinishTipView"
    }
}
exports.OpenSystemVillageInfrBuildSuccessView = OpenSystemVillageInfrBuildSuccessView;
//# sourceMappingURL=OpenSystemVillageInfrBuildSuccessView.js.map
