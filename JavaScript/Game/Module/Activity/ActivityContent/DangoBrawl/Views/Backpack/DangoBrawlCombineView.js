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
        this.khM = 0;
        this.GhM = 0;
        this.OhM = !1;
        this.qhM = !1;
        this.FhM = !0;
        this.NhM = !0;
        this.VhM = !1;
        this.HhM = 0;
        this.xuo = 0;
        this.X8u = void 0;
        this.jhM = void 0;
        this.$hM = void 0;
        this.WhM = void 0;
        this.KhM = void 0;
        this.QhM = void 0;
        this.DWM = 1;
        this.AWM = 3;
        this.UWM = 304;
        this.BWM = 720;
        this._XM = 10;
        this.XhM = () =>
        {
            this.CloseMe()
        };
        this.khy = i => 0 < i && i === this.xuo;
        this.YhM = i =>
        {
            this.OhM && i.CanCombine && this.zhM(i)
        };
        this.JhM = (i, t) =>
        {
            i <= 0 || (this.UiViewSequence?.PlayOrReplaySequenceByName("Switch01"); this.xuo = i; this.ZhM(); this.r8l(i); this.elM(i); this.cuE(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [4, UE.UIItem], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.XhM]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam;
        i = (void 0 !== i && (this.Wim = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData; this.khM = i.FocusConfigId; this.OhM = i.AllowCombine; this.GhM = i.FocusUid; this.qhM = i.UseActData; this.FhM = i.ShowIntoSelf; this.NhM = i.ShowSelfIntoOther; this.VhM = i.UseIntoSelfTitleQuick; this.HhM = this.khM; this.xuo = this.khM); this.tlM(), [this.ilM();
this.DDl()]);
        0 < this.khM && i.push(this.rlM(this.khM)), await Promise.all(i)
    }
    async rlM(i)
    {
        var t = this.GetItem(1);
        if (void 0 !== t)
        {
            const a = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(i);
            var e = new(a.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem : DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag);
            t = (e.BindExData(a, DangoBrawlDefine_1.DangoBrawlConst.GridSize, Vector2D_1.Vector2D.Create()); e.SetCanSelect(!1); e.SetAutoSetPosition(!1), await e.CreateThenShowByActorAsync(t.GetOwner()), e.RefreshView(); this.olM(e, i), e instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? e : void 0);
            t instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem && (t.ShowStarsDisplay(!0, !1); t.ShowBlurGridsDisplay(!0));
            this.jhM = e
        }
    }
    async elM(i)
    {
        var t;
        i <= 0 || (t = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(i), void 0 === this.jhM || this.jhM.MyItemData?.MyTemplateType !== t.MyTemplateType ? (this.jhM?.Destroy(); this.jhM = void 0, await this.rlM(i)) : (this.jhM.BindExData(t, DangoBrawlDefine_1.DangoBrawlConst.GridSize, Vector2D_1.Vector2D.Create()); this.jhM.RefreshView(); this.olM(this.jhM, i), (t = this.jhM instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? this.jhM : void 0) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem && (t.ShowStarsDisplay(!0, !1); t.ShowBlurGridsDisplay(!0))))
    }
    olM(i, t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(t)?.IconCombineScale ?? 1;
        i.GetRootItem()?.SetRelativeScale3D(new UE.Vector(t, t, t))
    }
    async DDl()
    {
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.OnCombineInfoClick = i =>
        {
            this.nlM(i.ItemId)
        }, await this.X8u.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
        this.khM <= 0 ? this.X8u.SetUiActive(!1) : this.r8l(this.khM)
    }
    r8l(i)
    {
        void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: i,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
            ShowCombine: i !== this.khM && DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(i),
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.None
        }))
    }
    nlM(i)
    {
        i <= 0 || i === this.khM || (this.UiViewSequence?.PlayOrReplaySequenceByName("Switch02"); this.khM = i; this.GhM = 0; this.xuo = i; this.FhM = !0; this.NhM = !0; this.tlM(); this.ptE(); this.r8l(i); this.elM(i))
    }
    tlM()
    {
        var i;
        t = [];
        e = [];
        for (const o of this.alM())(o.ResultItemId === this.khM ? t : e).push(o);
        t.sort(DangoBrawlCombineView.hlM), e.sort(DangoBrawlCombineView.hlM);
        let a = void 0;
        r = void 0;
        this.FhM && 0 < t.length && (i = this.VhM && this.khM === this.HhM; a = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewTitleData,
        {
            Title: i ? DangoBrawlDefine_1.EDangoBrawlTextKey.CombineIntoSelfTitleQuick : DangoBrawlDefine_1.EDangoBrawlTextKey.CombineIntoSelfTitle,
            RowDataList: this.llM(t),
            LoopLimitNum: this.DWM,
            LoopMaxHeight: this.UWM,
            LoopItemInterval: this._XM
        }));
        this.NhM && 0 < e.length && (r = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewTitleData,
        {
            Title: DangoBrawlDefine_1.EDangoBrawlTextKey.CombineSelfIntoOtherTitle,
            RowDataList: this.llM(e),
            LoopLimitNum: this.AWM,
            LoopMaxHeight: this.BWM,
            LoopItemInterval: this._XM
        }));
        this.KhM = a;
        this.QhM = r
    }
    llM(i)
    {
        return [...i.map(i => Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewListItemData,
        {
            RowData: i,
            AllowCombine: this.OhM
        }))]
    }
    alM()
    {
        return this.khM <= 0 ? [] : this.qhM && void 0 !== this.Wim ? this._lM(this.khM; this.GhM; this.Wim; this.OhM) : this.ulM(this.khM)
    }
    _lM(i, t, e, a)
    {
        var r = [];
        o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 !== o)
        {
            var s = this.clM(e);
            for (const h of o)
            {
                var n = h.NeedItems;
                0 === n.length || !n.includes(i) && h.ResultItemId !== i || ((n = this.dlM(h, n, t, s, a)).IsLock = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(e, n), r.push(n))
            }
        }
        return r
    }
    ulM(i)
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
    clM(i)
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
    dlM(i, t, e, a, r)
    {
        var o = new Set;
        s = [];
        let n = !0;
        h = !1;
        for (const _ of t)
        {
            var l = this.mlM(_, e, o, a);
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
    mlM(i, t, e, a)
    {
        if (0 < t)
            for (const r of a)
                if (r[1] === i && r[0] === t && !e.has(r[0])) return r;
        for (const o of a)
            if (o[1] === i && !e.has(o[0])) return o
    }
    async ilM()
    {
        this.$hM = this.c8e();
        this.WhM = this.c8e(), await Promise.all([this.$hM.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.WhM.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]), await this.ptE()
    }
    c8e()
    {
        var i = new DangoBrawlCombineViewTitleItem_1.DangoBrawlCombineViewTitleItem;
        return i.OnCombineClick = this.YhM;
        i.OnGridClick = this.JhM;
        i.IsGridSelected = this.khy, i
    }
    async ptE()
    {
        await Promise.all([this.vtE(this.$hM; this.KhM);
this.vtE(this.WhM; this.QhM)]);
        this.ytE()
    }
    async vtE(i, t)
    {
        var e;
        void 0 !== i && (e = void 0 !== t && 0 < t.RowDataList.length; i.SetUiActive(e), e) && await i.RefreshAsync(t)
    }
    ytE()
    {
        var i;
        !this.IsDestroyOrDestroying && Info_1.Info.IsInGamepad() && void 0 !== (i = this.StE()) && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !0, !0, !0)
    }
    StE()
    {
        if (void 0 !== this.KhM && 0 < this.KhM.RowDataList.length)
        {
            var i = this.$hM?.GetFirstNavigationItem();
            if (void 0 !== i) return i
        }
        if (void 0 !== this.QhM && 0 < this.QhM.RowDataList.length) return this.WhM?.GetFirstNavigationItem()
    }
    ZhM()
    {
        this.$hM?.RefreshGridSelection();
        this.WhM?.RefreshGridSelection()
    }
    async zhM(i)
    {
        var [t, e] = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ComputeComposeTarget(i; this.Wim?.BagpackData);
        a = i.SourceItems.map(i => i.Uid);
        r = i.SourceItems.map(i => i.Source);
        o = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ResolveMainUid(i; this.Wim?.BagpackData);
        await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopCompose(o, a, r, i.ComposeId, i.ResultItemId, t, e) && this.CloseMe()
    }
    cuE(i)
    {
        void 0 !== i && i.IsValid() && Info_1.Info.IsInGamepad() && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForViewSameGroup(i)
    }
}(exports.DangoBrawlCombineView = DangoBrawlCombineView).hlM = (i, t) =>
{
    var e = i.SortTier - t.SortTier;
    return 0 != e || 0 != (e = t.ResultQuality - i.ResultQuality) ? e : i.ResultItemId - t.ResultItemId
};
//# sourceMappingURL=DangoBrawlCombineView.js.map
