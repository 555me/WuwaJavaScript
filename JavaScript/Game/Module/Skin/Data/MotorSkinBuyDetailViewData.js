"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorSkinBuyDetailViewData = void 0;
class MotorSkinBuyDetailViewData
{

    constructor()
    {

        this.fyl = [];
        this.vyl = [];
        this.NOe = 0;
        this.vUl = ""
    }
    static Create(t)
    {

        var i = new MotorSkinBuyDetailViewData;
        return i.InitData(t), i
    }
    SetPreviewTitle(t)
    {

        this.vUl = t
    }
    GetPreviewTitle()
    {

        return this.vUl
    }
    SetIndex(t)
    {

        this.NOe = t
    }
    InitData(t)
    {

        this.vyl = t;
        this.fyl = []
    }
    CheckIfHaveMutiGood()
    {

        return 1 < this.vyl.length
    }
    GetCurrentGoodsData()
    {

        if (0 !== this.vyl.length) return this.vyl[this.NOe]
    }
    SwitchToNextGoods()
    {

        this.NOe++;
        this.NOe > this.vyl.length - 1 && (this.NOe = 0)
    }
    SwitchToPreGoods()
    {

        this.NOe--;
        this.NOe < 0 && (this.NOe = this.vyl.length - 1)
    }
    GetCurrentSkinData()
    {

        return this.fyl[this.NOe]
    }
    GetDiscountText()
    {

        return this.GetCurrentGoodsData() ? this.GetCurrentGoodsData().GetDiscountText() : ""
    }
    GetDiscountTimeData()
    {

        if (this.GetCurrentGoodsData()) return this.GetCurrentGoodsData().GetDiscountTimeData()
    }
    GetIfDirect()
    {

        return !!this.GetCurrentGoodsData() && this.GetCurrentGoodsData().GetIfDirect()
    }
    GetPriceData()
    {

        if (this.GetCurrentGoodsData()) return this.GetCurrentGoodsData().GetPriceData()
    }
    GetDirectPriceText()
    {

        return this.GetCurrentGoodsData() ? this.GetCurrentGoodsData().GetDirectPriceText() : ""
    }
}
exports.MotorSkinBuyDetailViewData = MotorSkinBuyDetailViewData;
//# sourceMappingURL=MotorSkinBuyDetailViewData.js.map
