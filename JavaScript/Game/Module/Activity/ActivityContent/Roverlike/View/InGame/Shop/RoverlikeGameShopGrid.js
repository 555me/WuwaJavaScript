"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopGrid = void 0;
const ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
RoverlikeGameShopDiscountTagComponent_1 = require("./RoverlikeGameShopDiscountTagComponent");
class RoverlikeGameShopGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.Bn = void 0
    }
    BindOnSelect(e)
    {
        this.Bn = e
    }
    OnStart()
    {
        this.SetUseFixedAsync(!0)
    }
    OnRefresh(e, o, i)
    {
        this.Data = e;
        var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(e.ShowItemId);
        t = ModelManager_1.ModelManager.RoverlikeModel?.Gold ?? 0;
        t = {
            CurPrice: e.FinalPrice,
            OriginalPrice: e.OriginalPrice,
            CurrencyNotEnough: t < e.FinalPrice
        };
        r = {
            Type: 4,
            Data: e,
            IconPath: r.Icon,
            QualityId: r.Quality,
            IsRogueFinish: e.IsBought,
            ItemPrice: t
        };
        t = (this.Apply(r); this.SetSelected(e.IsSelected), e.OriginalPrice > e.FinalPrice);
        this.RefreshComponent(RoverlikeGameShopDiscountTagComponent_1.RoverlikeGameShopDiscountTagComponent, t, e)
    }
    OnExtendToggleStateChanged(e)
    {
        1 === e && this.Data && this.Bn?.(this.Data)
    }
    GetKey(e, o)
    {
        return e.IncId
    }
}
exports.RoverlikeGameShopGrid = RoverlikeGameShopGrid;
//# sourceMappingURL=RoverlikeGameShopGrid.js.map
