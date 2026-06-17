"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuaranteeActionDisableKey4Func = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionDisableKey4Func extends GuaranteeActionBase_1.GuaranteeActionBase
{

    OnExecute(e)
    {

        ModelManager_1.ModelManager.BattleUiModel.SetTimeDilationSkillButtonEnable(!1)
    }
}
exports.GuaranteeActionDisableKey4Func = GuaranteeActionDisableKey4Func;
//# sourceMappingURL=GuaranteeActionDisableKey4Func.js.map
