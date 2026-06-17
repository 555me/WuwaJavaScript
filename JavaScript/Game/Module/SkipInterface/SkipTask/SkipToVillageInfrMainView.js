"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToVillageInfrMainView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    VillageInfrController_1 = require("../../VillageInfr/VillageInfrController"),
    SkipTask_1 = require("./SkipTask");
class SkipToVillageInfrMainView extends SkipTask_1.SkipTask {
    OnRun(e) {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10150) ? VillageInfrController_1.VillageInfrController
            .OpenVillageInfrMainView() : ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId(e), this.Finish()
    }
}
exports.SkipToVillageInfrMainView = SkipToVillageInfrMainView;
//# sourceMappingURL=SkipToVillageInfrMainView.js.map
