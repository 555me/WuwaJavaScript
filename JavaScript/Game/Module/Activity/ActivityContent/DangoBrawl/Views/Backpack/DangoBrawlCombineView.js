"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineView = exports.ECombineSortTier = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiNavigationNewController_1 = require("../../../../../UiNavigation/New/UiNavigationNewController");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlOutBackpackItemData_1 = require("../../Datas/DangoBrawlOutBackpackItemData");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlOutBackpackBag_1 = require("../OutBackpack/DangoBrawlOutBackpackBag");
DangoBrawlOutBackpackBagItem_1 = require("../OutBackpack/DangoBrawlOutBackpackBagItem");
DangoBrawlCombineViewTitleItem_1 = require("./DangoBrawlCombineViewTitleItem");
var ECombineSortTier;
! function (i)
{
    i[i.Ready = 0] = "Ready";
    i[i.NeedsShop = 1] = "NeedsShop";
    i[i.NotReady = 2] = "NotReady"
}(ECombineSortTier = exports.ECombineSortTier || (exports.ECombineSortTier = {}));
class DangoBrawlCombineView extends UiViewBase_1.UiViewBase
{
    constructor(i)
    {
        super(i);
        this.Wim = void 0;
        this.UKS = 0;
        this.BKS = 0;
        this.xKS = !1;
        this.kKS = !1;
        this.GKS = !0;
        this.OKS = !0;
        this.qKS = !1;
        this.FKS = 0;
        this.xuo = 0;
        this.X8u = void 0;
        this.NKS = void 0;
        this.VKS = void 0;
        this.HKS = void 0;
        this.jKS = void 0;
        this.$KS = void 0;
        this.S2M = 1;
        this.M2M = 3;
        this.E2M = 304;
        this.I2M = 720;
        this.eOM = 10;
        this.WKS = () =>
        {
            this.CloseMe()
        };
        this.khy = i => 0 < i && i === this.xuo;
        this.KKS = i =>
        {
            this.xKS && i.CanCombine && this.QKS(i)
        };
        this.XKS = (i, t) =>
        {
            i <= 0 || (this.UiViewSequence?.PlayOrReplaySequenceByName("Switch01"); this.xuo = i; this.YKS(); this.r8l(i); this.zKS(i); this.O9M(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [4, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.WKS]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam;
        i = (void 0 !== i && (this.Wim = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData; this.UKS = i.FocusConfigId; this.xKS = i.AllowCombine; this.BKS = i.FocusUid; this.kKS = i.UseActData; this.GKS = i.ShowIntoSelf; this.OKS = i.ShowSelfIntoOther; this.qKS = i.UseIntoSelfTitleQuick; this.FKS = this.UKS; this.xuo = this.UKS); this.JKS(), [this.ZKS();
this.DDl()]);
        0 < this.UKS && i.push(this.eQS(this.UKS)), await Promise.all(i)
    }
    async eQS(i)
    {
        var t = this.GetItem(1);
        if (void 0 !== t)
        {
            const a = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(i);
            var e = new(a.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem : DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag);
            t = (e.BindExData(a, DangoBrawlDefine_1.DangoBrawlConst.GridSize, Vector2D_1.Vector2D.Create()); e.SetCanSelect(!1); e.SetAutoSetPosition(!1), await e.CreateThenShowByActorAsync(t.GetOwner()), e.RefreshView(); this.tQS(e, i), e instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? e : void 0);
            t instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem && (t.ShowStarsDisplay(!0, !1); t.ShowBlurGridsDisplay(!0));
            this.NKS = e
        }
    }
    async zKS(i)
    {
        var t;
        i <= 0 || (t = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(i), void 0 === this.NKS || this.NKS.MyItemData?.MyTemplateType !== t.MyTemplateType ? (this.NKS?.Destroy(); this.NKS = void 0, await this.eQS(i)) : (this.NKS.BindExData(t, DangoBrawlDefine_1.DangoBrawlConst.GridSize, Vector2D_1.Vector2D.Create()); this.NKS.RefreshView(); this.tQS(this.NKS, i), (t = this.NKS instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? this.NKS : void 0) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem && (t.ShowStarsDisplay(!0, !1); t.ShowBlurGridsDisplay(!0))))
    }
    tQS(i, t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(t)?.IconCombineScale ?? 1;
        i.GetRootItem()?.SetRelativeScale3D(new UE.Vector(t, t, t))
    }
    async DDl()
    {
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.OnCombineInfoClick = i =>
        {
            this.iQS(i.ItemId)
        }, await this.X8u.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
        this.UKS <= 0 ? this.X8u.SetUiActive(!1) : this.r8l(this.UKS)
    }
    r8l(i)
    {
        void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: i,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
            ShowCombine: i !== this.UKS && DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(i),
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.None
        }))
    }
    iQS(i)
    {
        i <= 0 || i === this.UKS || (this.UiViewSequence?.PlayOrReplaySequenceByName("Switch02"); this.UKS = i; this.BKS = 0; this.xuo = i; this.GKS = !0; this.OKS = !0; this.JKS(); this.b3M(); this.r8l(i); this.zKS(i))
    }
    JKS()
    {
        var i;
        t = [];
        e = [];
        for (const o of this.oQS())(o.ResultItemId === this.UKS ? t : e).push(o);
        t.sort(DangoBrawlCombineView.nQS), e.sort(DangoBrawlCombineView.nQS);
        let a = void 0;
        r = void 0;
        this.GKS && 0 < t.length && (i = this.qKS && this.UKS === this.FKS; a = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewTitleData,
        {
            Title: i ? DangoBrawlDefine_1.EDangoBrawlTextKey.CombineIntoSelfTitleQuick : DangoBrawlDefine_1.EDangoBrawlTextKey.CombineIntoSelfTitle,
            RowDataList: this.sQS(t),
            LoopLimitNum: this.S2M,
            LoopMaxHeight: this.E2M,
            LoopItemInterval: this.eOM
        }));
        this.OKS && 0 < e.length && (r = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewTitleData,
        {
            Title: DangoBrawlDefine_1.EDangoBrawlTextKey.CombineSelfIntoOtherTitle,
            RowDataList: this.sQS(e),
            LoopLimitNum: this.M2M,
            LoopMaxHeight: this.I2M,
            LoopItemInterval: this.eOM
        }));
        this.jKS = a;
        this.$KS = r
    }
    sQS(i)
    {
        return [...i.map(i => Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewListItemData,
        {
            RowData: i,
            AllowCombine: this.xKS
        }))]
    }
    oQS()
    {
        return this.UKS <= 0 ? [] : this.kKS && void 0 !== this.Wim ? this.aQS(this.UKS; this.BKS; this.Wim; this.xKS) : this.hQS(this.UKS)
    }
    aQS(i, t, e, a)
    {
        var r = [];
        o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 !== o)
        {
            var s = this.lQS(e);
            for (const h of o)
            {
                var n = h.NeedItems;
                0 === n.length || !n.includes(i) && h.ResultItemId !== i || ((n = this._QS(h, n, t, s, a)).IsLock = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(e, n), r.push(n))
            }
        }
        return r
    }
    hQS(i)
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 !== e)
            for (const o of e)
            {
                var a = o.NeedItems;
                if (0 !== a.length && (a.includes(i) || o.ResultItemId === i))
                {
                    var r = [];
                    for (let i = 0; i < a.length; i++) r[i] = Object.assign(new DangoBrawlInterface_1.CombineItem,
                    {
                        Uid: 0,
                        Source: DangoBrawlDefine_1.EDragSourceKind.Bag
                    });
                    t.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineRowData,
                    {
                        ComposeId: o.Id,
                        ResultItemId: o.ResultItemId,
                        SourceItems: r,
                        CanCombine: !1,
                        SortTier: ECombineSortTier.NotReady,
                        ResultQuality: ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(o.ResultItemId)?.Quality ?? 0
                    }))
                }
            }
        return t
    }
    lQS(i)
    {
        var t = [];
        if (void 0 !== i.BagpackData)
            for (const a of i.BagpackData.GetItemList()) t.push([a.MyUid, a.MyConfigId, DangoBrawlDefine_1.EDragSourceKind.Bag]);
        if (void 0 !== i.BenchData)
            for (const r of i.BenchData.GetItemList()) t.push([r.MyUid, r.MyConfigId, DangoBrawlDefine_1.EDragSourceKind.Bench]);
        i = i.ShopServerData?.MyShopInfo?.DEs;
        if (void 0 !== i)
            for (const o of i)
            {
                var e = o?.mOs;
                void 0 === e || e.v9n <= 0 || t.push([e._z0, e.v9n, DangoBrawlDefine_1.EDragSourceKind.Shop])
            }
        return t
    }
    _QS(i, t, e, a, r)
    {
        var o = new Set;
        s = [];
        let n = !0;
        h = !1;
        for (const _ of t)
        {
            var l = this.uQS(_, e, o, a);
            void 0 === l ? (n = !1, s.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
            {
                Uid: 0,
                Source: DangoBrawlDefine_1.EDragSourceKind.Bag
            }))) : (o.add(l[0]), s.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
            {
                Uid: l[0],
                Source: l[2]
            })), l[2] === DangoBrawlDefine_1.EDragSourceKind.Shop && (h = !0))
        }
        let c;
        return c = n ? h ? ECombineSortTier.NeedsShop : ECombineSortTier.Ready : ECombineSortTier.NotReady, Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineRowData,
        {
            ComposeId: i.Id,
            ResultItemId: i.ResultItemId,
            SourceItems: [...s],
            CanCombine: c === ECombineSortTier.Ready && r,
            SortTier: c,
            ResultQuality: ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(i.ResultItemId)?.Quality ?? 0
        })
    }
    uQS(i, t, e, a)
    {
        if (0 < t)
            for (const r of a)
                if (r[1] === i && r[0] === t && !e.has(r[0])) return r;
        for (const o of a)
            if (o[1] === i && !e.has(o[0])) return o
    }
    async ZKS()
    {
        this.VKS = this.c8e();
        this.HKS = this.c8e(), await Promise.all([this.VKS.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.HKS.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]), await this.b3M()
    }
    c8e()
    {
        var i = new DangoBrawlCombineViewTitleItem_1.DangoBrawlCombineViewTitleItem;
        return i.OnCombineClick = this.KKS;
        i.OnGridClick = this.XKS;
        i.IsGridSelected = this.khy, i
    }
    async b3M()
    {
        await Promise.all([this.D3M(this.VKS; this.jKS);
this.D3M(this.HKS; this.$KS)]);
        this.A3M()
    }
    async D3M(i, t)
    {
        var e;
        void 0 !== i && (e = void 0 !== t && 0 < t.RowDataList.length; i.SetUiActive(e), e) && await i.RefreshAsync(t)
    }
    A3M()
    {
        var i;
        !this.IsDestroyOrDestroying && Info_1.Info.IsInGamepad() && void 0 !== (i = this.U3M()) && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !0, !0, !0)
    }
    U3M()
    {
        if (void 0 !== this.jKS && 0 < this.jKS.RowDataList.length)
        {
            var i = this.VKS?.GetFirstNavigationItem();
            if (void 0 !== i) return i
        }
        if (void 0 !== this.$KS && 0 < this.$KS.RowDataList.length) return this.HKS?.GetFirstNavigationItem()
    }
    YKS()
    {
        this.VKS?.RefreshGridSelection();
        this.HKS?.RefreshGridSelection()
    }
    async QKS(i)
    {
        var [t, e] = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ComputeComposeTarget(i; this.Wim?.BagpackData);
        a = i.SourceItems.map(i => i.Uid);
        r = i.SourceItems.map(i => i.Source);
        o = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ResolveMainUid(i; this.Wim?.BagpackData);
        await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopCompose(o, a, r, i.ComposeId, i.ResultItemId, t, e) && this.CloseMe()
    }
    O9M(i)
    {
        void 0 !== i && i.IsValid() && Info_1.Info.IsInGamepad() && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForViewSameGroup(i)
    }
}(exports.DangoBrawlCombineView = DangoBrawlCombineView).nQS = (i, t) =>
{
    var e = i.SortTier - t.SortTier;
    return 0 != e || 0 != (e = t.ResultQuality - i.ResultQuality) ? e : i.ResultItemId - t.ResultItemId
};
//# sourceMappingURL=DangoBrawlCombineView.js.map
