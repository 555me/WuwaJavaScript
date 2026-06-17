"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckSystemState = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ICondition_1 = require("../../../UniverseEditor/Interface/ICondition"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityEncircleController_1 = require("../../Module/Activity/ActivityContent/Encircle/ActivityEncircleController"),
    ActivityManager_1 = require("../../Module/Activity/ActivityManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckSystemState extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r) {
        if (!e) return !1;
        var t = e.Config;
        switch (t.Type) {
            case ICondition_1.ECheckSystemStateType.TrackMoonBuilding:
                var i = ModelManager_1.ModelManager.MoonChasingBuildingModel.GetBuildingDataById(t.BuildingId);
                return t.IsBuilt === i.IsBuild;
            case ICondition_1.ECheckSystemStateType.EncircleLevelComplete:
                i = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
                return i ? t.IsCompleted === i.CheckChallengeComplete(t.EncircleLevelId) : !1;
            case ICondition_1.ECheckSystemStateType.SpringFestivalAtmosphereLevel:
                return ModelManager_1.ModelManager.SpringManorModel.GetAtmosphereLevel() >= t.AtmosphereLevel;
            case ICondition_1.ECheckSystemStateType.DropCatchGameplayCompleteLevel:
                return ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks
                        .Proto_DropCatchActivity)
                    .CheckLevelCompleted(t.LevelId);
            case ICondition_1.ECheckSystemStateType.VillageInfrLevel:
                return ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel() >= t.Level;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckSystemState = LevelConditionCheckSystemState;
//# sourceMappingURL=LevelConditionCheckSystemState.js.map
