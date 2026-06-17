"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDayActionSettleTask = void 0;
const FloroRanchEntityActionSystem_1 = require("../../Entity/FloroRanchEntityActionSystem");
FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchDayActionSettleTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
{

    constructor(t)
    {

        super();
        this.oCu = void 0;
        this.oCu = t
    }
    OnExecute()
    {

        var t = this.oCu.DSu;
        FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.ExecuteActionList(t).then(() =>
        {

            this.AsyncComplete()
        })
    }
}
exports.FloroRanchDayActionSettleTask = FloroRanchDayActionSettleTask;
//# sourceMappingURL=FloroRanchDayActionSettleTask.js.map
