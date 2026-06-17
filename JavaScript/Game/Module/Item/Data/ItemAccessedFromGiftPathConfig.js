"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemAccessedFromGiftPathConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ItemAccessedPathById_1 = require("../../../../Core/Define/ConfigQuery/ItemAccessedPathById"),
    ItemInfoById_1 = require("../../../../Core/Define/ConfigQuery/ItemInfoById"),
    ConfigBase_1 = require("../../../../Core/Framework/ConfigBase"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ItemDefines_1 = require("./ItemDefines");
class ItemAccessedFromGiftPathConfig extends ConfigBase_1.ConfigBase {
    GetItemAccessedFromGiftPathConfig(e) {
        return ItemAccessedPathById_1.configItemAccessedPathById.GetConfig(e)
    }
    GetGiftItemGroupById(e, t = !1) {
        var r = new Array,
            o = ItemAccessedPathById_1.configItemAccessedPathById.GetConfig(e);
        if (o)
            for (const n of o.GiftItemGroup) {
                var i, I = ItemInfoById_1.configItemInfoById.GetConfig(n);
                I && 11 === I.ItemType && I.Parameters.has(ItemDefines_1.EItemFunctionType.ManualOpenGift) ? (
                    I = I.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift), (i =
                        ConfigManager_1.ConfigManager.GiftPackageConfig?.GetGiftPackageConfig(I)) && i
                    .Content.has(e) ? r.push(n) : Log_1.Log.CheckError() && Log_1.Log.Error("SkipInterface",
                        77, "[SkipInterface]礼包内不存在对应道具 ", ["itemID: ", e], ["giftItemID: ", n], ["giftID",
                            I])) : Log_1.Log.CheckError() && Log_1.Log.Error("SkipInterface", 77,
                    "[SkipInterface]道具存在异常 ", ["giftItemID: ", n])
            } else t || Log_1.Log.CheckError() && Log_1.Log.Error("SkipInterface", 77,
                "[SkipInterface]道具ID不存在，找不到ItemAccessedPath配置", ["itemID: ", e]);
        return r
    }
}
exports.ItemAccessedFromGiftPathConfig = ItemAccessedFromGiftPathConfig;
//# sourceMappingURL=ItemAccessedFromGiftPathConfig.js.map
