"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckWeeklyChallenge = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckWeeklyChallenge extends LevelGeneralBase_1.LevelConditionBase {
    Check() {
        var e = ModelManager_1.ModelManager.FunctionModel,
            a = ModelManager_1.ModelManager.WeeklyChallengeModel;
        return !(!e || !a) && e.IsOpen(10155) && 0 !== a.WeeklyConfigId
    }
}
exports.LevelConditionCheckWeeklyChallenge = LevelConditionCheckWeeklyChallenge;
//# sourceMappingURL=LevelConditionCheckWeeklyChallenge.js.map
