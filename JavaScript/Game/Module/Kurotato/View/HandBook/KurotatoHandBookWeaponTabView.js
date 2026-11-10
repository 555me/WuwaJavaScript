"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoHandBookWeaponTabView = void 0;
const UE = require("ue");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
KurotatoWeaponMediumItemGrid_1 = require("../Components/KurotatoWeaponMediumItemGrid");
KurotatoItemInfoTipPanel_1 = require("../Overview/KurotatoItemInfoTipPanel");
KurotatoHandBookWeaponViewTabItem_1 = require("./KurotatoHandBookWeaponViewTabItem");
class KurotatoHandBookWeaponTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.CNe = void 0;
        this.Esc = -1;
        this.B7t = void 0;
        this.zBy = void 0;
        this.JBy = [];
        this.wTp = void 0;
        this.$wn = i =>
        {
            0 === this.Esc && this.CNe.ReadKurotatoWeaponRedDot();
            1 === this.Esc && this.CNe.ReadKurotatoItemRedDot();
            this.Esc = i;
            this.B7t?.SelectGridProxyByKey(i);
            const t = 0 === i ? this.CNe.GetKurotatoWeaponList() : this.CNe.GetKurotatoItemList();
            this.JBy = t.map(i => i.Id);
            this.zBy?.SelectGridProxy(-1);
            this.zBy?.RefreshByData(t, !1, () =>
            {
                this.PTp(t[0].Id);
                this.zBy?.ScrollToGridIndex(0)
            }, !0);
            var [i, e] = 0 === i ? this.CNe.GetWeaponUnlockNum() : this.CNe.GetItemUnlockNum();
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Kurotato_Handbook_Collect", i, e)
        };
        this.PTp = t =>
        {
            var i = this.JBy.findIndex(i => i === t);
            this.zBy?.SelectGridProxy(i);
            this.wTp?.Refresh(this.Esc, t, !0, !1)
        };
        this.Hwn = () =>
        {
            var i = new KurotatoHandBookWeaponViewTabItem_1.KurotatoHandBookWeaponViewTabItem;
            return i.OnToggleCallBack = this.$wn, i
        };
        this.O6u = () =>
        {
            const t = new KurotatoWeaponMediumItemGrid_1.KurotatoWeaponMediumItemGrid;
            return t.IsShowItemCount = !1;
            t.IsShowLock = !0;
            t.IsShowNew = !0, t.BindCallback(i =>
            {
                1 === i && this.PTp(t.Data.Id)
            }), t
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILayoutBase], [1, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UILoopScrollViewComponent]]
    }
    async OnBeforeStartAsync()
    {
        this.CNe = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData();
        this.B7t = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0); this.Hwn);
        this.zBy = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(6); this.GetItem(3).GetOwner(); this.O6u);
        var i = [];
        i.push(this.B7t.RefreshByDataAsync([0, 1]));
        this.wTp = new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel;
        this.wTp.IsOutside = !0;
        this.wTp.IsInHandBook = !0, i.push(this.wTp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(i);
        this.$wn(0)
    }
    OnShowUiTabViewFromToggle()
    {
        this.GetTabBehavior(UiTabSequence_1.UiTabSequence)?.PlaySequence("Switch");
        this.T50()
    }
    OnShowUiTabViewFromView()
    {
        this.T50()
    }
    T50()
    {
        -1 !== this.Esc && this.zBy?.RefreshAllGridProxies()
    }
    HideUiTabView(i)
    {
        super.HideUiTabView(i);
        this.CNe.ReadKurotatoItemRedDot();
        this.CNe.ReadKurotatoWeaponRedDot()
    }
}
exports.KurotatoHandBookWeaponTabView = KurotatoHandBookWeaponTabView;
//# sourceMappingURL=KurotatoHandBookWeaponTabView.js.map
