"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckSystemState = void 0;
const ICondition_1 = require("../../../UniverseEditor/Interface/ICondition"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityEncircleController_1 = require("../../Module/Activity/ActivityContent/Encircle/ActivityEncircleController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckSystemState extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r) {
        if (!e) return !1;
        var t = e.Config;
        switch (t.Type) {
            case ICondition_1.ECheckSystemStateType.TrackMoonBuilding:
                var n = ModelManager_1.ModelManager.MoonChasingBuildingModel.GetBuildingDataById(t.BuildingId);
                return t.IsBuilt === n.IsBuild;
            case ICondition_1.ECheckSystemStateType.EncircleLevelComplete:
                n = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
                return n ? t.IsCompleted === n.CheckChallengeComplete(t.EncircleLevelId) : !1;
            case ICondition_1.ECheckSystemStateType.SpringFestivalAtmosphereLevel:
                return ModelManager_1.ModelManager.SpringManorModel.GetAtmosphereLevel() >= t.AtmosphereLevel;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckSystemState = LevelConditionCheckSystemState;
//# sourceMappingURL=LevelConditionCheckSystemState.js.map