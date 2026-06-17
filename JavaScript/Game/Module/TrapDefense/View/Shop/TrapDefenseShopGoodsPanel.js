"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseShopGoodsPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseShopGoodsContainerItem_1 = require("./TrapDefenseShopGoodsContainerItem");
class TrapDefenseShopGoodsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xqe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText]
        ]
    }
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () =>
            new TrapDefenseShopGoodsContainerItem_1.TrapDefenseShopGoodsContainerItem)
    }
    async RefreshAsync() {
        var e = {
                Type: 0,
                GoodsList: ModelManager_1.ModelManager.TrapDefenseModel.ShopData.ItemGoodsList
            },
            o = {
                Type: 1,
                GoodsList: ModelManager_1.ModelManager.TrapDefenseModel.ShopData.BuffGoodsList
            },
            r = [],
            r = (0 < e.GoodsList.length && r.push(e), 0 < o.GoodsList.length && r.push(o), await this.xqe
                .RefreshByDataAsync(r), (0 < e.GoodsList.length ? e : o)
                .GoodsList[0]);
        r && !ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectedGoods && ModelManager_1
            .ModelManager.TrapDefenseModel.ViewModelShop.SelectGoods(r)
    }
}
exports.TrapDefenseShopGoodsPanel = TrapDefenseShopGoodsPanel;
//# sourceMappingURL=TrapDefenseShopGoodsPanel.js.map
