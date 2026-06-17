"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoShopSelectCard = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
KurotatoCardInfoItem_1 = require("../AttrSelect/KurotatoCardInfoItem");
class KurotatoShopSelectCard extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.Bvu = new KurotatoCardInfoItem_1.KurotatoCardInfoItem;
        this.FdC = void 0;
        this.p5t = () =>
        {

            ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount() >= this.Pe.Cost && this.FdC?.(this.Pe.SelectionId)
        };
        this.ZcC = (t, e) =>
        {

            ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoShopRewardLock(t)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIText]];
        this.BtnBindInfo = [[1;
this.p5t]]
    }
    async OnBeforeStartAsync()
    {

        await this.Bvu.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    SetConfirmCb(t)
    {

        this.FdC = t
    }
    Refresh(t, e, r)
    {

        this.Pe = t;
        this.b5m()
    }
    b5m()
    {

        this.Bvu.Refresh(
        {

            Id: this.Pe.Id,
            SelectionId: this.Pe.SelectionId,
            HasBuy: this.Pe.HasBuy,
            IsRecommend: this.Pe.IsRecommend,
            CardType: this.Pe.CardType,
            HasLock: this.Pe.IsLock,
            ShowLock: !0,
            Cost: this.Pe.Cost
        });
        this.Bvu.SetLockToggleCb(this.ZcC);
        this.GetText(3).SetText("x" + this.Pe.Cost.toString());
        this.GetItem(4).SetUIActive(this.Pe.HasBuy);
        this.GetButton(1).GetRootComponent().SetUIActive(!this.Pe.HasBuy);
        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        let e = 0;
        e = 0 === this.Pe.CardType ? t.GetWeaponConfigByWeaponId(this.Pe.Id)?.ShopBasicCost ?? 0 : t.GetItemConfigByItemId(this.Pe.Id)?.ShopBasicCost ?? 0;
        this.GetText(5).SetText(e.toString());
        t = ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount();
        this.GetButton(1).SetSelfInteractive(t >= this.Pe.Cost)
    }
}
exports.KurotatoShopSelectCard = KurotatoShopSelectCard;
//# sourceMappingURL=KurotatoShopSelectCard.js.map
