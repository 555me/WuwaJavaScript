"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineViewBtnItem = exports.EBtnComponents = exports.DangoBrawlCombineViewListItem = exports.EItemComponents = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlCombineViewGrid_1 = require("./DangoBrawlCombineViewGrid");
var EItemComponents, EBtnComponents;
! function (e)
{
    e[e.PrefabItem = 0] = "PrefabItem";
    e[e.ItemLayout = 1] = "ItemLayout";
    e[e.PlusLayout = 2] = "PlusLayout";
    e[e.PlusItem = 3] = "PlusItem";
    e[e.BtnCombine = 4] = "BtnCombine"
}(EItemComponents = exports.EItemComponents || (exports.EItemComponents = {}));
class DangoBrawlCombineViewListItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnCombineClick = void 0;
        this.OnGridClick = void 0;
        this.IsGridSelected = void 0;
        this.V2S = void 0;
        this.H2S = void 0;
        this.j2S = void 0;
        this.$2S = [];
        this.$8i = void 0;
        this.$pt = void 0;
        this.W2S = () =>
        {
            var e = new DangoBrawlCombineViewGrid_1.DangoBrawlCombineViewGrid;
            return this.K2S(e), e
        };
        this.afv = () =>
        {
            var e = this.$8i;
            void 0 !== e && e.AllowCombine && e.RowData.CanCombine && (e.RowData.IsLock ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.OnlyCombineOneSpeWeapon) : DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || this.OnCombineClick?.(e.RowData))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EItemComponents.PrefabItem, UE.UIItem], [EItemComponents.ItemLayout, UE.UIHorizontalLayout], [EItemComponents.PlusLayout, UE.UIHorizontalLayout], [EItemComponents.PlusItem, UE.UIItem], [EItemComponents.BtnCombine, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.GetItem(EItemComponents.PlusItem)?.SetUIActive(!1);
        var e = this.GetItem(EItemComponents.PrefabItem);
        t = this.GetHorizontalLayout(EItemComponents.ItemLayout);
        i = LguiUtil_1.LguiUtil.CopyItem(e, t.RootUIComp);
        i.SetUIActive(!1);
        this.H2S = new GenericLayout_1.GenericLayout(t; this.W2S; i.GetOwner());
        this.j2S = new DangoBrawlCombineViewBtnItem;
        this.j2S.OnClickOperationCombine = this.afv;
        this.V2S = new DangoBrawlCombineViewGrid_1.DangoBrawlCombineViewGrid;
        this.K2S(this.V2S), await Promise.all([this.V2S.CreateThenShowByActorAsync(e.GetOwner());
this.j2S.CreateThenShowByActorAsync(this.GetItem(EItemComponents.BtnCombine).GetOwner())])
    }
    OnStart()
    {
        this.kyr()
    }
    OnBeforeDestroy()
    {
        this.jyr()
    }
    kyr()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    K2S(e)
    {
        e.OnGridClick = (e, t) => this.OnGridClick?.(e, t);
        e.IsSelected = e => this.IsGridSelected?.(e) ?? !1
    }
    Refresh(e, t, i)
    {
        var n = (this.$8i = e).RowData;
        r = this.Q2S(n);
        r.sort((e, t) => DangoBrawlCombineViewListItem.X2S(e) - DangoBrawlCombineViewListItem.X2S(t) || e.ItemId - t.ItemId);
        this.V2S.RefreshByGridData(this.Y2S(n.ResultItemId));
        this.H2S.RefreshByData(r);
        this.z2S(Math.max(0, r.length - 1));
        this.J2S(e.AllowCombine && n.CanCombine, n.IsLock);
        this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinBtnStart)
    }
    J2S(e, t)
    {
        void 0 !== this.j2S && (this.j2S.SetUiActive(e), e) && this.j2S.SetLock(t)
    }
    RefreshGridSelection()
    {
        if (this.V2S?.SetSelected(this.IsGridSelected?.(this.V2S.ItemId) ?? !1), void 0 !== this.H2S)
            for (const e of this.H2S.GetLayoutItemList()) e.SetSelected(this.IsGridSelected?.(e.ItemId) ?? !1)
    }
    z2S(t)
    {
        var e = this.GetItem(EItemComponents.PlusItem);
        i = this.GetHorizontalLayout(EItemComponents.PlusLayout)?.RootUIComp;
        if (void 0 !== e && void 0 !== i)
        {
            for (; this.$2S.length < t;)
            {
                var n = LguiUtil_1.LguiUtil.CopyItem(e, i);
                n.SetUIActive(!1);
                this.$2S.push(n)
            }
            for (let e = 0; e < this.$2S.length; e++) this.$2S[e].SetUIActive(e < t)
        }
    }
    Q2S(t)
    {
        var i = [];
        n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemComposeById(t.ComposeId)?.NeedItems ?? [];
        if (0 !== n.length)
            for (let e = 0; e < n.length; e++)
            {
                var r = n[e];
                o = e < t.SourceItems.length ? t.SourceItems[e].Uid : 0;
                s = e < t.SourceItems.length ? t.SourceItems[e].Source : DangoBrawlDefine_1.EDragSourceKind.Bag;
                i.push(this.Z2S(o, r, s))
            }
        return i
    }
    Z2S(e, t, i)
    {
        var n = 0 < e;
        r = n && (i === DangoBrawlDefine_1.EDragSourceKind.Bag || i === DangoBrawlDefine_1.EDragSourceKind.Bench);
        n = n && i === DangoBrawlDefine_1.EDragSourceKind.Shop;
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewGridData,
        {
            ItemUid: e,
            ItemId: t,
            IsExist: r,
            IsShop: n || void 0
        })
    }
    Y2S(e)
    {
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewGridData,
        {
            ItemUid: 0,
            ItemId: e,
            IsExist: !1,
            IsShop: void 0
        })
    }
    static X2S(e)
    {
        return e.IsExist ? 0 : !0 === e.IsShop ? 1 : 2
    }
}
exports.DangoBrawlCombineViewListItem = DangoBrawlCombineViewListItem,
    function (e)
    {
        e[e.BtnItem = 0] = "BtnItem";
        e[e.PnlNormal = 1] = "PnlNormal";
        e[e.PnlLock = 2] = "PnlLock";
        e[e.TxtBtnName = 3] = "TxtBtnName"
    }(EBtnComponents = exports.EBtnComponents || (exports.EBtnComponents = {}));
class DangoBrawlCombineViewBtnItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnClickOperationCombine = void 0;
        this.afv = () =>
        {
            this.OnClickOperationCombine?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBtnComponents.BtnItem, UE.UIButtonComponent], [EBtnComponents.PnlNormal, UE.UIItem], [EBtnComponents.PnlLock, UE.UIItem], [EBtnComponents.TxtBtnName, UE.UIText]];
        this.BtnBindInfo = [[EBtnComponents.BtnItem;
this.afv]]
    }
    SetLock(e)
    {
        this.GetItem(EBtnComponents.PnlLock)?.SetUIActive(e);
        this.GetItem(EBtnComponents.PnlNormal)?.SetUIActive(!e)
    }
}
exports.DangoBrawlCombineViewBtnItem = DangoBrawlCombineViewBtnItem;
//# sourceMappingURL=DangoBrawlCombineViewListItem.js.map
