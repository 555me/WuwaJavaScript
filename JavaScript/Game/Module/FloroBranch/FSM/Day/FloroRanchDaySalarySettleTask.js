"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDaySalarySettleTask = void 0;
const FloroRanchEntityActionSystem_1 = require("../../Entity/FloroRanchEntityActionSystem");
FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchDaySalarySettleTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
{

    constructor(t)
    {

        super();
        this.i3u = void 0;
        this.i3u = t
    }
    OnExecute()
    {

        FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.ExecuteWageSettleAction(this.i3u).then(() =>
        {

            this.AsyncComplete()
        })
    }
}
exports.FloroRanchDaySalarySettleTask = FloroRanchDaySalarySettleTask;
//# sourceMappingURL=FloroRanchDaySalarySettleTask.js.map
