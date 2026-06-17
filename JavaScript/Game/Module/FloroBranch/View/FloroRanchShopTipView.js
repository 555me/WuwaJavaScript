"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchShopTipView = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../Util/LguiUtil");
FloroRanchCommonTipItem_1 = require("./Item/FloroRanchCommonTipItem");
FloroRanchToyGridItem_1 = require("./Item/FloroRanchToyGridItem");
class FloroRanchShopTipView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.RAu = [];
        this.wAu = -1;
        this.LDu = () =>
        {};
        this.Uad = () =>
        {};
        this.Xuu = void 0;
        this.rcu = async () =>
        {

            var i = new FloroRanchToyGridItem_1.FloroRanchToyGridItem;
            t = (i.BindClickCallback(this.kdu); this.GetItem(3));
            e = this.GetItem(2);
            t = LguiUtil_1.LguiUtil.CopyItem(t, e);
            await i.CreateThenShowByActorAsync(t.GetOwner());
            this.RAu.push(i)
        };
        this.e2u = i =>
        {

            this.CloseMe();
            this.LDu?.(this.wAu)
        };
        this.kdu = i =>
        {

            this.$du(i)
        };
        this.LAu = () =>
        {

            var i; -
            1 !== this.wAu && (i = this.RAu[this.wAu]) && i.SetSelectState(!1)
        };
        this.lyt = () =>
        {

            this.CloseMe();
            this.gPe()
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
        e = (this.RAu.length = 0; this.wAu = -1, ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount);
        for (let i = 0; i < e; i++) t.push(this.rcu());
        await Promise.all(t);
        this.Xuu = new FloroRanchCommonTipItem_1.FloroRanchCommonTipItem;
        this.Xuu.TermGroup = 4;
        var i = this.GetItem(1);
        await this.Xuu.CreateThenShowByActorAsync(i.GetOwner())
    }
    OnBeforeShow()
    {

        var i;
        t = this.OpenParam;
        t && (i = t.ToyPoint; this.LDu = t.SellCallback; this.Uad = t.ShowToyListCallback; this.LDu) && this.Uad && (this.Uad(!1); this.PAu(); this.$du(i))
    }
    OnBeforeHide()
    {

        this.Uad(!0)
    }
    PAu()
    {

        var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
        e = [];
        for (let i = 0; i < t; i++)
        {

            var s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(i);
            e.push(s || void 0)
        }
        for (let i = 0; i < this.RAu.length; i++)
        {

            var h = this.RAu[i];
            e[i] ? h.RefreshItemGrid(e[i]) : h.RefreshItemGrid(void 0)
        }
    }
    $du(i)
    {

        this.LAu();
        this.wAu !== i && (this.wAu = i);
        var t = this.RAu[this.wAu];
        t = (t && t.SetSelectState(!0), ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(i));
        t && this.Xuu.RefreshInfoTipByParam(
        {

            TipType: 0,
            EntityData: t,
            RemoveCallback: this.e2u
        })
    }
    gPe()
    {

        this.wAu = -1
    }
}
exports.FloroRanchShopTipView = FloroRanchShopTipView;
//# sourceMappingURL=FloroRanchShopTipView.js.map
