"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotSheriff = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../Common/Event/EventDefine");
ModelManager_1 = require("../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDot/RedDotBase");
class RedDotSheriff extends RedDotBase_1.RedDotBase
{
    OnGetParentName()
    {
        return "FunctionMap"
    }
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.RefreshCommonActivityRedDot]
    }
    IsAllEventParamAsUId()
    {
        return !1
    }
    OnCheck()
    {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_SheriffActivity)[0];
        return !!e && e.GetTerminalRedPointShowState()
    }
}
exports.RedDotSheriff = RedDotSheriff;
//# sourceMappingURL=RedDotSheriff.js.map
