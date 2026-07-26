"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventRemoveNpcGroupPerform = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
HoldingHandsController_1 = require("../../Module/HoldHands/HoldingHandsController");
AssistedWalkUtils_1 = require("../../NewWorld/Character/Common/Component/Move/AssistedWalk/AssistedWalkUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventRemoveNpcGroupPerform extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, s)
    {
        e = e.Key;
        ModelManager_1.ModelManager.HoldingHandsModel?.GetRelation(e) && HoldingHandsController_1.HoldingHandsController.RequestReleaseHands(e, "关卡行为"), AssistedWalkUtils_1.AssistedWalkUtils.GetRelation(e) && AssistedWalkUtils_1.AssistedWalkUtils.RequestStopAssistedWalk(e, "关卡行为");
        this.FinishExecute(!0)
    }
}
exports.LevelEventRemoveNpcGroupPerform = LevelEventRemoveNpcGroupPerform;
//# sourceMappingURL=LevelEventRemoveNpcGroupPerform.js.map
