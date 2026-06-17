"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureShopScrollItem = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
FurnitureShopGridItemProxy_1 = require("../Data/FurnitureShopGridItemProxy");
FurnitureShopGridItem_1 = require("./FurnitureShopGridItem");
class FurnitureShopScrollItem extends UiPanelBase_1.UiPanelBase
{

    constructor(r, e)
    {

        super();
        this.LoopScrollView = void 0;
        this.ZHe = void 0;
        this.HOi = void 0;
        this.sGe = () =>
        {

            return new FurnitureShopGridItem_1.FurnitureShopGridItem
        };
        this.ZHe = r;
        this.HOi = e
    }
    OnStart()
    {

        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.ZHe; this.HOi.GetOwner(); this.sGe)
    }
    m1g(r, e)
    {

        r = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(r);
        if (!e) return r;
        var t = e.TagList;
        i = [];
        for (const s of r)
        {

            var o = ModelManager_1.ModelManager.FurnitureModel.GetFurnitureConfigByGoodsData(s);
            t.includes(o.TagId) && i.push(s)
        }
        return i
    }
    async Refresh(r, e)
    {

        var t = [];
        for (const o of this.m1g(r, e))
        {

            var i = new FurnitureShopGridItemProxy_1.FurnitureShopGridItemProxy;
            i.UpdateFromPayShopGoods(o), t.push(i)
        }
        await this.LoopScrollView.RefreshByDataAsync(t, !1, !0)
    }
}
exports.FurnitureShopScrollItem = FurnitureShopScrollItem;
//# sourceMappingURL=FurnitureShopScrollItem.js.map
