"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckMatchThreeSmallSkillCharged = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckMatchThreeSmallSkillCharged extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, l)
    {
        var r = ControllerHolder_1.ControllerHolder.MatchThreeController.CurrentPresenter;
        return void 0 !== r && 0 !== (r = r.CollectSkillPoints()).length && r[0].Charged
    }
}
exports.LevelConditionCheckMatchThreeSmallSkillCharged = LevelConditionCheckMatchThreeSmallSkillCharged;
//# sourceMappingURL=LevelConditionCheckMatchThreeSmallSkillCharged.js.map
