"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemPriorHintItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ItemHintItem_1 = require("./ItemHintItem");
class ItemPriorHintItem extends ItemHintItem_1.ItemHintItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [3, UE.UIText],
            [2, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UISprite]
        ]
    }
    async AsyncLoadUiResource() {
        this.Data = this.ShiftData?.() ?? ModelManager_1.ModelManager.ItemHintModel.ShiftPriorInterfaceData();
        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByItemIdAndQuality(this.Data.ItemId,
            this.Data.Quality);
        this.SetTextureByPath(e.AcquireQualityTexPath, this.GetTexture(4)), this.SetSpriteByPath(e
            .AcquireQualitySpritePath, this.GetSprite(5), !1);
        const t = new CustomPromise_1.CustomPromise;
        this.SetItemIcon(this.GetTexture(0), this.Data.ItemId, void 0, () => {
            t.SetResult(void 0)
        }), await t.Promise
    }
}
exports.ItemPriorHintItem = ItemPriorHintItem;
//# sourceMappingURL=ItemPriorHintItem.js.map
