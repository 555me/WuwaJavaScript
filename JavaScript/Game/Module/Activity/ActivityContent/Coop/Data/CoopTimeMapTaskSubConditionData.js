"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopTimeMapTaskSubConditionData = void 0;
const MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    CoopSubConditionDataBase_1 = require("./CoopSubConditionDataBase");
class CoopTimeMapTaskSubConditionData extends CoopSubConditionDataBase_1.CoopSubConditionDataBase {
    constructor(i, t) {
        super(i, t), this.UnlockTime = 0;
        t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(i);
        t && (this.Title = t.TaskTitle5 ?? "")
    }
    IsTaskDone() {
        return 0 !== this.UnlockTime && this.UnlockTime <= TimeUtil_1.TimeUtil.GetServerTime()
    }
    RefreshData(i) {
        this.UnlockTime = MathUtils_1.MathUtils.LongToNumber(i.SCC) / TimeUtil_1.TimeUtil.InverseMillisecond
    }
}
exports.CoopTimeMapTaskSubConditionData = CoopTimeMapTaskSubConditionData;
//# sourceMappingURL=CoopTimeMapTaskSubConditionData.js.map