"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlBench = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlBenchItemData_1 = require("../../Datas/DangoBrawlBenchItemData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlPnlBagItemView_1 = require("./DangoBrawlPnlBagItemView");
DangoBrawlPnlBagView_1 = require("./DangoBrawlPnlBagView");
class DangoBrawlPnlBench extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ActData = void 0;
        this.mTv = new Map;
        this.gTv = new Map;
        this.dB = 0;
        this.J0y = 0;
        this.X8u = void 0;
        this.lGS = void 0;
        this._GS = void 0;
        this.GxS = (e, t, i, a, n, s) =>
        {
            for (let e = 0; e < n.length; e++)(e < s.length ? s[e] : DangoBrawlDefine_1.EDragSourceKind.Bag) === DangoBrawlDefine_1.EDragSourceKind.Bench && this.RemoveItemPanel(n[e]);
            a && void 0 !== (a = this.ActData.BenchData?.GetItem(t)) && this.IVv(a)
        };
        this.TVv = e =>
        {
            this.RemoveItemPanel(e)
        };
        this.fOS = (e, t) =>
        {
            e !== DangoBrawlDefine_1.EDangoBrawlModifyType.Modify && this.GGS()
        };
        this.wVv = (e, t) =>
        {
            switch (e)
            {
                case DangoBrawlDefine_1.EBagOpKind.BenchToBench:
                    this.A9v(t);
                    this.COS(t)?.PlayEnterSequence(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBenchItemReturn);
                    break;
                case DangoBrawlDefine_1.EBagOpKind.BagToBag:
                case DangoBrawlDefine_1.EBagOpKind.BagToBench:
                case DangoBrawlDefine_1.EBagOpKind.BenchToBag:
            }
        };
        this.UUS = () =>
        {
            var e, t, i, a;
            n = new Map(this.ActData.BenchData?.GetItemList().map(e => [e.MyUid, e]) ?? []);
            s = new Set([...this.mTv.keys(), ...this.gTv.keys()]);
            for (const r of s) n.has(r) || this.RemoveItemPanel(r);
            for ([e, t] of n) s.has(e) && void 0 !== (i = this.COS(e)) && (a = DangoBrawlPnlBench.pOS(i, t), i.BindData(this.ActData, t; this.dB), a) && (i.RefreshView(); t.MyDropLguiPos = void 0; this.vOS(e));
            this.yOS(n, s)
        };
        this.tm = () =>
        {
            var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext().GetSelection();
            t = e?.Source === DangoBrawlDefine_1.EDragSourceKind.Bench ? e.Id : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
            for (const i of this.mTv.values()) i.SetSelectedVisualState(i.MyUid === t);
            for (const a of this.gTv.values()) a.SetSelectedVisualState(a.MyUid === t)
        }
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get PPS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        void 0 !== e && (this.ActData = e, await this.PVv(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.GxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.UUS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.fOS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.fOS))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.GxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.UUS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.fOS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.fOS)
    }
    get HitItem()
    {
        return this.GetItem(0)
    }
    SetBagTemplate(e)
    {
        this.lGS = e
    }
    SetBagItemTemplate(e)
    {
        this._GS = e
    }
    SetGridSize(e)
    {
        this.dB = e
    }
    SetItemTips(e)
    {
        this.X8u = e
    }
    SetOffsetY(e)
    {
        this.J0y = e
    }
    SetDragOtherVisualState(e; t = void 0)
    {
        for (const i of this.mTv.values()) !0 !== t?.has(i.MyUid) && i.SetDragOtherVisualState(e);
        for (const a of this.gTv.values()) !0 !== t?.has(a.MyUid) && a.SetDragOtherVisualState(e)
    }
    RemoveItemPanel(e)
    {
        var t = this.mTv.get(e);
        void 0 !== t ? (this.PPS?.Unregister(e), t.Destroy(); this.mTv.delete(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext().ClearSelectionIfMatch(DangoBrawlDefine_1.EDragSourceKind.Bench, e)) : void 0 !== (t = this.gTv.get(e)) && (this.PPS?.Unregister(e), t.Destroy(); this.gTv.delete(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext().ClearSelectionIfMatch(DangoBrawlDefine_1.EDragSourceKind.Bench, e))
    }
    A9v(e)
    {
        var t, i;
        a = this.GetItem(0);
        n = this.ActData.BenchData?.GetItem(e);
        void 0 !== a && void 0 !== n && void 0 !== (i = (t = this.mTv.get(e) ?? this.gTv.get(e))?.GetRootItem()) && i.IsValid() && (i.GetParentAsUIItem() !== a && DangoBrawlUtil_1.DangoBrawlUtil.ReparentMoveKeepWorld(i, a), t?.SetDraggableRotation(n.MyRotation), void 0 === n.MyDropLguiPos ? this.vOS(e) : this.B9v(i, n))
    }
    B9v(e, t)
    {
        var i, a, n, s, r;
        h = this.GetItem(0);
        void 0 !== h && h.IsValid() && void 0 !== (n = t.MyDropLguiPos) && (i = h.GetLGUISpaceAbsolutePosition(); h = DangoBrawlUtil_1.DangoBrawlUtil.GetUiBounds(h); r = e.GetWidth(); s = e.GetHeight(); a = n.X; n = n.Y; a = Math.min(a, h.Right - r); a = Math.max(a, h.Left); n = Math.min(n, h.Top); n = Math.max(n, h.Bottom + s); r = a + (h = e.GetPivot()).X * r; h = n - (1 - h.Y) * s; s = r - i.X; r = h - i.Y; e.SetUIRelativeLocation(new UE.Vector(s, r, 0)); t.MyDropLguiPos = new UE.Vector2D(a, n))
    }
    async yOS(e, t)
    {
        var i, a;
        n = [];
        for ([i, a] of e) t.has(i) || n.push(this.IVv(a));
        0 < n.length && await Promise.all(n)
    }
    COS(e)
    {
        var t = this.mTv.get(e);
        return void 0 !== t || void 0 !== (t = this.gTv.get(e)) ? t : void 0
    }
    static pOS(e, t)
    {
        return !(e.MyItemData instanceof DangoBrawlBenchItemData_1.DangoBrawlBenchItemData) || e.MyItemData.MyConfigId !== t.MyConfigId
    }
    RefreshItemTips(e, t)
    {
        var i;
        e !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && void 0 !== this.X8u && void 0 !== (i = this.mTv.get(e) ?? this.gTv.get(e)) && (e = Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: i.MyConfigId,
            ItemUid: e,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Bench,
            GridItem: i.GetRootItem(),
            GridSize: this.dB,
            ChangeY: this.J0y,
            ShowCombine: !0,
            OperationMode: t
        }); this.X8u.RefreshAndShow(e))
    }
    async PVv()
    {
        var e = this.ActData.BenchData;
        if (void 0 !== e)
        {
            this.lGS?.SetUIActive(!1);
            this._GS?.SetUIActive(!1);
            var t = [];
            for (const i of e.GetItemList()) t.push(this.IVv(i, !1));
            await Promise.all(t)
        }
    }
    async IVv(e; t = !0)
    {
        switch (e.MyTemplateType)
        {
            default:
            case DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag:
                await this.ETv(e, t);
                break;
            case DangoBrawlDefine_1.EDangoBrawlTemplateType.Item:
                await this.ITv(e, t)
        }
    }
    async ETv(e, t)
    {
        var i = this.lGS;
        a = this.GetItem(0);
        void 0 !== i && void 0 !== a && ((i = LguiUtil_1.LguiUtil.CopyItem(i, a)).SetUIActive(!0), (a = new DangoBrawlPnlBagView_1.DangoBrawlPnlBagView).SetSourceKind(DangoBrawlDefine_1.EDragSourceKind.Bench), a.BindData(this.ActData, e; this.dB); this.mTv.set(e.MyUid, a), await a.CreateThenShowByActorAsync(i.GetOwner()); this.PPS?.Register(e.MyUid, a); this.PPS?.ConsumePendingProxy(e.MyUid)?.Destroy(), void 0 !== e.MyDropLguiPos ? this.B9v(i, e) : this.vOS(e.MyUid), t) && a.PlayEnterSequence(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBenchItemReturn)
    }
    async ITv(e, t)
    {
        var i = this._GS;
        a = this.GetItem(0);
        void 0 !== i && void 0 !== a && ((i = LguiUtil_1.LguiUtil.CopyItem(i, a)).SetUIActive(!0), (a = new DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView).SetSourceKind(DangoBrawlDefine_1.EDragSourceKind.Bench), a.BindData(this.ActData, e; this.dB); this.gTv.set(e.MyUid, a), await a.CreateThenShowByActorAsync(i.GetOwner()); this.PPS?.Register(e.MyUid, a); this.PPS?.ConsumePendingProxy(e.MyUid)?.Destroy(), void 0 !== e.MyDropLguiPos ? this.B9v(i, e) : this.vOS(e.MyUid), t) && a.PlayEnterSequence(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBenchItemReturn)
    }
    CalcGridIndex(e)
    {
        var t;
        i = this.GetItem(0);
        a = this.ActData?.BenchData?.GetAreaCount() ?? 1;
        return void 0 === i || !i.IsValid() || a <= 1 || (t = (i = DangoBrawlUtil_1.DangoBrawlUtil.GetUiBounds(i)).Right - i.Left) <= 0 ? 0 : (e = (e.X - i.Left) / t, Math.max(0, Math.min(a - 1, Math.floor(e * a))))
    }
    SOS(e, t)
    {
        if (t <= 1) return 0;
        var i = new Array(t).fill(0);
        a = this.ActData.BenchData?.GetItemList();
        if (void 0 !== a)
            for (const o of a)
                if (o.MyUid !== e && void 0 !== o.MyDropLguiPos)
                {
                    var n = o.MyDropLguiPos;
                    s = this.COS(o.MyUid)?.GetRootItem();
                    let e = n.X;
                    void 0 !== s && s.IsValid() && (e = n.X + .5 * s.GetWidth());
                    s = this.CalcGridIndex(new UE.Vector2D(e, n.Y));
                    0 <= s && s < t && i[s]++
                } let r = Number.MAX_SAFE_INTEGER;
        var h = [];
        for (let e = 0; e < t; e++) i[e] < r ? (r = i[e]; h.length = 0, h.push(e)) : i[e] === r && h.push(e);
        return h[Math.floor(Math.random() * h.length)]
    }
    vOS(t)
    {
        var i = this.ActData.BenchData?.GetItem(t);
        a = this.GetItem(0);
        if (void 0 !== i && void 0 !== a && a.IsValid())
        {
            var n = (this.mTv.get(t) ?? this.gTv.get(t))?.GetRootItem();
            if (void 0 !== n && n.IsValid())
            {
                var s = this.ActData.BenchData?.GetAreaCount() ?? 1;
                a = DangoBrawlUtil_1.DangoBrawlUtil.GetUiBounds(a);
                r = (a.Right - a.Left) / s;
                h = n.GetWidth();
                o = n.GetHeight();
                t = this.SOS(t, s);
                s = a.Left + t * r;
                let e;
                e = r < h ? s + .5 * r - .5 * h : (t = Math.max(0, r - h), s + Math.random() * t);
                r = Math.max(0, a.Top - a.Bottom - o);
                h = a.Bottom + o + Math.random() * r;
                i.MyDropLguiPos = new UE.Vector2D(e, h);
                this.B9v(n, i)
            }
        }
    }
    GGS()
    {
        for (const e of this.gTv.values()) e.RebuildCombineGuideLinesIfShowing()
    }
    CollectPanelUids(e)
    {
        e.push(...this.mTv.keys()), e.push(...this.gTv.keys())
    }
    DetachPanel(e)
    {
        let t = void 0;
        var i = this.mTv.get(e);
        if (void 0 !== i ? (t = i; this.mTv.delete(e)) : void 0 !== (i = this.gTv.get(e)) && (t = i; this.gTv.delete(e)), void 0 !== t) return this.PPS?.Unregister(e);
        this.wTv?.GetContext().ClearSelectionIfMatch(DangoBrawlDefine_1.EDragSourceKind.Bench, e), t
    }
    AcceptPanel(e, t; i = !0)
    {
        var a;
        t instanceof DangoBrawlBenchItemData_1.DangoBrawlBenchItemData && void 0 !== (a = this.GetItem(0)) && (t = t, e.Migrate(a, DangoBrawlDefine_1.EDragSourceKind.Bench, t; this.dB), (a = e) instanceof DangoBrawlPnlBagView_1.DangoBrawlPnlBagView ? this.mTv.set(t.MyUid, a) : a instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView && this.gTv.set(t.MyUid, a), void 0 !== (a = e.GetRootItem()) && a.IsValid() && (void 0 !== t.MyDropLguiPos ? this.B9v(a, t) : this.vOS(t.MyUid)), ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()?.Register(t.MyUid, e), (a = e instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView ? e : void 0) && ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()?.RegisterLineOwner(t.MyUid, a), i) && e.PlayEnterSequence(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBenchItemReturn)
    }
    TryRefreshPanel(e)
    {
        var t = this.mTv.get(e) ?? this.gTv.get(e);
        return void 0 !== t && (this.A9v(e), t.RefreshView(), !0)
    }
    FallbackAddItemPanel(e; t = !0)
    {
        e = this.ActData.BenchData?.GetItem(e);
        void 0 !== e && this.IVv(e, t)
    }
}
exports.DangoBrawlPnlBench = DangoBrawlPnlBench;
//# sourceMappingURL=DangoBrawlPnlBench.js.map
