"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventBvbPlayerOperationConstraint = void 0;
const UiManager_1 = require("../../Ui/UiManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventBvbPlayerOperationConstraint extends LevelGeneralBase_1.LevelEventBase
{

    ExecuteNew(e, r)
    {

        var t;
        e && (t = UiManager_1.UiManager.GetViewByName("PhantomArenaBattleView")) && ((t = t.OpenParam).GuideManager.RegisterGuideInterface(this), t.GuideManager.RegisterBehaviorTreeGuideData(e))
    }
    FinishCurrentGuide()
    {

        this.FinishExecute(!0)
    }
    ExitCurrentGuide()
    {

        this.FinishExecute(!1)
    }
}
exports.LevelEventBvbPlayerOperationConstraint = LevelEventBvbPlayerOperationConstraint;
//# sourceMappingURL=LevelEventBvbPlayerOperationConstraint.js.map
