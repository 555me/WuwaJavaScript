"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerUtil = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
class WheelTowerUtil
{
    static GetLastMedalConfigByGroupId(e)
    {
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigListByGroupId(e);
        if (t && 0 !== t.length)
        {
            let r = t[0];
            for (let e = 1; e < t.length; e++) t[e].Target > r.Target && (r = t[e]);
            return r
        }
    }
}
exports.WheelTowerUtil = WheelTowerUtil;
//# sourceMappingURL=WheelTowerUtil.js.map
