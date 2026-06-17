"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeExitHandler = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class RoguelikeExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() || ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue()
    }
    HandleExit(e)
    {

        var r;
        ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() ? (r = ModelManager_1.ModelManager.RoguelikeModel?.RogueModeType) === Protocol_1.Aki.Protocol.Ozp.Proto_NormalInst ? this.ZJp() : r === Protocol_1.Aki.Protocol.Ozp.Proto_TowerTrial && this.eZp() : ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ? this.tZp() : ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
    }
    ZJp()
    {

        UiManager_1.UiManager.OpenView("RoguelikeExitTips")
    }
    eZp()
    {

        const e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(514);
        r.IsEscViewTriggerCallBack = !1;
        r.FunctionMap.set(1, () =>
        {

            ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeBossChallengeResultRequest(e)
        }), r.FunctionMap.set(2, () =>
        {

            ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeQuitRequest()
        });
        r.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)
    }
    tZp()
    {

        UiManager_1.UiManager.OpenView("WeeklyRogueExitTips")
    }
}
exports.RoguelikeExitHandler = RoguelikeExitHandler;
//# sourceMappingURL=RoguelikeExitHandler.js.map
