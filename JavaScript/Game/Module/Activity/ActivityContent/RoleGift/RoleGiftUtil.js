"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleGiftUtil = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class RoleGiftUtil
{

    static Debug(t, ...o)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[RoleGift] ".concat(t), ...o)
    }
    static Error(t, ...o)
    {

        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 95, "[RoleGift] ".concat(t), ...o)
    }
}
exports.RoleGiftUtil = RoleGiftUtil;
//# sourceMappingURL=RoleGiftUtil.js.map
