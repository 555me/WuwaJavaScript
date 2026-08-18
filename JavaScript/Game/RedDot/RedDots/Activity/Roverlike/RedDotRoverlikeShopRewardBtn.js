"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotRoverlikeShopRewardBtn = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder");
RedDotBase_1 = require("../../../RedDotBase");
class RedDotRoverlikeShopRewardBtn extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.PayShopGoodsBuy, EventDefine_1.EEventName.RefreshPayShop, EventDefine_1.EEventName.RefreshAllPayShop, EventDefine_1.EEventName.OnPlayerCurrencyChange]
    }
    IsAllEventParamAsUId()
    {
        return !1
    }
    OnCheck()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        return !!e && e.HasShopRedDot()
    }
}
exports.RedDotRoverlikeShopRewardBtn = RedDotRoverlikeShopRewardBtn;
//# sourceMappingURL=RedDotRoverlikeShopRewardBtn.js.map
