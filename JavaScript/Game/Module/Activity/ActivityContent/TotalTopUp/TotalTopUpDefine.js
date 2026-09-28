"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpUtil = exports.itemTipsFunctionList = exports.TOTAL_TOP_UP_37_RESOURCE_ID = exports.TOTAL_TOP_UP_RESOURCE_ID = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
checkIsOrnament = (exports.TOTAL_TOP_UP_RESOURCE_ID = "UiView_CumulativeRechargeMain"; exports.TOTAL_TOP_UP_37_RESOURCE_ID = "UiItem_CumulativeRecharge37Main", (e, o) => 35 === o?.ItemType);
showOrnamentPreview = (e, o) =>
{
    ControllerHolder_1.ControllerHolder.RoleController.OpenOrnamentPreviewView(e, void 0)
};
exports.itemTipsFunctionList = [[checkIsOrnament, showOrnamentPreview]];
class TotalTopUpUtil
{
    static Debug(e, ...o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityTotalTopUp", 96, e, ...o)
    }
    static Error(e, ...o)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("ActivityTotalTopUp", 96, e, ...o)
    }
}
exports.TotalTopUpUtil = TotalTopUpUtil;
//# sourceMappingURL=TotalTopUpDefine.js.map
