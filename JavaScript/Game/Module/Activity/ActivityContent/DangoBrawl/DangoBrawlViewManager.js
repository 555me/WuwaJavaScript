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
        var o = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
        return !(!o || !o.GetInteractionFsm().IsBlocking() || void 0 !== r && r === o.FsmSourceUid || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips006"), 0))
    }
    static TryBlockIfThreeChoose(r = !0)
    {
        return !!ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.IsThreeChooseBlocking() && (r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips001"), !0)
    }
    static TryBlockIfLayerMode(r = !0)
    {
        return !!(ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController())?.IsLayerMode && (r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips007"), !0)
    }
    static TryBlockIfCombineUniqueWeapon(r; o = !0)
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return !!e && ((e = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(e, r)) && o && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips008"), e)
    }
    static TryBlockIfOverWeight(r = !0)
    {
        var o;
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return !!e && (o = ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()?.GetViewCost() ?? 0, (e = (e.FightersServerData.GetSelfFighter()?.Cost ?? 0) < o) && r && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips002"), e)
    }
    static TryBlockIfNoEnoughtCoin(r; o = !0)
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return !!e && ((r = r > e.ShopCoin) && o && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips003"), r)
    }
    static TryBlockHoverEffect()
    {
        return !0 === (ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController())?.IsDragging
    }
}
exports.DangoBrawlViewManager = DangoBrawlViewManager;
//# sourceMappingURL=DangoBrawlViewManager.js.map
