"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaReplaceCard = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
PhantomArenaCard_1 = require("./PhantomArenaCard");
class PhantomArenaReplaceCard extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Card = void 0;
        this.ClickCallback = void 0
    }
    async OnBeforeStartAsync()
    {

        this.Card = new PhantomArenaCard_1.PhantomArenaCard;
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "PnlStateChange" : "PnlStateChange_New";
        this.Card.AddComponentsRegisterInfoByResourceId([5, e]);
        this.Card.SetCardProxy(this), await this.Card.CreateThenShowByActorAsync(this.GetRootActor())
    }
    Refresh(e, t, r)
    {

        this.Card.Refresh(e)
    }
    Oi1()
    {

        this.Card.GetComponent(5)?.SetActive(!0)
    }
    qi1()
    {

        this.Card.GetComponent(5)?.SetActive(!1)
    }
    PointerClickCard(e, t)
    {

        1 === t ? (this.Oi1(); this.ClickCallback?.(e, !0)) : (this.qi1(); this.ClickCallback?.(e, !1))
    }
    SetSelectState(e)
    {

        this.Card.SetSelectedState(e)
    }
    PointerEnterCard(e)
    {}
    PointerDownCard(e)
    {}
    GetKey(e, t)
    {

        return e.CardId
    }
}
exports.PhantomArenaReplaceCard = PhantomArenaReplaceCard;
//# sourceMappingURL=PhantomArenaReplaceCard.js.map
