"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlViewManager = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
DangoBrawlCombineUtil_1 = require("./Util/DangoBrawlCombineUtil");
class DangoBrawlViewManager
{
    static TryBlockIfHolding(r)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
        return !(!e || !e.GetInteractionFsm().IsBlocking() || void 0 !== r && r === e.FsmSourceUid || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips006"), 0))
    }
    static TryBlockIfThreeChoose(r = !0)
    {
        return !!(ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController())?.GetViewIsInThreeChoose() && (r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips001"), !0)
    }
    static TryBlockIfLayerMode(r = !0)
    {
        return !!(ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController())?.IsLayerMode && (r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips007"), !0)
    }
    static TryBlockIfCombineUniqueWeapon(r; e = !0)
    {
        var o = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return !!o && ((o = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(o, r)) && e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips008"), o)
    }
    static TryBlockIfOverWeight(r = !0)
    {
        var e;
        o = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return !!o && (e = ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.GetViewCost() ?? 0, (o = (o.FightersServerData.GetSelfFighter()?.Cost ?? 0) < e) && r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips002"), o)
    }
    static TryBlockIfNoEnoughtCoin(r; e = !0)
    {
        var o = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return !!o && ((r = r > o.ShopCoin) && e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips003"), r)
    }
    static TryBlockHoverEffect()
    {
        return !0 === (ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController())?.IsDragging
    }
}
exports.DangoBrawlViewManager = DangoBrawlViewManager;
//# sourceMappingURL=DangoBrawlViewManager.js.map
