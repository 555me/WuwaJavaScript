"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseShopViewModel = void 0;
class TrapDefenseShopViewModel
{

    constructor()
    {

        this.SelectedGoods = void 0;
        this.dXc = []
    }
    static Create()
    {

        return new TrapDefenseShopViewModel
    }
    AddOnSelectGoodsDelegate(e)
    {

        this.dXc.push(e)
    }
    RemoveOnSelectGoodsDelegate(e)
    {

        e = this.dXc.indexOf(e);
        0 <= e && this.dXc.splice(e, 1)
    }
    SelectGoods(e)
    {

        this.SelectedGoods = e;
        for (const s of this.dXc) s(e)
    }
    OnViewClose()
    {

        this.SelectedGoods = void 0;
        this.dXc.length = 0
    }
}
exports.TrapDefenseShopViewModel = TrapDefenseShopViewModel;
//# sourceMappingURL=TrapDefenseShopViewModel.js.map
