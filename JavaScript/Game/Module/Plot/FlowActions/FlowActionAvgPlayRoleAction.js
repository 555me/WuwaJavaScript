"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlowActionAvgPlayRoleAction = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
FlowActionBase_1 = require("./FlowActionBase");
class FlowActionAvgPlayRoleAction extends FlowActionBase_1.FlowActionBase
{

    OnExecute()
    {

        var e = [];
        for (const t of this.ActionInfo.Params.RoleActionList) e.push(this.nwC(t));
        this.ActionInfo.Async ? this.FinishExecute(!0) : Promise.all(e).finally(() =>
        {

            this.FinishExecute(!0)
        })
    }
    async nwC(e)
    {

        switch (e.ActionType)
        {

            case "Enter":
                await this.swC(e);
                break;
            case "Exit":
                await this.awC(e)
        }
    }
    async swC(e)
    {

        e = {

            CharacterId: e.RoleId,
            Position: e.PositionConfig,
            AnimationType: e.AnimationType,
            IsLoop: e.IsAnimationLoop ?? !0
        };
        await ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterEnterOrChangeAnim(e)
    }
    async awC(e)
    {

        await ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterExitAsync(e.RoleId)
    }
}
exports.FlowActionAvgPlayRoleAction = FlowActionAvgPlayRoleAction;
//# sourceMappingURL=FlowActionAvgPlayRoleAction.js.map
