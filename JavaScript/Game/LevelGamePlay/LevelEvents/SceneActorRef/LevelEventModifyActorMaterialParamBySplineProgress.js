"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventModifyActorMaterialParamBySplineProgress = void 0;
const LevelGamePlayUtils_1 = require("../../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../../LevelGeneralBase");
class LevelEventModifyActorMaterialParamBySplineProgress extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, l) {
        l = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, l)
            ?.Entity?.CheckGetComponent(177);
        l && l.HandleModifyActorMaterialParamBySplineProgress(e)
    }
}
exports.LevelEventModifyActorMaterialParamBySplineProgress = LevelEventModifyActorMaterialParamBySplineProgress;
//# sourceMappingURL=LevelEventModifyActorMaterialParamBySplineProgress.js.map
