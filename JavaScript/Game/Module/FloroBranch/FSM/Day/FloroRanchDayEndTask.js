"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDayEndTask = void 0;
const FloroRanchEntityActionSystem_1 = require("../../Entity/FloroRanchEntityActionSystem");
FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchDayEndTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
{

    constructor()
    {

        super()
    }
    OnExecute()
    {

        FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.DayEnd();
        this.Complete()
    }
}
exports.FloroRanchDayEndTask = FloroRanchDayEndTask;
//# sourceMappingURL=FloroRanchDayEndTask.js.map
