"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckMatchThreeBoardHasComponent = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckMatchThreeBoardHasComponent extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var o;
        return 0 !== e.LimitParams.size && void 0 !== (e = e.LimitParams.get("ComponentType")) && void 0 !== (o = ControllerHolder_1.ControllerHolder.MatchThreeController.CurrentPresenter) && (e = Number.parseInt(e, 10), !(Number.isNaN(e) || !o.Board.HasPieceWithComponentType(e)))
    }
}
exports.LevelConditionCheckMatchThreeBoardHasComponent = LevelConditionCheckMatchThreeBoardHasComponent;
//# sourceMappingURL=LevelConditionCheckMatchThreeBoardHasComponent.js.map
