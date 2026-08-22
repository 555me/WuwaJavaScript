"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotMotorcycleDevelop = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleDevelop extends RedDotBase_1.RedDotBase
{
    OnGetParentName()
    {
        return "BattleViewMenu"
    }
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.MotorDevelopInfoUpdate, EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, EventDefine_1.EEventName.MotorDevelopTaskUpdate, EventDefine_1.EEventName.MotorDevelopTreeTypeRedDotUpdate, EventDefine_1.EEventName.MotorDiyInfoUpdate, EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate, EventDefine_1.EEventName.MotorDiySceneItemUpdate]
    }
    OnCheck()
    {
        return !!ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && (ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasLevelUpReward() || ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasAnyNewTechTree() || ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasUpgradableTechNode() || ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotCanGetAnyTaskReward() || ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotForDiyTab())
    }
}
exports.RedDotMotorcycleDevelop = RedDotMotorcycleDevelop;
//# sourceMappingURL=RedDotMotorcycleDevelop.js.map
