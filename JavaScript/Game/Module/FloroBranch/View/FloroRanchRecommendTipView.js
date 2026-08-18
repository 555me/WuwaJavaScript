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
        this.YNp = [];
        this.zNp = [];
        this.zRu = -1;
        this.JNp = void 0;
        this.nDp = 0;
        this.kD_ = async t =>
        {
            var i = new FloroRanchHandBookSmallSlotItem_1.FloroRanchHandBookSmallSlotItem;
            a = (i.SetActivityDataType(this.nDp), i.BindClickCallback(this.ZNp); this.GetItem(3));
            o = this.GetItem(2);
            a = LguiUtil_1.LguiUtil.CopyItem(a, o);
            o = (await i.CreateThenShowByActorAsync(a.GetOwner()); this.YNp.push(i); this.YNp.length - 1);
            await i.RefreshAsync(t, !1, o);
            i.GetRootItem().SetAlpha(1)
        };
        this.ZNp = t =>
        {
            t = this.YNp.indexOf(t);
            t < 0 || this.e3p(t)
        };
        this.t3p = () =>
        {
            var t;
            this.zRu < 0 || (t = this.YNp[this.zRu]) && t.OnDeselected()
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
        i = (this.YNp.length = 0; this.zRu = -1; this.OpenParam);
        this.nDp = i?.ActivityDataType ?? 0;
        this.zNp.length = 0, i?.RefreshDataList?.length && this.zNp.push(...i.RefreshDataList);
        for (const o of this.zNp) t.push(this.kD_(o));
        await Promise.all(t);
        this.JNp = new FloroRanchCommonTipItem_1.FloroRanchCommonTipItem;
        this.JNp.TermGroup = 4;
        var a = this.GetItem(1);
        await this.JNp.CreateThenShowByActorAsync(a.GetOwner());
        this.zNp.length <= 0 || (await this.i3p(); a = i?.DefaultIndex ?? 0; this.e3p(a))
    }
    async i3p()
    {
        var i = Math.min(this.YNp.length; this.zNp.length);
        a = [];
        for (let t = 0; t < i; t++) a.push(this.YNp[t].RefreshAsync(this.zNp[t], !1, t));
        await Promise.all(a);
        this.r3p()
    }
    r3p()
    {
        for (const t of this.YNp) t.GetRootItem().SetAlpha(1)
    }
    e3p(t)
    {
        var i;
        t < 0 || t >= this.zNp.length || (this.t3p(); this.zRu = t, (i = this.YNp[t]) && i.OnSelected(); i = this.zNp[t], (t = this.o3p(i)) && this.JNp.RefreshInfoTipByParam(t))
    }
    o3p(t)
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
