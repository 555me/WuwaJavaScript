"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MultiMotorExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class MultiMotorExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return !!ActivityControllerHolder_1.ActivityControllerHolder.MultiMotorController?.CheckInMultiMotorParkourDungeon()
    }
    HandleExit(e)
    {

        if (ModelManager_1.ModelManager.GameModeModel.IsMulti)
            if (ModelManager_1.ModelManager.OnlineModel.GetIsMyTeam()) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MultiMotorHostCannotExit");
            else
            {

                const r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(4);
                r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(2, () =>
                {

                    ControllerHolder_1.ControllerHolder.OnlineController.LeaveWorldTeamRequest(ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
            }
        else
        {

            const r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(4);
            r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(2, () =>
            {

                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
            }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
        }
    }
}
exports.MultiMotorExitHandler = MultiMotorExitHandler;
//# sourceMappingURL=MultiMotorExitHandler.js.map
