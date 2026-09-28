"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordInInstanceExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class LordInInstanceExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{
    Checker()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || !LordInInstanceExitHandler.T5v.has(e.InstSubType))
    }
    HandleExit(e)
    {
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(352);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, () =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon(), e?.CancelBack && e.CancelBack()
        }), r.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest(), e?.ConfirmBack && e?.ConfirmBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
}(exports.LordInInstanceExitHandler = LordInInstanceExitHandler).T5v = new Set([3, 4, 61, 62, 63, 64, 65]);
//# sourceMappingURL=LordInInstanceExitHandler.js.map
