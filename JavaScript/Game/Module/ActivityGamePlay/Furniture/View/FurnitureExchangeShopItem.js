"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureExchangeShopItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GameplayShopItem_1 = require("../../../PayShop/GameplayShop/ShopItem/GameplayShopItem"),
    FurnitureShopExchangeItemProxy_1 = require("../Data/FurnitureShopExchangeItemProxy");
class FurnitureExchangeShopItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.jDg = new FurnitureShopExchangeItemProxy_1.FurnitureShopExchangeItemProxy,
            this._yl = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this._yl = new GameplayShopItem_1.GameplayShopItem, this._yl.CreateThenShowByActor(this.GetItem(0)
            .GetOwner())
    }
    RefreshByData(e) {
        this.jDg = e, this._yl.RefreshByData(this.jDg.FurnitureShopItemProxy), this.RefreshAtmosphereText()
    }
    RefreshAtmosphereText() {
        this.GetText(2)
            .SetText(this.jDg.AtmosphereText)
    }
}
exports.FurnitureExchangeShopItem = FurnitureExchangeShopItem;
//# sourceMappingURL=FurnitureExchangeShopItem.js.map
