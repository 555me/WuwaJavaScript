"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckInteracting = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckInteracting extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, n)
    {
        var t = 0 !== ModelManager_1.ModelManager.InteractionModel.CurrentInteractEntityId && void 0 !== ModelManager_1.ModelManager.InteractionModel.CurrentInteractEntityId || void 0 !== ModelManager_1.ModelManager.InteractionModel.InteractingEntity || TsInteractionUtils_1.TsInteractionUtils.IsInteractHintViewOpened() && ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(InputMappingsDefine_1.actionMappings.通用交互);
        return t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckInteracting]条件满足: 交互进行中", ["条件Id", e.Id], ["CurrentInteractEntityId", ModelManager_1.ModelManager.InteractionModel.CurrentInteractEntityId], ["InteractingEntity", void 0 !== ModelManager_1.ModelManager.InteractionModel.InteractingEntity]), t
    }
}
exports.LevelConditionCheckInteracting = LevelConditionCheckInteracting;
//# sourceMappingURL=LevelConditionCheckInteracting.js.map
