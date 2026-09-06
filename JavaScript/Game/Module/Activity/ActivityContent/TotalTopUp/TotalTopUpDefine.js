"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpUtil = exports.itemTipsFunctionList = exports.TOTAL_TOP_UP_RESOURCE_ID = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
checkIsOrnament = (exports.TOTAL_TOP_UP_RESOURCE_ID = "UiView_CumulativeRechargeMain", (o, e) => 35 === e?.ItemType);
showOrnamentPreview = (o, e) =>
{
    ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(o, void 0)
};
exports.itemTipsFunctionList = [[checkIsOrnament, showOrnamentPreview]];
class TotalTopUpUtil
{
    static Debug(o, ...e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityTotalTopUp", 96, o, ...e)
    }
    static Error(o, ...e)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("ActivityTotalTopUp", 96, o, ...e)
    }
}
exports.TotalTopUpUtil = TotalTopUpUtil;
//# sourceMappingURL=TotalTopUpDefine.js.map
