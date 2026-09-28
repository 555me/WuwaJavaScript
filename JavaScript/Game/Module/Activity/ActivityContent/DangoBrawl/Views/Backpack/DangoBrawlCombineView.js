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
        this.s2S = 0;
        this.a2S = 0;
        this.h2S = !1;
        this.l2S = !1;
        this._2S = !0;
        this.u2S = !0;
        this.c2S = !1;
        this.d2S = 0;
        this.xuo = 0;
        this.X8u = void 0;
        this.m2S = void 0;
        this.g2S = void 0;
        this.f2S = void 0;
        this.C2S = void 0;
        this.p2S = void 0;
        this.gCM = 1;
        this.fCM = 3;
        this.CCM = 304;
        this.pCM = 720;
        this.JpM = 10;
        this.v2S = () =>
        {
            this.CloseMe()
        };
        this.wsy = i => 0 < i && i === this.xuo;
        this.y2S = i =>
        {
            this.h2S && i.CanCombine && this.S2S(i)
        };
        this.M2S = (i, t) =>
        {
            i <= 0 || (this.UiViewSequence?.PlayOrReplaySequenceByName("Switch01"); this.xuo = i; this.E2S(); this.r8l(i); this.I2S(i); this.sRM(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [4, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.v2S]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam;
        i = (void 0 !== i && (this.Wim = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData; this.s2S = i.FocusConfigId; this.h2S = i.AllowCombine; this.a2S = i.FocusUid; this.l2S = i.UseActData; this._2S = i.ShowIntoSelf; this.u2S = i.ShowSelfIntoOther; this.c2S = i.UseIntoSelfTitleQuick; this.d2S = this.s2S; this.xuo = this.s2S); this.T2S(), [this.R2S();
this.DDl()]);
        0 < this.s2S && i.push(this.w2S(this.s2S)), await Promise.all(i)
    }
    async w2S(i)
    {
        var t = this.GetItem(1);
        if (void 0 !== t)
        {
            const a = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(i);
            var e = new(a.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem : DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag);
            t = (e.BindExData(a, DangoBrawlDefine_1.DangoBrawlConst.GridSize, Vector2D_1.Vector2D.Create()); e.SetCanSelect(!1); e.SetAutoSetPosition(!1), await e.CreateThenShowByActorAsync(t.GetOwner()), e.RefreshView(); this.L2S(e, i), e instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? e : void 0);
            t instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem && (t.ShowStarsDisplay(!0, !1); t.ShowBlurGridsDisplay(!0));
            this.m2S = e
        }
    }
    async I2S(i)
    {
        var t;
        i <= 0 || (t = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(i), void 0 === this.m2S || this.m2S.MyItemData?.MyTemplateType !== t.MyTemplateType ? (this.m2S?.Destroy(); this.m2S = void 0, await this.w2S(i)) : (this.m2S.BindExData(t, DangoBrawlDefine_1.DangoBrawlConst.GridSize, Vector2D_1.Vector2D.Create()); this.m2S.RefreshView(); this.L2S(this.m2S, i), (t = this.m2S instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? this.m2S : void 0) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem && (t.ShowStarsDisplay(!0, !1); t.ShowBlurGridsDisplay(!0))))
    }
    L2S(i, t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(t)?.IconCombineScale ?? 1;
        i.GetRootItem()?.SetRelativeScale3D(new UE.Vector(t, t, t))
    }
    async DDl()
    {
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.OnCombineInfoClick = i =>
        {
            this.P2S(i.ItemId)
        }, await this.X8u.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
        this.s2S <= 0 ? this.X8u.SetUiActive(!1) : this.r8l(this.s2S)
    }
    r8l(i)
    {
        void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: i,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
            ShowCombine: i !== this.s2S && DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(i),
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.None
        }))
    }
    P2S(i)
    {
        i <= 0 || i === this.s2S || (this.UiViewSequence?.PlayOrReplaySequenceByName("Switch02"); this.s2S = i; this.a2S = 0; this.xuo = i; this._2S = !0; this.u2S = !0; this.T2S(); this.UMM(); this.r8l(i); this.I2S(i))
    }
    T2S()
    {
        var i;
        t = [];
        e = [];
        for (const o of this.D2S())(o.ResultItemId === this.s2S ? t : e).push(o);
        t.sort(DangoBrawlCombineView.A2S), e.sort(DangoBrawlCombineView.A2S);
        let a = void 0;
        r = void 0;
        this._2S && 0 < t.length && (i = this.c2S && this.s2S === this.d2S; a = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewTitleData,
        {
            Title: i ? DangoBrawlDefine_1.EDangoBrawlTextKey.CombineIntoSelfTitleQuick : DangoBrawlDefine_1.EDangoBrawlTextKey.CombineIntoSelfTitle,
            RowDataList: this.U2S(t),
            LoopLimitNum: this.gCM,
            LoopMaxHeight: this.CCM,
            LoopItemInterval: this.JpM
        }));
        this.u2S && 0 < e.length && (r = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewTitleData,
        {
            Title: DangoBrawlDefine_1.EDangoBrawlTextKey.CombineSelfIntoOtherTitle,
            RowDataList: this.U2S(e),
            LoopLimitNum: this.fCM,
            LoopMaxHeight: this.pCM,
            LoopItemInterval: this.JpM
        }));
        this.C2S = a;
        this.p2S = r
    }
    U2S(i)
    {
        return [...i.map(i => Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewListItemData,
        {
            RowData: i,
            AllowCombine: this.h2S
        }))]
    }
    D2S()
    {
        return this.s2S <= 0 ? [] : this.l2S && void 0 !== this.Wim ? this.B2S(this.s2S; this.a2S; this.Wim; this.h2S) : this.x2S(this.s2S)
    }
    B2S(i, t, e, a)
    {
        var r = [];
        o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 !== o)
        {
            var s = this.k2S(e);
            for (const h of o)
            {
                var n = h.NeedItems;
                0 === n.length || !n.includes(i) && h.ResultItemId !== i || ((n = this.G2S(h, n, t, s, a)).IsLock = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(e, n), r.push(n))
            }
        }
        return r
    }
    x2S(i)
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
    k2S(i)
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
    G2S(i, t, e, a, r)
    {
        var o = new Set;
        s = [];
        let n = !0;
        h = !1;
        for (const _ of t)
        {
            var l = this.O2S(_, e, o, a);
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
    O2S(i, t, e, a)
    {
        if (0 < t)
            for (const r of a)
                if (r[1] === i && r[0] === t && !e.has(r[0])) return r;
        for (const o of a)
            if (o[1] === i && !e.has(o[0])) return o
    }
    async R2S()
    {
        this.g2S = this.c8e();
        this.f2S = this.c8e(), await Promise.all([this.g2S.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.f2S.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]), await this.UMM()
    }
    c8e()
    {
        var i = new DangoBrawlCombineViewTitleItem_1.DangoBrawlCombineViewTitleItem;
        return i.OnCombineClick = this.y2S;
        i.OnGridClick = this.M2S;
        i.IsGridSelected = this.wsy, i
    }
    async UMM()
    {
        await Promise.all([this.BMM(this.g2S; this.C2S);
this.BMM(this.f2S; this.p2S)]);
        this.xMM()
    }
    async BMM(i, t)
    {
        var e;
        void 0 !== i && (e = void 0 !== t && 0 < t.RowDataList.length; i.SetUiActive(e), e) && await i.RefreshAsync(t)
    }
    xMM()
    {
        var i;
        !this.IsDestroyOrDestroying && Info_1.Info.IsInGamepad() && void 0 !== (i = this.kMM()) && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !0, !0, !0)
    }
    kMM()
    {
        if (void 0 !== this.C2S && 0 < this.C2S.RowDataList.length)
        {
            var i = this.g2S?.GetFirstNavigationItem();
            if (void 0 !== i) return i
        }
        if (void 0 !== this.p2S && 0 < this.p2S.RowDataList.length) return this.f2S?.GetFirstNavigationItem()
    }
    E2S()
    {
        this.g2S?.RefreshGridSelection();
        this.f2S?.RefreshGridSelection()
    }
    async S2S(i)
    {
        var [t, e] = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ComputeComposeTarget(i; this.Wim?.BagpackData);
        a = i.SourceItems.map(i => i.Uid);
        r = i.SourceItems.map(i => i.Source);
        o = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ResolveMainUid(i; this.Wim?.BagpackData);
        await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopCompose(o, a, r, i.ComposeId, i.ResultItemId, t, e) && this.CloseMe()
    }
    sRM(i)
    {
        void 0 !== i && i.IsValid() && Info_1.Info.IsInGamepad() && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForViewSameGroup(i)
    }
}(exports.DangoBrawlCombineView = DangoBrawlCombineView).A2S = (i, t) =>
{
    var e = i.SortTier - t.SortTier;
    return 0 != e || 0 != (e = t.ResultQuality - i.ResultQuality) ? e : i.ResultItemId - t.ResultItemId
};
//# sourceMappingURL=DangoBrawlCombineView.js.map
