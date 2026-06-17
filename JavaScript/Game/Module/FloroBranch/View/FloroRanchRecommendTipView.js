"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchRecommendTipView = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../Util/LguiUtil");
FloroRanchUnlockCardData_1 = require("../Data/UnlockData/FloroRanchUnlockCardData");
FloroRanchUnlockToyData_1 = require("../Data/UnlockData/FloroRanchUnlockToyData");
FloroRanchCommonTipItem_1 = require("./Item/FloroRanchCommonTipItem");
FloroRanchHandBookSmallSlotItem_1 = require("./Item/FloroRanchHandBookSmallSlotItem");
class FloroRanchRecommendTipView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.s2p = [];
        this.a2p = [];
        this.zRu = -1;
        this.h2p = void 0;
        this.ewp = 0;
        this.kD_ = async t =>
        {

            var i = new FloroRanchHandBookSmallSlotItem_1.FloroRanchHandBookSmallSlotItem;
            a = (i.SetActivityDataType(this.ewp), i.BindClickCallback(this.l2p); this.GetItem(3));
            o = this.GetItem(2);
            a = LguiUtil_1.LguiUtil.CopyItem(a, o);
            o = (await i.CreateThenShowByActorAsync(a.GetOwner()); this.s2p.push(i); this.s2p.length - 1);
            await i.RefreshAsync(t, !1, o);
            i.GetRootItem().SetAlpha(1)
        };
        this.l2p = t =>
        {

            t = this.s2p.indexOf(t);
            t < 0 || this._2p(t)
        };
        this.u2p = () =>
        {

            var t;
            this.zRu < 0 || (t = this.s2p[this.zRu]) && t.OnDeselected()
        };
        this.lyt = () =>
        {

            this.CloseMe();
            this.zRu = -1
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [1, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.lyt]]
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        i = (this.s2p.length = 0; this.zRu = -1; this.OpenParam);
        this.ewp = i?.ActivityDataType ?? 0;
        this.a2p.length = 0, i?.RefreshDataList?.length && this.a2p.push(...i.RefreshDataList);
        for (const o of this.a2p) t.push(this.kD_(o));
        await Promise.all(t);
        this.h2p = new FloroRanchCommonTipItem_1.FloroRanchCommonTipItem;
        this.h2p.TermGroup = 4;
        var a = this.GetItem(1);
        await this.h2p.CreateThenShowByActorAsync(a.GetOwner());
        this.a2p.length <= 0 || (await this.c2p(); a = i?.DefaultIndex ?? 0; this._2p(a))
    }
    async c2p()
    {

        var i = Math.min(this.s2p.length; this.a2p.length);
        a = [];
        for (let t = 0; t < i; t++) a.push(this.s2p[t].RefreshAsync(this.a2p[t], !1, t));
        await Promise.all(a);
        this.d2p()
    }
    d2p()
    {

        for (const t of this.s2p) t.GetRootItem().SetAlpha(1)
    }
    _2p(t)
    {

        var i;
        t < 0 || t >= this.a2p.length || (this.u2p(); this.zRu = t, (i = this.s2p[t]) && i.OnSelected(); i = this.a2p[t], (t = this.m2p(i)) && this.h2p.RefreshInfoTipByParam(t))
    }
    m2p(t)
    {

        return t instanceof FloroRanchUnlockCardData_1.FloroRanchUnlockCardData ?
        {

            TipType: 3,
            CardData: t.GetCardData()
        } : t instanceof FloroRanchUnlockToyData_1.FloroRanchUnlockToyData ?
        {

            TipType: 2,
            ToyData: t.GetToyData()
        } : void 0
    }
}
exports.FloroRanchRecommendTipView = FloroRanchRecommendTipView;
//# sourceMappingURL=FloroRanchRecommendTipView.js.map
