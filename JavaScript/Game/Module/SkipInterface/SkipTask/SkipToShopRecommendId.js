"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToShopRecommendId = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../Ui/UiManager"),
    PayShopViewData_1 = require("../../PayShop/PayShopData/PayShopViewData"),
    SkipTask_1 = require("./SkipTask");
class SkipToShopRecommendId extends SkipTask_1.SkipTask {
    OnRun(e, o, r) {
        var a;
        this.Finish(), UiManager_1.UiManager.IsViewShow("PayShopRootView") ? ControllerHolder_1.ControllerHolder
            .GenericPromptController.ShowPromptByCode("IsInView") : ((a = new PayShopViewData_1.PayShopViewData)
                .PayShopId = Number(e), a.RecommendId = Number(o), ControllerHolder_1.ControllerHolder
                .PayShopController.OpenPayShopView(a))
    }
}
exports.SkipToShopRecommendId = SkipToShopRecommendId;
//# sourceMappingURL=SkipToShopRecommendId.js.map
