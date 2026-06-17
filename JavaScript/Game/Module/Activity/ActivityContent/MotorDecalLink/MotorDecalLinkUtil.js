"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorDecalLinkUtil = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class MotorDecalLinkUtil
{

    static Debug(o, ...t)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[摩托贴纸联动33] ".concat(o), ...t)
    }
    static Error(o, ...t)
    {

        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 95, "[摩托贴纸联动33] ".concat(o), ...t)
    }
}
exports.MotorDecalLinkUtil = MotorDecalLinkUtil;
//# sourceMappingURL=MotorDecalLinkUtil.js.map
