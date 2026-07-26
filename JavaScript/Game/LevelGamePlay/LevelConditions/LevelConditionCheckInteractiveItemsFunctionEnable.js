"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckInteractiveItemsFunctionEnable = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckInteractiveItemsFunctionEnable extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, n)
    {
        return !!e.LimitParams && !!(e = e.LimitParams.get("CheckValue")) && "TRUE" === e === ModelManager_1.ModelManager.InventoryModel.GetInteractiveItemsFunctionEnable()
    }
}
exports.LevelConditionCheckInteractiveItemsFunctionEnable = LevelConditionCheckInteractiveItemsFunctionEnable;
//# sourceMappingURL=LevelConditionCheckInteractiveItemsFunctionEnable.js.map
