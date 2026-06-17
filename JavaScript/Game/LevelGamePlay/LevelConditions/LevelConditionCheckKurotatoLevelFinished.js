"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckKurotatoLevelFinished = void 0;
const ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckKurotatoLevelFinished extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, t) {
        var r;
        return !!e.LimitParams && !!(e = e.LimitParams.get("LevelId")) && !!(r = ActivityControllerHolder_1
            .ActivityControllerHolder.KurotatoActivityController?.GetActivityData()) && r.IsLevelFinished(
            parseInt(e))
    }
}
exports.LevelConditionCheckKurotatoLevelFinished = LevelConditionCheckKurotatoLevelFinished;
//# sourceMappingURL=LevelConditionCheckKurotatoLevelFinished.js.map
