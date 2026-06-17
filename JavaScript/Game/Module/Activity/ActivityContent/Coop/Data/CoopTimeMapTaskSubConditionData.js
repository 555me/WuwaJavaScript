"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopTimeMapTaskSubConditionData = void 0;
const MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
CoopSubConditionDataBase_1 = require("./CoopSubConditionDataBase");
class CoopTimeMapTaskSubConditionData extends CoopSubConditionDataBase_1.CoopSubConditionDataBase
{

    constructor(t, e)
    {

        super(t, e);
        this.UnlockTime = 0;
        e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(t);
        e && (this.Title = e.TaskTitle5 ?? "")
    }
    IsTaskDone()
    {

        var t;
        return 0 !== this.UnlockTime && (t = TimeUtil_1.TimeUtil.GetServerTime(); this.UnlockTime <= t)
    }
    RefreshData(t)
    {

        this.UnlockTime = MathUtils_1.MathUtils.LongToNumber(t.KvC)
    }
}
exports.CoopTimeMapTaskSubConditionData = CoopTimeMapTaskSubConditionData;
//# sourceMappingURL=CoopTimeMapTaskSubConditionData.js.map
