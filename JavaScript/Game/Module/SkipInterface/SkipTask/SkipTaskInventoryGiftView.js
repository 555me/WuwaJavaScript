"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToInventoryGiftView = void 0;
const ItemAccessedPathById_1 = require("../../../../Core/Define/ConfigQuery/ItemAccessedPathById"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SkipTask_1 = require("./SkipTask");
class SkipToInventoryGiftView extends SkipTask_1.SkipTask {
    OnRun(e, r, a, i) {
        if (UiManager_1.UiManager.IsViewShow("InventoryGiftView")) ControllerHolder_1.ControllerHolder
            .GenericPromptController.ShowPromptByCode("IsInView");
        else {
            if (ItemAccessedPathById_1.configItemAccessedPathById.GetConfig(i)) {
                let r = !1;
                var n = ConfigManager_1.ConfigManager.ItemAccessedFromGiftPathConfig.GetGiftItemGroupById(i),
                    o = ModelManager_1.ModelManager.InventoryModel.GetItemNeedCount();
                for (const M of n) {
                    var t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(M);
                    if (0 < t) {
                        var s = this.Agm(M, i);
                        let e = 1;
                        if (o && 0 < o && 0 < s && (e = Math.ceil(o / s)), e = Math.min(e, t),
                            ControllerHolder_1.ControllerHolder.InventoryController
                            .TryUseGiftItemWithSelectedItem(M, i, e)) {
                            r = !0, UiManager_1.UiManager.IsViewShow("ItemTipsView") && UiManager_1.UiManager
                                .CloseView("ItemTipsView");
                            break
                        }
                    }
                }
                r || this.wec(), ModelManager_1.ModelManager.InventoryModel.SetItemNeedCount(void 0)
            }
            this.Finish()
        }
    }
    wec() {
        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            "InventoryToGift_GiftNotFound")
    }
    Agm(e, r) {
        e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e)
            .Parameters;
        return ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(e.values()
                .next()
                .value)
            ?.Content.get(r) ?? 0
    }
}
exports.SkipToInventoryGiftView = SkipToInventoryGiftView;
//# sourceMappingURL=SkipTaskInventoryGiftView.js.map
