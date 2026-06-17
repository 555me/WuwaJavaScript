"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryMobileBagInfoPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryBackpackPanelBase_1 = require("./HonamiStoryBackpackPanelBase"),
    HonamiStoryGridItemBase_1 = require("./Item/HonamiStoryGridItemBase"),
    EQUIP_OFFSET = 300;
class HonamiStoryMobileBagInfoPanel extends HonamiStoryBackpackPanelBase_1.HonamiStoryBackpackPanelBase {
    constructor() {
        super(...arguments), this.RXl = void 0, this.ScrollView = void 0, this.ViewportItem = void 0, this
            .ViewportHeight = 0, this.EquipCount = 0, this.ContentItem = void 0, this.MoveUpItem = void 0, this
            .MoveDownItem = void 0, this.CurrentValueItem = void 0, this.Nfd = new Map, this.Vfd = new Set, this
            .jfd = void 0, this.Hfd = -1, this.$fd = -1, this.Wfd = -1, this.Qfd = -1, this.Kfd = -1, this
            .kdm = !1, this.qdm = 10, this.iCm = new Set, this.TQd = i => {
                i.Qmd === this.RXl.BackpackId && (UiLayer_1.UiLayer.SetShowMaskLayer(
                        "HonamiStoryPickUpMobileView", !0), this.zfd(i)
                    .then(() => {
                        1 === this.GetBackpackType() && this.CurrentValueItem.RefreshInGame(), UiLayer_1
                            .UiLayer.SetShowMaskLayer("HonamiStoryPickUpMobileView", !1);
                        for (const t of this.GetUpdateContextEffectGridItems(i)) t
                            .PlayPosChangeSweepAnimation()
                    }))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        this.qdm = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetScrollingSpeed(), this.GetSprite(3)
            .SetUIActive(!1), this.GetSprite(1)
            .SetUIActive(!1), this.GetSprite(1)
            .SetHierarchyIndex(99), this.GetSprite(2)
            .SetUIActive(!1), this.GetSprite(2)
            .SetHierarchyIndex(100)
    }
    OnBeforeShow() {
        this.dde(), this.CurrentValueItem.RefreshInGame()
    }
    dde() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate, this.TQd)
    }
    async Init() {
        this.RXl = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2);
        var t = this.RXl,
            i = t.GetHeightCount(!1) * t.GetCellHeight() + t.GetCellVerticalInterval() * (t.GetHeightCount(!1) -
                1),
            t = t.GetWidthCount() * t.GetCellWidth() + t.GetCellHorizontalInterval() * (t.GetWidthCount() - 1),
            s = (this.ContentItem.SetHeight(i + this.EquipCount * EQUIP_OFFSET), this.ContentItem.SetWidth(t),
                this.GetItem(0)),
            i = (s.SetHeight(i), s.SetWidth(t), [this.UpdateViewportItems()]);
        await Promise.all(i)
    }
    async UpdateViewportItems() {
        var i = this.ContentItem.GetAnchorOffsetY() - this.EquipCount * EQUIP_OFFSET,
            s = this.RXl.GetCellHeight() + this.RXl.GetCellVerticalInterval(),
            t = this.RXl.GetWidthCount(),
            e = this.RXl.GetHeightCount(),
            i = Math.floor(i / s),
            s = Math.ceil(this.ViewportHeight / s) + 2,
            i = Math.max(0, i),
            e = Math.min(e - 1, i + s - 1);
        if (this.Qfd = i * t, this.Kfd = (e + 1) * t - 1, this.$fd !== this.Qfd || this.Wfd !== this.Kfd) {
            var s = this.$fd,
                r = this.Wfd,
                h = this.Qfd,
                i = this.Kfd,
                e = this.RXl.GetCapacity() + this.RXl.GetOverflowCapacity(),
                a = (this.$fd = this.Qfd, this.Wfd = this.Kfd, []);
            if (s < h)
                for (let t = s; t < h; t++) a.push(this.Jfd(t));
            if (i < r)
                for (let t = i + 1; t <= r; t++) a.push(this.Jfd(t));
            await Promise.all(a);
            var o = [];
            if (h < s)
                for (const n of this.GetAvailableGrid(h, Math.min(s - 1, e - 1))) o.push(this.bQd(n));
            if (r < i)
                for (const f of this.GetAvailableGrid(r + 1, Math.min(i, e - 1))) o.push(this.bQd(f));
            await Promise.all(o)
        }
    }
    GetAvailableGrid(i, s) {
        var e = new Set,
            r = new Set;
        for (let t = i; t <= s; t++) {
            var h = this.RXl.GetItemDataByPosition(t);
            h ? r.has(h) || (r.add(h), e.add(t)) : e.add(t)
        }
        return e
    }
    async c0m(t) {
        var i = this.RXl,
            s = i.GetHeightCount() * i.GetCellHeight() + i.GetCellVerticalInterval() * (i.GetHeightCount() - 1),
            s = (this.ContentItem.SetHeight(s), this.ContentItem.GetAnchorOffsetY()),
            e = i.GetCellHeight() + i.GetCellVerticalInterval(),
            r = i.GetWidthCount(),
            h = i.GetHeightCount(),
            s = Math.floor(s / e),
            e = Math.ceil(this.ViewportHeight / e) + 2,
            s = Math.max(0, s),
            h = Math.min(h - 1, s + e - 1),
            e = (this.Qfd = s * r, this.Kfd = (h + 1) * r - 1, this.$fd),
            a = this.Wfd,
            o = this.Qfd,
            s = this.Kfd;
        if (this.$fd !== this.Qfd || this.Wfd !== this.Kfd) {
            this.$fd = this.Qfd, this.Wfd = this.Kfd;
            var h = i.GetCapacity() + i.GetOverflowCapacity(),
                n = [];
            if (e < o)
                for (let t = e; t < o; t++) n.push(this.Jfd(t));
            if (s < a)
                for (let t = s + 1; t <= a; t++) n.push(this.Jfd(t));
            await Promise.all(n);
            var f = [];
            if (o < e)
                for (const v of this.GetAvailableGrid(o, Math.min(e - 1, h - 1))) f.push(this.bQd(v));
            if (a < s)
                for (const _ of this.GetAvailableGrid(a + 1, Math.min(s, h - 1))) f.push(this.bQd(_));
            await Promise.all(f)
        }
    }
    uGu(t) {
        var i, s, e;
        t ? ((i = this.GetSprite(1))
                ?.SetUIActive(!0), s = this.RXl.GetCellWidth() + this.RXl.GetCellHorizontalInterval(), e = this
                .RXl.GetCellHeight() + this.RXl.GetCellVerticalInterval(), i.SetWidth(s * t.GetGridWidth()), i
                .SetHeight(e * t.GetGridHeight()), this.tgd(i, t.GetPosition())) : this.GetSprite(1)
            .SetUIActive(!1)
    }
    egd(t) {
        var i, s, e;
        t ? ((i = this.GetSprite(2))
                .SetUIActive(!0), s = this.RXl.GetCellWidth() + this.RXl.GetCellHorizontalInterval(), e = this
                .RXl.GetCellHeight() + this.RXl.GetCellVerticalInterval(), i.SetWidth(s * t.Width), i.SetHeight(
                    e * t.Height), i.SetChangeColor(t.IsValid, i.changeColor), this.tgd(i, t.StartPosition)) :
            this.GetSprite(2)
            .SetUIActive(!1)
    }
    async bQd(i) {
        if (!this.Nfd.has(i)) {
            var s = this.RXl.GetItemDataByPosition(i);
            if (!s) return this.iCm.has(i) ? void 0 : void await this.ngd(i);
            if (this.igd(s) && !this.iCm.has(i)) {
                var e = await this.RQd(!0, s),
                    r = e.GetRootItem(),
                    h = this.RXl.GetCellWidth() * s.GetGridWidth() + (s.GetGridWidth() - 1) * this.RXl
                    .GetCellHorizontalInterval(),
                    a = this.RXl.GetCellHeight() * s.GetGridHeight() + (s.GetGridHeight() - 1) * this.RXl
                    .GetCellVerticalInterval(),
                    h = (this.tgd(r, s.GetPosition()), r.SetWidth(h), r.SetHeight(a), e.Refresh(s, i), await e
                        .ShowAsync(), s.GetGridFillPositionList());
                let t = "HonamiStoryItem_";
                for (const o of h) t += o + "_";
                r.SetDisplayName(t), await this.ogd(s, e)
            }
        }
    }
    async ngd(t) {
        this.iCm.add(t);
        var i = await this.RQd(),
            s = i.GetRootItem();
        this.tgd(s, t), s.SetWidth(this.RXl.GetCellWidth()), s.SetHeight(this.RXl.GetCellHeight()), s
            .SetDisplayName("HonamiStoryItem_" + t), i.Refresh(void 0, t), this.Nfd.set(t, i), await i
            .ShowAsync(), this.iCm.delete(t)
    }
    tgd(t, i) {
        var s = Math.floor(i / this.RXl.GetWidthCount()),
            i = i % this.RXl.GetWidthCount(),
            i = i * this.RXl.GetCellWidth() + i * this.RXl.GetCellHorizontalInterval(),
            s = -s * this.RXl.GetCellHeight() - s * this.RXl.GetCellVerticalInterval();
        t.SetAnchorOffsetX(i), t.SetAnchorOffsetY(s)
    }
    async ogd(t, i) {
        for (const e of t.GetGridFillPositionList()) {
            var s = this.Nfd.get(e);
            s && (s.GetData() ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
                "BackpackItemMap 已存在该位置", ["position", e]) : await this.Jfd(e)), this.Nfd.set(e, i)
        }
    }
    async Jfd(t) {
        var i = this.Nfd.get(t);
        if (i) {
            var s = i.GetData();
            if (s) {
                if (!this.sgd(i)) {
                    for (const e of s.GetGridFillPositionList()) this.Nfd.delete(e);
                    this.Vfd.add(i), await i.HideAsync()
                }
            } else await this.agd(t)
        }
    }
    async hgd(t) {
        var i = this.Nfd.get(t);
        if (i) {
            var s = i.GetData();
            if (s) {
                var e = s.GetOldCross();
                for (const r of s.GetGridFillPositionByPosition(t, e)) this.Nfd.delete(r);
                this.Vfd.add(i), await i.HideAsync()
            } else await this.agd(t)
        }
    }
    async agd(t) {
        var i = this.Nfd.get(t);
        i && (i.GetData() ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "BackpackItemMap 回收空格子失败", ["position", t]) : (this.Vfd.add(i), this.Nfd.delete(t), await i
            .HideAsync()))
    }
    async zfd(t) {
        if (t.Qmd === this.RXl.BackpackId) {
            var i, s, e = [];
            for (const h of t.G$d) 0 !== h.h5n && (i = h.F$d.l9_, this.Nfd.get(i)) && e.push(this.hgd(i));
            for (const a of t.G$d)
                if (2 !== a.h5n) {
                    var r = this.RXl.GetItemDataByInstanceId(a.Xmd);
                    if (r)
                        for (const o of r.GetGridFillPositionList()) e.push(this.hgd(o));
                    else Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "BackpackData 不存在该实例", [
                        "instanceId", a.Xmd
                    ])
                } await Promise.all(e), e.length = 0;
            for (const n of t.G$d) 2 !== n.h5n && (s = n.B$d.l9_, this.RXl.GetItemDataByPosition(s)) && e.push(
                this.bQd(s));
            await Promise.all(e), await this.lgd()
        }
    }
    async lgd() {
        let t = 0;
        0 === this.GetBackpackType() && (i = this.RXl.GetOverflowCapacity(), s = this.RXl
            .RefreshOverflowCapacity(), t = s - i), 0 !== t && await this.c0m(t);
        var i, s, e = [];
        for (let t = this.Qfd; t <= this.Kfd; t++) this.Nfd.get(t) || this.iCm.has(t) || e.push(this.ngd(t));
        await Promise.all(e)
    }
    sgd(t) {
        t = t.GetData();
        return !!t && this.igd(t)
    }
    igd(t) {
        let i = !1;
        for (const s of t.GetGridFillPositionList())
            if (this._gd(s)) {
                i = !0;
                break
            } return i
    }
    _gd(t) {
        return !(t < this.Qfd || t > this.Kfd)
    }
    OnBeforeHide() {
        this.Cde()
    }
    Cde() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate, this.TQd)
    }
    async RQd(t = !1, i = void 0) {
        var s;
        return 0 < this.Vfd.size ? (s = this.Vfd.values()
            .next()
            .value, this.Vfd.delete(s)) : ((s = new HonamiStoryGridItemBase_1.HonamiStoryGridItemBase(t,
                this, i))
            .OnEnterGridCb = this.OnEnterItem, s.OnExitGridCb = this.OnExitItem, s.OnDownGridCb = this
            .OnDownItem, s.OnClickedGridCb = this.OnClickItem, await s.CreateByResourceIdAsync(
                "UiItem_HonamiStoryGrid", this.GetItem(0))), s
    }
    GetBackpackType() {
        return this.RXl.BackpackType
    }
    OnHover(t, i) {
        var s = this.GetDragItemPositionInContent(t);
        this.RefreshScrollMoveState(t), -1 !== s && this.Hfd !== s && i.OperateData && (this.jfd = this.ugd(i,
            s), this.Hfd = s, this.egd(this.jfd))
    }
    OnHoverEnd() {
        this.Hfd = -1, this.jfd = void 0, this.RefreshScrollMoveState(void 0), this.egd(void 0)
    }
    OnDragBegin(t, i) {
        return this.uGu(i.GetData()), this.RefreshScrollMoveState(void 0), super.OnDragBegin(t, i)
    }
    OnDrag(t, i) {
        return this.uGu(i.GetData()), super.OnDrag(t, i)
    }
    OnDragEnd(t, i) {
        this.uGu(void 0), this.RefreshScrollMoveState(void 0), super.OnDragEnd(t, i)
    }
    GetDragItemPositionInContent(t) {
        var i = this.GetItem(0),
            t = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(t.GetWorldPointInPlane()),
            s = i.GetUIWorldPosition(),
            e = s.X - i.GetWidth() / 2,
            r = e + i.GetWidth(),
            s = s.Z - i.GetHeight() / 2,
            i = s + i.GetHeight();
        return t.X < e || t.X > r || t.Z < s || t.Z > i ? -1 : (r = t.X - e, s = i - t.Z, e = this.RXl
            .GetCellWidth() + this.RXl.GetCellHorizontalInterval(), i = this.RXl.GetCellHeight() + this.RXl
            .GetCellVerticalInterval(), t = Math.floor(r / e), Math.floor(s / i) * this.RXl
        .GetWidthCount() + t)
    }
    CheckDragItemInViewport(t) {
        var t = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(t.GetWorldPointInPlane()),
            i = this.GetItem(0),
            s = i.GetUIWorldPosition(),
            e = s.X - i.GetWidth() / 2,
            r = e + i.GetWidth(),
            s = s.Z - i.GetHeight() / 2,
            i = s + i.GetHeight();
        return !(t.X < e || t.X > r || t.Z < s || t.Z > i)
    }
    GetUpdateInfoInSameBackpack(t, i) {
        if (this.jfd && this.jfd.IsValid && (this.jfd.StartPosition !== i.GetPosition() || i.GetIsCross() !== i
                .GetIsDragCross())) {
            var s = new Set,
                e = new Protocol_1.Aki.Protocol.V$d,
                r = (e.Qmd = this.RXl.BackpackId, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(
                    i, this.jfd.StartPosition)),
                h = (e.G$d.push(r), s.add(i.GetIncId()), this.jfd.FillPosList);
            for (const n of h) {
                var a = this.RXl.GetItemDataByPosition(n);
                if (a && !s.has(a.GetIncId())) {
                    var o = this.cgd(this.jfd, i.GetPosition(), a.GetPosition(), i, a);
                    let t = !0;
                    for (const f of a.GetGridFillPositionByPosition(o, a.GetIsDragCross())) {
                        if (f >= this.RXl.GetCapacity()) return void ControllerHolder_1.ControllerHolder
                            .ScrollingTipsController.ShowTipsByTextId("HonamiStory_NoSpaceForQuickAll");
                        if (h.includes(f)) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77, "SwapInfo Error"),
                                t = !1;
                            break
                        }
                    }
                    if (!t) return;
                    s.add(a.GetIncId());
                    a = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(a, o);
                    e.G$d.push(a)
                }
            }
            return e
        }
    }
    cgd(t, i, s, e, r) {
        return e.GetIsCross() === e.GetIsDragCross() ? this.scm(t, i, s, r) : this.acm(t, i, s, e, r)
    }
    scm(t, i, s, e) {
        var r = t.StartPosition,
            h = this.RXl.GetWidthCount(),
            a = i,
            o = r % h - a % h,
            n = Math.floor(r / h) - Math.floor(a / h);
        return Math.abs(o) >= t.Width || Math.abs(n) >= t.Height ? a - r + s : 0 == o && 0 == n ? 0 : 0 == o ||
            0 == n ? (r = -(a = Math.sign(o)), n = -(o = Math.sign(n)), a = Math.abs(a) * t.Width, n * (Math
                .abs(o) * t.Height) * h + r * a + s) : 1 + (i + t.EndPosition - s) - e.GetGridWidth() - (e
                .GetGridHeight() - 1) * this.RXl.GetWidthCount()
    }
    acm(t, i, s, e, r) {
        r.GetGridWidth() !== r.GetGridHeight() && r.SetIsDragCross(!r.GetIsCross());
        var r = e.GetGridFillPositionByPosition(i, e.GetIsCross()),
            h = e.GetGridFillPositionByPosition(t.StartPosition, e.GetIsDragCross());
        let a = 0;
        for (; a < h.length && h[a] !== s; a++);
        return r[e.GetTransPosIndex(a)]
    }
    GetUpdateInfoInSendBackpack(t, i, s) {
        var e = new Set;
        for (const v of i.GetGridFillPositionList()) e.add(v);
        for (const _ of this.RXl.GetEmptyGridSet()) e.add(_);
        var r = [],
            h = Array.from(s);
        for (const c of h)
            if (c) {
                var a = HonamiStoryUtil_1.HonamiStoryUtil.FindAvailablePosition(e, c, this.RXl.GetWidthCount(),
                    !1);
                if (-1 === a.Position) return;
                var o = c.GetGridFillPositionByPosition(a.Position, a.IsCross);
                c.SetIsDragCross(a.IsCross), HonamiStoryUtil_1.HonamiStoryUtil.RemoveEmptyGridPosition(e, o), r
                    .push(a.Position)
            } var n = new Protocol_1.Aki.Protocol.V$d,
            s = (n.Qmd = this.RXl.BackpackId, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(
            i));
        n.G$d.push(s);
        for (let t = 0; t < h.length; t++) {
            var f = h[t],
                f = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(f, r[t]);
            n.G$d.push(f)
        }
        return n
    }
    GetUpdateInfoInReceiveBackpack(t, i, s) {
        if (this.jfd && this.jfd.IsValid) {
            var e = new Protocol_1.Aki.Protocol.V$d,
                i = (e.Qmd = this.RXl.BackpackId, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(i,
                    this.jfd.StartPosition));
            e.G$d.push(i);
            for (const h of s) {
                var r = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(h);
                e.G$d.push(r)
            }
            return e
        }
    }
    GetExchangeItemSet(t, i) {
        if (this.jfd && this.jfd.IsValid) {
            var s = new Set;
            for (const r of this.jfd.FillPosList) {
                var e = this.Nfd.get(r)
                    ?.GetData();
                e && !s.has(e) && s.add(e)
            }
            return s
        }
    }
    ugd(t, i) {
        var s = t.OperateData,
            e = this.RXl.GetWidthCount(),
            r = 0 === this.RXl.BackpackType,
            r = this.RXl.GetHeightCount(r),
            h = i % e,
            i = Math.floor(i / e),
            a = s.GetBaseGridWidth(!1) === s.GetBaseGridHeight(!1),
            o = Math.floor(s.GetBaseGridWidth(!1) / 2),
            n = Math.floor(s.GetBaseGridHeight(!1) / 2),
            o = h - o,
            [n, f] = this.f_m(s, o, i - n, e, r, !1),
            v = n[0],
            _ = n.length < s.GetGridFillPositionList()
            .length,
            v = t.StartOperateBackpack === t.TargetOperateBackpack && s.GetPosition() === v && !s.GetIsCross(),
            c = this.dgd(s, n, !1, void 0, s, !1);
        if (v || !_ && c && !v) f.IsValid = !v;
        else {
            var c = Math.floor(s.GetBaseGridWidth(!0) / 2),
                v = o - 1 + s.GetBaseGridWidth(!1),
                [o, c] = this.f_m(s, h - c, i - (v - h), e, r, !0),
                i = this.dgd(s, o, !1, void 0, s, !0),
                v = o.length < s.GetGridFillPositionList()
                .length,
                h = o[0],
                e;
            if ((e = t.StartOperateBackpack === t.TargetOperateBackpack && s.GetPosition() === h && s
                    .GetIsCross()) || i && !v && !e && !a) return c.IsValid = !e, this.InteractController
                .RefreshDragItem(t, !0), c;
            if (!_ && this.dgd(s, n, !0, f, s, !1)) f.IsValid = !0;
            else if (!v && !a && this.dgd(s, o, !0, c, s, !0)) return c.IsValid = !0, this.InteractController
                .RefreshDragItem(t, !0), c
        }
        return this.InteractController.RefreshDragItem(t, !1), f
    }
    f_m(s, e, r, h, a, o) {
        let n = 1e4,
            f = -1,
            v = 1e4,
            _ = -1;
        var c = [];
        for (let i = 0; i < s.GetBaseGridWidth(o); i++)
            for (let t = 0; t < s.GetBaseGridHeight(o); t++) {
                var m = i + e,
                    l = t + r;
                m < 0 || h <= m || l < 0 || a <= l || (c.push(l * h + m), n = Math.min(n, l), f = Math.max(f,
                    l), v = Math.min(v, m), _ = Math.max(_, m))
            }
        return [c, {
            IsValid: !1,
            StartPosition: c[0],
            EndPosition: c[c.length - 1],
            Width: _ >= v ? _ - v + 1 : 0,
            Height: f >= n ? f - n + 1 : 0,
            FillPosList: c
        }]
    }
    OnBackpackLogicStateChange(t) {
        (0 === t || 4 === t) && this.RefreshAllDataItem()
    }
    dgd(t, i, s, e, r, h) {
        var a = new Set,
            o = this.RXl.GetCapacity();
        for (const v of i) {
            if (v >= o) return !1;
            a.add(v)
        }
        var n = new Set;
        for (const _ of a) {
            var f = this.Nfd.get(_);
            if (f && f.GetData() !== t) {
                f = f.GetData();
                if (f && !n.has(f)) {
                    if (!s) return !1;
                    for (const c of f.GetGridFillPositionList())
                        if (!a.has(c)) return !1;
                    if (!this.H1f(i, e, r, f, h)) return !1;
                    n.add(f)
                }
            }
        }
        return !0
    }
    H1f(t, i, s, e, r) {
        var h = this.RXl.GetItemDataByInstanceId(s.GetIncId(), !1),
            a = this.RXl.GetItemDataByInstanceId(e.GetIncId(), !1);
        if (h && a) {
            var o = s.GetIsDragCross(),
                n = (s.SetIsDragCross(r), e.GetIsDragCross()),
                h = this.cgd(i, s.GetPosition(), e.GetPosition(), s, e);
            for (const f of e.GetGridFillPositionByPosition(h, e.GetIsDragCross()))
                if (t.includes(f)) return s.SetIsDragCross(o), e.SetIsDragCross(n), !1;
            s.SetIsDragCross(o), e.SetIsDragCross(n)
        }
        return !0
    }
    RefreshScrollMoveState(t) {
        var i, s;
        t ? (i = this.ContentItem.GetStretchTop(), i = HonamiStoryUtil_1.HonamiStoryUtil
            .CheckEventDataInItemViewport(t, this.MoveUpItem, !0) && i < 0, s = this.ContentItem
            .GetStretchBottom(), s = HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, this
                .MoveDownItem, !0) && s < 0, this.MoveUpItem.SetUIActive(i), this.MoveDownItem.SetUIActive(
                s), (i || s) && (s = this.YCm(i, t), this.kdm = i, this.Odm(s))) : (this.MoveUpItem
            .SetUIActive(!1), this.MoveDownItem.SetUIActive(!1))
    }
    Odm(t) {
        var i = this.ContentItem.GetRelativeTransform()
            .GetLocation(),
            t = (this.kdm ? -this.qdm : this.qdm) * t,
            i = (this.ScrollView.SetScrollValue(new UE.Vector2D(0, Math.max(0, i.Y + t))), this.ContentItem
                .GetStretchTop()),
            t = this.ContentItem.GetStretchBottom();
        this.kdm && 0 <= i ? this.MoveUpItem.SetUIActive(!1) : !this.kdm && 0 <= t && this.MoveDownItem
            .SetUIActive(!1)
    }
    YCm(t, i) {
        var s = t ? this.MoveUpItem : this.MoveDownItem,
            i = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(i.GetWorldPointInPlane()),
            s = s.GetUIWorldPosition();
        return t ? i.Z > s.Z ? 2 : 1 : i.Z > s.Z ? 1 : 2
    }
    GetUpdateContextEffectGridItems(t) {
        var i = [];
        for (const e of t.G$d) {
            var s = 2 !== e.h5n;
            this.RXl.GetItemDataByInstanceId(e.Xmd, s) && (0 === e.h5n || 1 === e.h5n) && (s = e.B$d.l9_, s =
                this.Nfd.get(s)) && i.push(s)
        }
        return i
    }
    RefreshSingleItem(t) {
        var i = t.GetPosition(),
            s = this.Nfd.get(i);
        s && (s.GetData() !== t ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77,
            "Get Error Grid With Data", ["pos", i]) : s.Refresh(t, t.GetPosition()))
    }
    RefreshAllDataItem() {
        var t, i, s = new Set;
        for ([, t] of this.Nfd) !s.has(t) && t && (s.add(t), i = t.GetData()) && t.Refresh(i, i.GetPosition())
    }
}
exports.HonamiStoryMobileBagInfoPanel = HonamiStoryMobileBagInfoPanel;
//# sourceMappingURL=HonamiStoryMobileBagInfoPanel.js.map
