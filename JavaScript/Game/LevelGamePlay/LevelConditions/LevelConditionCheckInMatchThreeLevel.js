"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckInMatchThreeLevel = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckInMatchThreeLevel extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var l;
        return 0 !== e.LimitParams.size && void 0 !== (e = e.LimitParams.get("LevelId")) && void 0 !== (l = ControllerHolder_1.ControllerHolder.MatchThreeController.Context) && l.LevelId === Number.parseInt(e, 10)
    }
}
exports.LevelConditionCheckInMatchThreeLevel = LevelConditionCheckInMatchThreeLevel;
//# sourceMappingURL=LevelConditionCheckInMatchThreeLevel.js.map
