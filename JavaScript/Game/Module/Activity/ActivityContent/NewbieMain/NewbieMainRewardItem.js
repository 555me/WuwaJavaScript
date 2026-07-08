"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainRewardItem = void 0;
const UE = require("ue");
SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class NewbieMainRewardItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$Tt = void 0;
        this.O2o = void 0;
        this.NTt = void 0;
        this.ssp = () =>
        {
            this.$Tt && this.NTt?.(this.$Tt)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UIItem], [3, UE.UIText]]
    }
    OnStart()
    {
        this.O2o = new SmallItemGrid_1.SmallItemGrid;
        this.O2o.BindOnExtendToggleClicked(this.ssp);
        this.O2o.BindOnCanExecuteChange(() => !1);
        this.O2o.CreateThenShowByActor(this.GetItem(2).GetOwner())
    }
    SetClickCallback(t)
    {
        this.NTt = t
    }
    Refresh(t, i, e)
    {
        this.$Tt = t;
        this.GetText(3).SetText(t.Score.toString());
        this.E30(t);
        t = 0 === t.State ? 0 : 1;
        this.GetSprite(1).SetFillAmount(t)
    }
    E30(t)
    {
        var i, e, s, r;
        this.O2o && t.PreviewReward && ([i, e] = t.PreviewReward; s = 1 === t.State; r = 2 === t.State; t = {
            Data: t.PreviewReward,
            Type: 4,
            ItemConfigId: i.ItemId,
            BottomText: 0 < e ? "" + e : "",
            IsReceivableVisible: s,
            IsReceivedVisible: r,
            IsRedDotVisible: s
        }; this.O2o.ApplyPropSmallItemGrid(t))
    }
}
exports.NewbieMainRewardItem = NewbieMainRewardItem;
//# sourceMappingURL=NewbieMainRewardItem.js.map
