"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LordGymExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
LordGymDefine_1 = require("../../../LordGym/LordGymDefine");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class LordGymExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon()
    }
    HandleExit(e)
    {

        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(416);
        r.IsEscViewTriggerCallBack = !1, r.FunctionMap.set(0, e?.CancelBack), r.FunctionMap.set(1, () =>
        {

            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1.THRID_ENTRANCE_ID).then(e =>
            {

                e && ControllerHolder_1.ControllerHolder.LordGymController.ClearChallengeFailViewDelay()
            })
        }), r.FunctionMap.set(2, () =>
        {

            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon().then(e =>
            {

                e && ControllerHolder_1.ControllerHolder.LordGymController.ClearChallengeFailViewDelay()
            }).finally(() =>
            {

                e?.CancelBack && e.CancelBack()
            })
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
}
exports.LordGymExitHandler = LordGymExitHandler;
//# sourceMappingURL=LordGymExitHanlder.js.map
