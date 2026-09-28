"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopExchangePopupView = void 0;
const UE = require("ue");
GameplayExchangePopView_1 = require("../../../../../PayShop/GameplayShop/GameplayExchangePopView");
GameplayShopUtil_1 = require("../../../../../PayShop/GameplayShop/GameplayShopUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlShopNumSelectComponent_1 = require("./DangoBrawlShopNumSelectComponent");
class DangoBrawlShopExchangePopupView extends GameplayExchangePopView_1.GameplayExchangePopView
{
    constructor()
    {
        super(...arguments);
        this.wVS = 10;
        this.i_M = 15;
        this.RVS = 16;
        this.LVS = "FED12E"
    }
    CreateNumberSelectComponent(e)
    {
        return new DangoBrawlShopNumSelectComponent_1.DangoBrawlShopNumSelectComponent(e)
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetTitleByTextIdAndArg(DangoBrawlDefine_1.EDangoBrawlTextKey.ShopTitle), super.OnBeforeShow();
        this.TVS()
    }
    TVS()
    {
        var e;
        this.ViewProxy && (this.GetItem(this.i_M)?.SetUIActive(!1); this.GetText(this.RVS)?.SetUIActive(this.ViewProxy.LeftTimeItemVisible && this.ViewProxy.LeftTimeTextVisible), (e = this.GetText(this.wVS)).SetUIActive(this.ViewProxy.LimitTextItemVisible); this.ViewProxy.LimitTextItemVisible) && (GameplayShopUtil_1.GameplayShopUtil.SetText(e; this.ViewProxy.LimitTextData); e.SetColor(UE.Color.FromHex(this.LVS)))
    }
}
exports.DangoBrawlShopExchangePopupView = DangoBrawlShopExchangePopupView;
//# sourceMappingURL=DangoBrawlShopExchangePopupView.js.map
