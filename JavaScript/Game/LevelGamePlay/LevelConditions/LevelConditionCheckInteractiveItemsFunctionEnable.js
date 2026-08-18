"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckInteractiveItemsFunctionEnable = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckInteractiveItemsFunctionEnable extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, n)
    {
        var a, o;
        return !!e.LimitParams && !!(a = e.LimitParams.get("CheckValue")) && ((o = "TRUE" === a === ModelManager_1.ModelManager.InventoryModel.GetInteractiveItemsFunctionEnable()) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckInteractiveItemsFunctionEnable]条件满足: 交互物功能开关命中", ["条件Id", e.Id], ["CheckValue", a]), o)
    }
}
exports.LevelConditionCheckInteractiveItemsFunctionEnable = LevelConditionCheckInteractiveItemsFunctionEnable;
//# sourceMappingURL=LevelConditionCheckInteractiveItemsFunctionEnable.js.map
