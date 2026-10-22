"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookItemTabView = exports.ETabViewComponent = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiTabViewBase_1 = require("../../../../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
UiNavigationNewController_1 = require("../../../../../UiNavigation/New/UiNavigationNewController");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
MultiTemplateScrollView_1 = require("../../../../../Util/ScrollView/MultiTemplateScrollView");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlHandBookItemSortData_1 = require("../../Datas/DangoBrawlHandBookItemSortData");
DangoBrawlHandBookFilterItem_1 = require("./DangoBrawlHandBookFilterItem");
DangoBrawlHandBookItem_1 = require("./DangoBrawlHandBookItem");
DangoBrawlHandBookItemTabItem_1 = require("./DangoBrawlHandBookItemTabItem");
DangoBrawlHandBookItemTips_1 = require("./DangoBrawlHandBookItemTips");
DangoBrawlHandBookTitleItem_1 = require("./DangoBrawlHandBookTitleItem");
var ETabViewComponent;
! function (t)
{
    t[t.ItemTabContent = 0] = "ItemTabContent";
    t[t.ItemTabTogItem = 1] = "ItemTabTogItem";
    t[t.ItemMultiScrollView = 2] = "ItemMultiScrollView";
    t[t.ScrollTitleItem = 3] = "ScrollTitleItem";
    t[t.ScrollNormalItem = 4] = "ScrollNormalItem";
    t[t.TxtTotalGet = 5] = "TxtTotalGet";
    t[t.FilterItem = 6] = "FilterItem";
    t[t.ItemDetailTips = 7] = "ItemDetailTips"
}(ETabViewComponent = exports.ETabViewComponent || (exports.ETabViewComponent = {}));
class DangoBrawlHandBookItemTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.RzS = [DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Bag, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Weapon, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Decorate, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Gem, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Others];
        this.nnr = void 0;
        this.X8u = void 0;
        this.wzS = void 0;
        this.LzS = [];
        this.Mcg = void 0;
        this.Scg = [];
        this.MzS = [];
        this.Djc = void 0;
        this.hLt = -1;
        this.xuo = 0;
        this.PzS = !1;
        this.P2M = -1;
        this.b2M = !1;
        this.TAm = new Map;
        this.AQ = new Map;
        this.bzS = (t, e) => t.ItemType !== e.ItemType ? t.ItemType - e.ItemType : t.ItemSubType !== e.ItemSubType ? t.ItemSubType - e.ItemSubType : t.IsUnlocked !== e.IsUnlocked ? t.IsUnlocked ? -1 : 1 : t.Quality !== e.Quality ? e.Quality - t.Quality : t.ItemId - e.ItemId;
        this.DzS = () =>
        {
            var t = new DangoBrawlHandBookItemTabItem_1.DangoBrawlHandBookItemTabItem;
            return t.OnClickToggleBack = this.AzS, t
        };
        this.AzS = (t, e) =>
        {
            this.UzS("Switch1");
            this.wzS.SelectGridProxy(t);
            this.BzS(e.ItemType, !0)
        };
        this.uDt = () =>
        {
            var t = Object.assign(new DangoBrawlInterface_1.DangoBrawlHandBookFilterOpenData,
            {
                SelectedOccupationIds: [...this.MzS],
                OnConfirm: this.xzS
            });
            UiManager_1.UiManager.OpenView("DangoBrawlHandBookFilterView", t)
        };
        this.xzS = t =>
        {
            this.MzS.splice(0);
            this.MzS.push(...t);
            this.nnr?.RefreshFilterInfo(this.MzS);
            this.BzS(this.Djc, !1)
        };
        this.kzS = () =>
        {
            this.MzS.splice(0);
            this.nnr?.RefreshFilterInfo(this.MzS);
            this.BzS(this.Djc, !1)
        };
        this.Bco = (t, e) =>
        {
            this.GzS(e)
        };
        this.OzS = t =>
        {
            this.CNe.RemoveNewItemUnlockAnim(t)
        };
        this.aui = t => this.xuo === t;
        this.D2M = () =>
        {
            var t;
            this.IsDestroyOrDestroying || void 0 === this.Mcg ? this.A2M() : (t = this.P2M) < 0 || !this.Mcg.IsGridDisplaying(t) || (t = this.Mcg.GetProxyByGridIndex(t)) instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItem && void 0 !== (t = t.GetNavigationItem()) && (this.A2M(), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t, !0, !0, !0))
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    get oQv()
    {
        return this.CNe.GetOutGameData()
    }
    OnShowUiTabViewFromToggle()
    {
        this.PzS = !0;
        this.UzS("Start");
        this.wzS?.GetUiAnimController()?.Play();
        var t = 0 <= this.hLt ? this.hLt : this.mZy();
        0 <= t && this.U2M(t)
    }
    OnHideUiTabViewBase(t)
    {
        this.A2M();
        this.P2M = -1, t && this.UzS("Close")
    }
    OnBeforeDestroy()
    {
        this.A2M();
        this.P2M = -1
    }
    UzS(t)
    {
        this.PzS && this.UiViewSequence?.PlaySequence(t)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[ETabViewComponent.ItemTabContent, UE.UIHorizontalLayout], [ETabViewComponent.ItemTabTogItem, UE.UIItem], [ETabViewComponent.ItemMultiScrollView, UE.UIMultiTemplateScrollViewComponent], [ETabViewComponent.ScrollTitleItem, UE.UIItem], [ETabViewComponent.ScrollNormalItem, UE.UIItem], [ETabViewComponent.TxtTotalGet, UE.UIText], [ETabViewComponent.FilterItem, UE.UIItem], [ETabViewComponent.ItemDetailTips, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.qzS();
        this.nnr = new DangoBrawlHandBookFilterItem_1.DangoBrawlHandBookFilterItem;
        this.X8u = new DangoBrawlHandBookItemTips_1.DangoBrawlHandBookItemTips;
        this.wzS = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(ETabViewComponent.ItemTabContent); this.DzS; this.GetItem(ETabViewComponent.ItemTabTogItem).GetOwner());
        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(ETabViewComponent.ItemMultiScrollView));
        this.LzS = this.FzS(), await Promise.all([this.nnr.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.FilterItem).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.ItemDetailTips).GetOwner());
this.wzS.RefreshByDataAsync(this.LzS)]);
        this.nnr.OnClickFilter = this.uDt;
        this.nnr.OnClickDelete = this.kzS;
        this.wzS.SelectGridProxy(0, !0)
    }
    FzS()
    {
        var e = [];
        for (let t = 0; t < this.RzS.length; t++)
        {
            var i = this.RzS[t];
            e.push(Object.assign(new DangoBrawlHandBookItemTabItem_1.DangoBrawlHandBookItemTabData,
            {
                ItemType: i,
                IsShowLine: t !== this.RzS.length - 1,
                HasNew: this.NzS(i)
            }))
        }
        return e
    }
    NzS(t)
    {
        return t === DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All ? this.CNe.HasNewItemRedDot() : this.CNe.HasNewItemRedDot(t)
    }
    VzS()
    {
        for (const t of this.LzS) t.HasNew = this.NzS(t.ItemType);
        for (let t = 0; t < this.LzS.length; t++) this.wzS?.GetLayoutItemByIndex(t)?.Refresh(this.LzS[t])
    }
    BzS(t, e)
    {
        this.Djc = t, e && (e = t === DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All ? void 0 : t; this.CNe.CollectNewItemRedDotOnTabOpen(e); this.VzS());
        this.Ecg(this.Djc);
        this.HzS()
    }
    qzS()
    {
        this.TAm.clear();
        this.AQ.clear();
        var t;
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigList();
        i = [];
        a = new Map;
        for (const s of e) s.IsShowInHandBook && (t = Object.assign(new DangoBrawlHandBookItemSortData_1.DangoBrawlHandBookItemSortData,
        {
            ItemId: s.Id,
            ItemType: s.Type,
            ItemSubType: s.SubType,
            ItemName: s.Name,
            ItemIcon: s.IconHandBook,
            Quality: s.Quality,
            IsUnlocked: this.oQv.IsItemUnlocked(s.Id)
        }), i.push(t), a.set(s.Id, s.OccupationId));
        i.sort(this.bzS);
        for (const h of i)
        {
            var o = h.ItemType;
            n = h.ItemSubType;
            r = a.get(h.ItemId) ?? 0;
            r = this.jzS(h, r);
            let t = this.TAm.get(o);
            e = (void 0 === t && (t = new Map; this.TAm.set(o, t)), t.has(n) || t.set(n; this.$zS(n)); this.AQ.get(o));
            i = (void 0 === e && (e = new Map; this.AQ.set(o, e)), e.get(n));
            void 0 === i && (i = [], e.set(n, i)), i.push(r)
        }
    }
    $zS(t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemSubTypeConfigById(t);
        return Object.assign(new DangoBrawlHandBookTitleItem_1.DangoBrawlHandBookTitleTemplateData,
        {
            Data: Object.assign(new DangoBrawlInterface_1.DangBrawlHandBookTitleData,
            {
                Title: t?.Name ?? "",
                Icon: t?.Icon ?? ""
            })
        })
    }
    jzS(t, e)
    {
        return Object.assign(new DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData,
        {
            Data: Object.assign(new DangoBrawlInterface_1.DangoBrawlHandBookItemData,
            {
                ItemId: t.ItemId,
                OccupationId: e,
                ItemName: t.ItemName,
                ItemIcon: t.ItemIcon,
                ItemQuality: t.Quality,
                IsUnlocked: t.IsUnlocked
            })
        })
    }
    WzS(t)
    {
        var e = this.TAm.get(t);
        i = this.AQ.get(t);
        if (void 0 === e || void 0 === i) return [];
        var a = [];
        for (const n of e.keys())
        {
            var o = i.get(n);
            if (void 0 !== o)
            {
                let t;
                if (0 < this.MzS.length)
                {
                    t = [];
                    for (const r of o) this.MzS.includes(r.Data.OccupationId) && t.push(r);
                    if (0 === t.length) continue
                }
                else t = o;
                o = e.get(n);
                void 0 !== o && a.push(o);
                for (const s of t) a.push(s)
            }
        }
        return a
    }
    KzS(t)
    {
        if (t !== DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All) return this.WzS(t);
        var e = [];
        for (const i of this.TAm.keys()) e.push(...this.WzS(i));
        return e
    }
    Ecg(t)
    {
        this.Djc = t;
        this.Scg.splice(0);
        this.Scg.push(...this.KzS(t));
        let e = 0;
        i = 0;
        for (const n of this.Scg)
        {
            var a;
            o = n instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData ? n : void 0;
            o instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData && (a = o.Data; o.OnClickCb = this.Bco; o.IsSelected = this.aui; o.OnUnlockAnimPlayed = this.OzS; a.IsNew = a.IsUnlocked && this.CNe.HasNewItemUnlockAnim(a.ItemId), a.IsUnlocked && e++, i++)
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(ETabViewComponent.TxtTotalGet), DangoBrawlDefine_1.EDangoBrawlTextKey.HandBookTotalGet, e.toString(), i.toString())
    }
    QzS(e)
    {
        if (!(e < 0))
            for (let t = e; 0 <= t; t--)
                if (this.Scg[t] instanceof DangoBrawlHandBookTitleItem_1.DangoBrawlHandBookTitleTemplateData) return t;
        return -1
    }
    mZy()
    {
        for (let t = 0; t < this.Scg.length; t++)
        {
            var e = this.Scg[t];
            if (e instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData && !0 === e.Data.IsNew) return t
        }
        for (let t = 0; t < this.Scg.length; t++)
            if (this.Scg[t] instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData) return t;
        return -1
    }
    GzS(t)
    {
        var e, i;
        t < 0 || t >= this.Scg.length || (e = this.Scg[t]) instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData && (this.UzS("Switch2"); i = this.hLt; this.xuo = e.Data.ItemId; this.hLt = t, 0 <= i && i !== t && this.Mcg.RefreshProxyDirectly(i); this.Mcg.RefreshProxyDirectly(t); this.X8u?.RefreshAsync(e.Data))
    }
    HzS()
    {
        var t = this.mZy();
        e = Object.assign(new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg),
        {
            ScrollToGridIndex: this.QzS(t),
            PlayGridAnim: !0
        });
        this.hLt = -1;
        this.xuo = 0;
        this.Mcg.RefreshByData(e), 0 <= t && (this.GzS(t); this.U2M(t))
    }
    U2M(t)
    {
        var e = this.Mcg?.ScrollView;
        void 0 !== e && (this.A2M(); this.P2M = t; this.b2M = !0, e.OnLateUpdate.Bind(this.D2M))
    }
    A2M()
    {
        this.b2M && (this.Mcg?.ScrollView.OnLateUpdate.Unbind(); this.b2M = !1)
    }
}
exports.DangoBrawlHandBookItemTabView = DangoBrawlHandBookItemTabView;
//# sourceMappingURL=DangoBrawlHandBookItemTabView.js.map
