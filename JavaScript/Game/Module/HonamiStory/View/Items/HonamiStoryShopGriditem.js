"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryShopGridItem = void 0;
const LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PayShopGoods_1 = require("../../../PayShop/PayShopData/PayShopGoods"),
    PayShopExchangeExtraData_1 = require("../../../PayShop/PayShopTab/PayShopExchangeExtraData"),
    PayShopItem_1 = require("../../../PayShop/PayShopTab/TabItem/PayShopItem"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil");
class HonamiStoryShopGridItem extends PayShopItem_1.PayShopItem {
    constructor() {
        super(...arguments), this.b2a = (e, a) => {
            this.SetRedDotState(!1), ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(
                    LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, a.GetGoodsId()),
                ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.PayShopTabItemChecked)
        }
    }
    OnStart() {
        super.OnStart(), this.SetExtraFunction(this.b2a), this.SetRedDotState(!1)
    }
    Refresh(e, a, o) {
        if (e instanceof PayShopGoods_1.PayShopGoods) {
            super.Refresh(e, a, o);
            a = !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .PayShopTabItemChecked, e.GetGoodsId()), o = (this.SetRedDotState(a),
                    new PayShopExchangeExtraData_1.PayShopExchangeExtraData), a = e.GetGoodsData()
                .ItemId;
            if (HonamiStoryUtil_1.HonamiStoryUtil.CheckIsPluginBoxItem(a)) {
                const r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryPluginBoxItemById(a);
                o.GetMaxBuyCount = () => r.BuyLimit
            }
            o.CheckIfCanBuy = () => {
                return !(0 < ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1)
                    .GetOverflowCapacity() && (ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsByTextId("HonamiStory_WarehouseFullShop"), 1))
            }, this.SetExchangeExtraData(o)
        }
    }
}
exports.HonamiStoryShopGridItem = HonamiStoryShopGridItem;
//# sourceMappingURL=HonamiStoryShopGriditem.js.map
