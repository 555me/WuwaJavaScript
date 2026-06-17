"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowWaitTimeAction = void 0;
const TimeUtil_1 = require("../../Common/TimeUtil");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowWaitTimeAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.DXd = 0;
        this.Cce = 0
    }
    Init(e)
    {

        return this.DXd = e * TimeUtil_1.TimeUtil.InverseMillisecond, this
    }
    OnExecute()
    {

        this.Cce = 0
    }
    OnTick(e)
    {

        this.Cce += e;
        this.Cce >= this.DXd && this.FinishExecute(!0)
    }
}
exports.LevelFlowWaitTimeAction = LevelFlowWaitTimeAction;
//# sourceMappingURL=LevelFlowWaitTimeAction.js.map
