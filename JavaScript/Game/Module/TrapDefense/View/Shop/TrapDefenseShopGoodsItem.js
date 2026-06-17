"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseShopGoodsItem = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class TrapDefenseShopGoodsItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.uXc = void 0;
        this.hJs = () =>
        {

            !this.uXc || this.IsSelected || ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectGoods(this.uXc)
        };
        this._Xc = e =>
        {

            var t = this.GetItemGridExtendToggle();
            e === this.uXc && 1 !== t.GetToggleState() && (this.IsSelected = !0; t.SetToggleState(1)), e !== this.uXc && 0 !== t.GetToggleState() && (this.IsSelected = !1; t.SetToggleStateForce(0))
        }
    }
    OnStart()
    {

        this.BindOnExtendToggleClicked(this.hJs), ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.AddOnSelectGoodsDelegate(this._Xc)
    }
    OnBeforeDestroy()
    {

        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.RemoveOnSelectGoodsDelegate(this._Xc)
    }
    OnRefresh(e, t, s)
    {

        this.uXc = e;
        this.Apply(e.GetItemGridParam())
    }
    OnExtendToggleStateChanged(e)
    {

        var t = this.GetItemGridExtendToggle();
        0 === e && this.IsSelected && t.SetToggleStateForce(1), 1 !== e || this.IsSelected || ModelManager_1.ModelManager.TrapDefenseModel.ViewModelShop.SelectGoods(this.uXc)
    }
}
exports.TrapDefenseShopGoodsItem = TrapDefenseShopGoodsItem;
//# sourceMappingURL=TrapDefenseShopGoodsItem.js.map
