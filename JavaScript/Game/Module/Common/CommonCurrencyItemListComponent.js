"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonCurrencyItemListComponent = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
PowerCurrencyItem_1 = require("../Power/SubViews/PowerCurrencyItem");
CommonCurrencyItem_1 = require("./CommonCurrencyItem");
class CommonCurrencyItemListComponent
{

    constructor(e)
    {

        this.PTt = void 0;
        this.nGe = [];
        this.NPt = "UIItem_CommonCurrencyItem";
        this.xTt = void 0;
        this.xTt = e
    }
    SetResourceId(e)
    {

        this.NPt = e
    }
    qXs(e)
    {

        return new(ModelManager_1.ModelManager.PowerModel.CheckItemIfPowerItem(e) ? PowerCurrencyItem_1.PowerCurrencyItem : CommonCurrencyItem_1.CommonCurrencyItem)
    }
    async SetCurrencyItemList(t)
    {

        this.PTt || (this.PTt = new Array; this.nGe = []);
        let r = void 0;
        for (let e = this.PTt.length; e < t.length; e++)
        {

            const r = this.qXs(t[e]);
            this.PTt.push(r);
            var o = r.CreateByResourceIdAsync(this.NPt; this.xTt);
            this.nGe.push(o)
        }
        await Promise.all(this.nGe);
        for (let e = 0; e < t.length; e++)
        {

            const r = this.PTt[e];
            r.RefreshTemp(t[e]);
            r.SetActive(!0), r.RefreshAddButtonActive()
        }
        for (let e = t.length; e < this.PTt.length; e++)(r = this.PTt[e]).SetActive(!1)
    }
    GetCurrencyItemList()
    {

        return this.PTt
    }
}
exports.CommonCurrencyItemListComponent = CommonCurrencyItemListComponent;
//# sourceMappingURL=CommonCurrencyItemListComponent.js.map
