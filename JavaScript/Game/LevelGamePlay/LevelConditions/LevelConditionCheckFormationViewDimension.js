"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckFormationViewDimension = void 0;
const UiManager_1 = require("../../Ui/UiManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckFormationViewDimension extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, i)
    {
        return 0 !== e.LimitParams.size && void 0 !== (e = e.LimitParams.get("Dimension")) && (2 === (e = Number.parseInt(e, 10)) ? UiManager_1.UiManager.IsViewOpen("Formation2DView") : 3 === e && UiManager_1.UiManager.IsViewOpen("Formation3DView"))
    }
}
exports.LevelConditionCheckFormationViewDimension = LevelConditionCheckFormationViewDimension;
//# sourceMappingURL=LevelConditionCheckFormationViewDimension.js.map
