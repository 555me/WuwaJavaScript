"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseShopGoodsContainerItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    TrapDefenseDefine_1 = require("../../TrapDefenseDefine"),
    TrapDefenseShopGoodsItem_1 = require("./TrapDefenseShopGoodsItem");
class TrapDefenseShopGoodsContainerItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Tei = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Tei = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), () => new TrapDefenseShopGoodsItem_1
            .TrapDefenseShopGoodsItem)
    }
    Refresh(e, r, t) {
        var o, i;
        0 === e.Type ? (o = ModelManager_1.ModelManager.TrapDefenseModel.BattleInventoryData
                .GetOwnItemTypeCount(), i = TrapDefenseDefine_1.TRAP_DEFENSE_BATTLE_ITEM_TYPE_LIMIT, LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(0), "TrapDefenseShopGoodsItem", o + "/" + i)) :
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "TrapDefenseShopGoodsBuff"), this.Tei
            .RefreshByData(e.GoodsList)
    }
}
exports.TrapDefenseShopGoodsContainerItem = TrapDefenseShopGoodsContainerItem;
//# sourceMappingURL=TrapDefenseShopGoodsContainerItem.js.map
