"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuTaskPackData = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil");
class WuWuTaskPackData
{

    constructor()
    {

        this.TaskPackId = 0;
        this.UnlockTime = 0;
        this.HadReward = !1;
        this.PrePackCfgId = 0
    }
    get IsUnlock()
    {

        return this.UnlockTime <= TimeUtil_1.TimeUtil.GetServerTime()
    }
}
exports.WuWuTaskPackData = WuWuTaskPackData;
//# sourceMappingURL=WuWuTaskPackData.js.map
