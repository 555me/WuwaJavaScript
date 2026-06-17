"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToMapWithMarkCheck = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WorldMapController_1 = require("../../WorldMap/WorldMapController"),
    SkipTask_1 = require("./SkipTask");
class SkipToMapWithMarkCheck extends SkipTask_1.SkipTask {
    OnRun(r, e) {
        e = Number(e);
        if (void 0 !== e && !ModelManager_1.ModelManager.MapModel.IsConfigMarkIdUnlock(e))
        return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                "FunctionDisable");
        e = {
            MarkId: e,
            MarkType: Number(r),
            OpenFogId: 0
        };
        WorldMapController_1.WorldMapController.OpenView(2, !1, e), this.Finish()
    }
}
exports.SkipToMapWithMarkCheck = SkipToMapWithMarkCheck;
//# sourceMappingURL=SkipTaskMapWithMarkCheck.js.map
