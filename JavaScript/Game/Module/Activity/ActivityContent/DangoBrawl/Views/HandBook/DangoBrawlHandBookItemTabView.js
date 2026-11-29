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
        this.PuM = [DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Bag, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Weapon, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Decorate, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Gem, DangoBrawlDefine_1.EDangoBrawlHandBookItemType.Others];
        this.nnr = void 0;
        this.X8u = void 0;
        this.buM = void 0;
        this.DuM = [];
        this.Mcg = void 0;
        this.Scg = [];
        this.TuM = [];
        this.Djc = void 0;
        this.hLt = -1;
        this.xuo = 0;
        this.AuM = !1;
        this.qWM = -1;
        this.FWM = !1;
        this.TAm = new Map;
        this.AQ = new Map;
        this.UuM = (t, e) => t.ItemType !== e.ItemType ? t.ItemType - e.ItemType : t.ItemSubType !== e.ItemSubType ? t.ItemSubType - e.ItemSubType : t.IsUnlocked !== e.IsUnlocked ? t.IsUnlocked ? -1 : 1 : t.Quality !== e.Quality ? e.Quality - t.Quality : t.ItemId - e.ItemId;
        this.BuM = () =>
        {
            var t = new DangoBrawlHandBookItemTabItem_1.DangoBrawlHandBookItemTabItem;
            return t.OnClickToggleBack = this.xuM, t
        };
        this.xuM = (t, e) =>
        {
            this.kuM("Switch1");
            this.buM.SelectGridProxy(t);
            this.GuM(e.ItemType, !0)
        };
        this.uDt = () =>
        {
            var t = Object.assign(new DangoBrawlInterface_1.DangoBrawlHandBookFilterOpenData,
            {
                SelectedOccupationIds: [...this.TuM],
                OnConfirm: this.OuM
            });
            UiManager_1.UiManager.OpenView("DangoBrawlHandBookFilterView", t)
        };
        this.OuM = t =>
        {
            this.TuM.splice(0);
            this.TuM.push(...t);
            this.nnr?.RefreshFilterInfo(this.TuM);
            this.GuM(this.Djc, !1)
        };
        this.quM = () =>
        {
            this.TuM.splice(0);
            this.nnr?.RefreshFilterInfo(this.TuM);
            this.GuM(this.Djc, !1)
        };
        this.Bco = (t, e) =>
        {
            this.FuM(e)
        };
        this.NuM = t =>
        {
            this.CNe.RemoveNewItemUnlockAnim(t)
        };
        this.aui = t => this.xuo === t;
        this.NWM = () =>
        {
            var t;
            this.IsDestroyOrDestroying || void 0 === this.Mcg ? this.VWM() : (t = this.qWM) < 0 || !this.Mcg.IsGridDisplaying(t) || (t = this.Mcg.GetProxyByGridIndex(t)) instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItem && void 0 !== (t = t.GetNavigationItem()) && (this.VWM(), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t, !0, !0, !0))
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
        this.AuM = !0;
        this.kuM("Start");
        this.buM?.GetUiAnimController()?.Play();
        var t = 0 <= this.hLt ? this.hLt : this.mZy();
        0 <= t && this.HWM(t)
    }
    OnHideUiTabViewBase(t)
    {
        this.VWM();
        this.qWM = -1, t && this.kuM("Close")
    }
    OnBeforeDestroy()
    {
        this.VWM();
        this.qWM = -1
    }
    kuM(t)
    {
        this.AuM && this.UiViewSequence?.PlaySequence(t)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[ETabViewComponent.ItemTabContent, UE.UIHorizontalLayout], [ETabViewComponent.ItemTabTogItem, UE.UIItem], [ETabViewComponent.ItemMultiScrollView, UE.UIMultiTemplateScrollViewComponent], [ETabViewComponent.ScrollTitleItem, UE.UIItem], [ETabViewComponent.ScrollNormalItem, UE.UIItem], [ETabViewComponent.TxtTotalGet, UE.UIText], [ETabViewComponent.FilterItem, UE.UIItem], [ETabViewComponent.ItemDetailTips, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.VuM();
        this.nnr = new DangoBrawlHandBookFilterItem_1.DangoBrawlHandBookFilterItem;
        this.X8u = new DangoBrawlHandBookItemTips_1.DangoBrawlHandBookItemTips;
        this.buM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(ETabViewComponent.ItemTabContent); this.BuM; this.GetItem(ETabViewComponent.ItemTabTogItem).GetOwner());
        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(ETabViewComponent.ItemMultiScrollView));
        this.DuM = this.HuM(), await Promise.all([this.nnr.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.FilterItem).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.ItemDetailTips).GetOwner());
this.buM.RefreshByDataAsync(this.DuM)]);
        this.nnr.OnClickFilter = this.uDt;
        this.nnr.OnClickDelete = this.quM;
        this.buM.SelectGridProxy(0, !0)
    }
    HuM()
    {
        var e = [];
        for (let t = 0; t < this.PuM.length; t++)
        {
            var i = this.PuM[t];
            e.push(Object.assign(new DangoBrawlHandBookItemTabItem_1.DangoBrawlHandBookItemTabData,
            {
                ItemType: i,
                IsShowLine: t !== this.PuM.length - 1,
                HasNew: this.juM(i)
            }))
        }
        return e
    }
    juM(t)
    {
        return t === DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All ? this.CNe.HasNewItemRedDot() : this.CNe.HasNewItemRedDot(t)
    }
    $uM()
    {
        for (const t of this.DuM) t.HasNew = this.juM(t.ItemType);
        for (let t = 0; t < this.DuM.length; t++) this.buM?.GetLayoutItemByIndex(t)?.Refresh(this.DuM[t])
    }
    GuM(t, e)
    {
        this.Djc = t, e && (e = t === DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All ? void 0 : t; this.CNe.CollectNewItemRedDotOnTabOpen(e); this.$uM());
        this.Ecg(this.Djc);
        this.WuM()
    }
    VuM()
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
        i.sort(this.UuM);
        for (const h of i)
        {
            var o = h.ItemType;
            n = h.ItemSubType;
            r = a.get(h.ItemId) ?? 0;
            r = this.KuM(h, r);
            let t = this.TAm.get(o);
            e = (void 0 === t && (t = new Map; this.TAm.set(o, t)), t.has(n) || t.set(n; this.QuM(n)); this.AQ.get(o));
            i = (void 0 === e && (e = new Map; this.AQ.set(o, e)), e.get(n));
            void 0 === i && (i = [], e.set(n, i)), i.push(r)
        }
    }
    QuM(t)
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
    KuM(t, e)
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
    XuM(t)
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
                if (0 < this.TuM.length)
                {
                    t = [];
                    for (const r of o) this.TuM.includes(r.Data.OccupationId) && t.push(r);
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
    YuM(t)
    {
        if (t !== DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All) return this.XuM(t);
        var e = [];
        for (const i of this.TAm.keys()) e.push(...this.XuM(i));
        return e
    }
    Ecg(t)
    {
        this.Djc = t;
        this.Scg.splice(0);
        this.Scg.push(...this.YuM(t));
        let e = 0;
        i = 0;
        for (const n of this.Scg)
        {
            var a;
            o = n instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData ? n : void 0;
            o instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData && (a = o.Data; o.OnClickCb = this.Bco; o.IsSelected = this.aui; o.OnUnlockAnimPlayed = this.NuM; a.IsNew = a.IsUnlocked && this.CNe.HasNewItemUnlockAnim(a.ItemId), a.IsUnlocked && e++, i++)
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(ETabViewComponent.TxtTotalGet), DangoBrawlDefine_1.EDangoBrawlTextKey.HandBookTotalGet, e.toString(), i.toString())
    }
    zuM(e)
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
    FuM(t)
    {
        var e, i;
        t < 0 || t >= this.Scg.length || (e = this.Scg[t]) instanceof DangoBrawlHandBookItem_1.DangoBrawlHandBookItemTemplateData && (this.kuM("Switch2"); i = this.hLt; this.xuo = e.Data.ItemId; this.hLt = t, 0 <= i && i !== t && this.Mcg.RefreshProxyDirectly(i); this.Mcg.RefreshProxyDirectly(t); this.X8u?.RefreshAsync(e.Data))
    }
    WuM()
    {
        var t = this.mZy();
        e = Object.assign(new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg),
        {
            ScrollToGridIndex: this.zuM(t),
            PlayGridAnim: !0
        });
        this.hLt = -1;
        this.xuo = 0;
        this.Mcg.RefreshByData(e), 0 <= t && (this.FuM(t); this.HWM(t))
    }
    HWM(t)
    {
        var e = this.Mcg?.ScrollView;
        void 0 !== e && (this.VWM(); this.qWM = t; this.FWM = !0, e.OnLateUpdate.Bind(this.NWM))
    }
    VWM()
    {
        this.FWM && (this.Mcg?.ScrollView.OnLateUpdate.Unbind(); this.FWM = !1)
    }
}
exports.DangoBrawlHandBookItemTabView = DangoBrawlHandBookItemTabView;
//# sourceMappingURL=DangoBrawlHandBookItemTabView.js.map
