"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoShopSelectCard = void 0;
const UE = require("ue");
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
        this.kM0 = void 0;
        this._Sv = void 0;
        this.p5t = () =>
        {
            ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount() >= this.Pe.Cost && this.FdC?.(this.Pe.SelectionId)
        };
        this.ZcC = (t, i) =>
        {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoShopRewardLock(t)
        };
        this.qM0 = t =>
        {
            this.kM0?.(this.Pe.SelectionId, t)
        };
        this.uSv = (t, i) =>
        {
            this._Sv?.(this.Pe.SelectionId, t, i)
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
    SetBuildTagClickCb(t)
    {
        this.kM0 = t
    }
    SetAttrPreviewCb(t)
    {
        this._Sv = t
    }
    ClearAttrPreviewSelection()
    {
        this.Bvu.ClearAttrPreviewSelection()
    }
    Refresh(t, i, e)
    {
        this.Pe = t;
        this.b5m()
    }
    RefreshCurrencyState()
    {
        var t;
        this.Pe && (t = ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount(); this.GetButton(1).SetSelfInteractive(t >= this.Pe.Cost); this.GetText(3).SetChangeColor(t < this.Pe.Cost; this.GetText(3).changeColor))
    }
    SetComposeUpgradeVisible(t)
    {
        this.Bvu.SetComposeUpgradeVisible(t)
    }
    RefreshBuildTagLevel()
    {
        this.Bvu.RefreshBuildTagLevel()
    }
    RefreshHoldNum()
    {
        this.Bvu.RefreshHoldNum()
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
        this.Bvu.SetBuildTagClickCb(this.qM0);
        this.Bvu.SetAttrPreviewCb(this.uSv);
        this.GetText(3).SetText(this.Pe.Cost.toString());
        this.GetItem(4).SetUIActive(this.Pe.HasBuy);
        this.GetButton(1).GetRootComponent().SetUIActive(!this.Pe.HasBuy);
        this.GetText(5).SetText(this.Pe.OriginalCost.toString());
        this.GetText(5).SetUIActive(this.Pe.OriginalCost > this.Pe.Cost);
        this.RefreshCurrencyState()
    }
    ClearBuildTagSelection()
    {
        this.Bvu.ClearBuildTagSelection()
    }
    CloseBuildInfo()
    {
        this.Bvu.CloseBuildInfo()
    }
    GetSelectionId()
    {
        return this.Pe?.SelectionId ?? 0
    }
    IsRecommend()
    {
        return this.Pe?.IsRecommend ?? !1
    }
    HasBuildTag()
    {
        return this.Bvu.HasBuildTag()
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        var i;
        e = t[0];
        return "ShopCard" === e ? (i = this.GetRootItem()) ? [i, i] : void 0 : "ShopRecommend" === e || "ShopCardLock" === e || "ShopBuildTag" === e || "ShopCardDes" === e ? this.Bvu.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.KurotatoShopSelectCard = KurotatoShopSelectCard;
//# sourceMappingURL=KurotatoShopSelectCard.js.map
