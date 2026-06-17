"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoAttrSelectCard = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
KurotatoCardInfoItem_1 = require("./KurotatoCardInfoItem");
class KurotatoAttrSelectCard extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.eVi = new KurotatoCardInfoItem_1.KurotatoCardInfoItem;
        this.qcC = void 0;
        this.GGt = () =>
        {

            this.qcC?.(this.Pe.SelectionId)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText]];
        this.BtnBindInfo = [[1;
this.GGt]]
    }
    async OnBeforeStartAsync()
    {

        await this.eVi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    SetFunctionCb(t)
    {

        this.qcC = t
    }
    Refresh(t, r, e)
    {

        this.Pe = t;
        this.eVi.Refresh(
        {

            Id: t.ItemId,
            SelectionId: t.SelectionId,
            Cost: 0,
            HasBuy: !1,
            IsRecommend: !1,
            CardType: 1,
            HasLock: !1,
            ShowLock: !1
        });
        this.GetButton(1).GetRootComponent().SetUIActive(1 === t.SelectType)
    }
}
exports.KurotatoAttrSelectCard = KurotatoAttrSelectCard;
//# sourceMappingURL=KurotatoAttrSelectCard.js.map
