"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryBackpackPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryBackpackPanelBase_1 = require("./HonamiStoryBackpackPanelBase"),
    HonamiStoryBackpackTitleItem_1 = require("./Item/HonamiStoryBackpackTitleItem"),
    HonamiStoryBackpackValueCountItem_1 = require("./Item/HonamiStoryBackpackValueCountItem"),
    HonamiStoryGridItemBase_1 = require("./Item/HonamiStoryGridItemBase"),
    CONTENT_SMALL_OFFSET = 112,
    CONTENT_FOR_SAFE = 6;
class HonamiStoryBackpackPanel extends HonamiStoryBackpackPanelBase_1.HonamiStoryBackpackPanelBase {
    constructor() {
        super(...arguments), this.RXl = void 0, this.xqe = void 0, this.Ffd = void 0, this.yGe = void 0, this
            .Nfd = new Map, this.Vfd = new Set, this.jfd = void 0, this.Hfd = -1, this.Ue1 = 0, this.$fd = -1,
            this.Wfd = -1, this.Qfd = -1, this.Kfd = -1, this.Ohm = void 0, this.Vmi = void 0, this.Ghm =
            void 0, this._s1 = void 0, this.kdm = !1, this.qdm = 10, this.PSf = -1, this.iCm = new Set, this
            .rCm = void 0, this.Ga_ = t => {
                ModelManager_1.ModelManager.HonamiStoryModel.GetInteractController()
                    .RefreshSelectedUiItem(), this.Xfd()
            }, this.TQd = s => {
                s.Qmd === this.RXl.BackpackId && (UiLayer_1.UiLayer.SetShowMaskLayer("HonamiStoryBackpackView",
                        !0), this.zfd(s)
                    .then(() => {
                        this._s1?.Refresh();
                        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && 1 === this
                            .GetBackpackType() && this.Ghm?.RefreshInGame(), UiLayer_1.UiLayer
                            .SetShowMaskLayer("HonamiStoryBackpackView", !1);
                        var t = this.GetUpdateContextEffectGridItems(s);
                        for (const i of t) i.PlayPosChangeSweepAnimation()
                    }))
            }, this.Y$m = () => {
                this.xqe.StopMovement(), this.xqe.ScrollToTop(void 0, this.yGe, !0)
            }, this.Fhm = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic(),
                    i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
                0 === i ? t?.SetLogicState(4) : 2 !== i && 1 !== i || t?.CloseTips()
            }, this.GLn = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic(),
                    i = t.GetLogicState();
                0 === i ? ModelManager_1.ModelManager.HonamiStoryModel.SortBackpack() : 4 === i ? t.DoSell() :
                    2 !== i && 1 !== i || t?.CloseTips()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ]
    }
    OnStart() {
        this.qdm = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetScrollingSpeed(), this.xqe = this
            .GetScrollViewWithScrollbar(2), this.Ffd = this.GetItem(3), this.Ue1 = this.Ffd.GetHeight(), this
            .yGe = this.GetItem(4), this.GetSprite(5)
            .SetUIActive(!1), this.GetSprite(5)
            .SetHierarchyIndex(99), this.GetSprite(6)
            .SetUIActive(!1), this.GetSprite(6)
            .SetHierarchyIndex(100), this.RefreshScrollMoveState(void 0)
    }
    OnBeforeShow() {
        this.dde()
    }
    dde() {
        this.xqe.OnScrollValueChange.Bind(this.Ga_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnHonamiStoryBackpackUpdate, this.TQd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnHonamiStorySortSuccess, this.Y$m)
    }
    async Init(t) {
        var i = 0 === (this.RXl = t)
            .BackpackType,
            s = (t.GetOverflowCapacity() && (this.rCm = new UiPanelBase_1.UiPanelBase, await this.rCm
                    .CreateThenShowByResourceIdAsync("UiItem_GridStateOverflow", this.yGe), s = this.RXl
                    .GetCapacity() + this.RXl.GetOverflowCapacity(), this.tgd(this.rCm.GetRootItem(), s), this
                    .rCm?.GetRootItem()
                    .SetAsLastHierarchy(), this.rCm?.SetUiActive(!1)), void 0 !== this.rCm ? this.rCm
                .GetRootItem()
                .GetHeight() : 0),
            i = t.GetHeightCount(i) * t.GetCellHeight() + t.GetCellVerticalInterval() * t.GetHeightCount(i),
            e = t.GetWidthCount() * t.GetCellWidth() + t.GetCellHorizontalInterval() * t.GetWidthCount(),
            r = (this.yGe.SetHeight(i + s + CONTENT_FOR_SAFE), this.yGe.SetStretchTop(CONTENT_FOR_SAFE), this
                .GetItem(15)
                ?.SetStretchBottom(s + CONTENT_FOR_SAFE), this.yGe.SetWidth(e), 2 === t.BackpackType && (r =
                    this.RootItem.GetStretchBottom(), h = this.GetItem(11)
                    .GetHeight(), this.RootItem.SetStretchBottom(r - h)), this.GetItem(14)
                ?.GetHeight() ?? 0),
            h = i + s + CONTENT_SMALL_OFFSET,
            s = (h < r && this.GetItem(14)
                ?.SetStretchBottom(r - h), this.xqe.RootUIComp.SetWidth(e), this.IsShowOrShowing && t
                .GetOverflowCapacity() && this.xqe.ScrollToBottom(void 0, this.yGe, !1), [this.Nhm(), this
                .Xfd()]),
            r = (this._s1 = new HonamiStoryBackpackTitleItem_1.HonamiStoryBackpackTitleItem(t.BackpackType), s
                .push(this._s1.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), await Promise.all(s), this.xqe.RootUIComp.GetHeight());
        this.xqe.SetCanScroll(r <= i)
    }
    async Nhm() {
        var t, i, s = 2 === this.GetBackpackType(),
            e = (this.GetItem(11)
                ?.SetUIActive(!s), []);
        s || (s = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(!1)
            ?.GetPreGuideQuestFinishState() ?? !1, i = !(t = HonamiStoryUtil_1.HonamiStoryUtil
                .CheckInHonamiStoryDungeon()) && s, this.GetItem(8)
            ?.SetUIActive(i), this.Vmi = new ButtonItem_1.ButtonItem, this.Vmi.SetFunction(this.GLn), e
            .push(this.Vmi.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner())), this.Ghm = new HonamiStoryBackpackValueCountItem_1
            .HonamiStoryBackpackValueCountItem, e.push(this.Ghm.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())), i && (this.Ohm = new ButtonItem_1.ButtonItem, this.Ohm.SetFunction(this.Fhm),
                e.push(this.Ohm.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner()))), await Promise.all(e), this.Vmi.SetLocalTextNew(
                "HonamiStory_BackpackSort"), i && this.Ohm.SetLocalTextNew("HonamiStory_QuickSell"), this
            .Ghm.SetVisible(t && s), ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .RegisterValuePanel(this.Ghm), t && 1 === this.GetBackpackType() && this.Ghm?.RefreshInGame())
    }
    async Xfd() {
        var t = this.yGe.GetAnchorOffsetY(),
            i = this.RXl.GetCellHeight() + this.RXl.GetCellVerticalInterval(),
            s = this.RXl.GetWidthCount(),
            e = 0 === this.RXl.BackpackType,
            e = this.RXl.GetHeightCount(e),
            t = Math.floor(t / i),
            i = Math.ceil(this.Ue1 / i) + 2,
            t = Math.max(0, t),
            r = Math.min(e - 1, t + i - 1),
            r = (this.Qfd = t * s, this.Kfd = (r + 1) * s - 1, this.RXl.GetOverflowCapacity()),
            s = e - 1 <= t + i - 1 && 0 < r;
        if (this.SetBottomItemEnable(s), this.$fd !== this.Qfd || this.Wfd !== this.Kfd) {
            var e = this.$fd,
                h = this.Wfd,
                a = this.Qfd,
                o = this.Kfd,
                t = this.RXl.GetCapacity() + this.RXl.GetOverflowCapacity(),
                n = (this.$fd = this.Qfd, this.Wfd = this.Kfd, []);
            if (-1 !== e && -1 !== h) {
                if (e < a)
                    for (let t = e; t < a; t++) n.push(this.Jfd(t));
                if (o < h)
                    for (let t = o + 1; t <= h; t++) n.push(this.Jfd(t));
                await Promise.all(n);
                var f = [];
                if (a < e)
                    for (const _ of this.GetAvailableGrid(a, Math.min(e - 1, t - 1))) f.push(this.bQd(_));
                if (h < o)
                    for (const m of this.GetAvailableGrid(h + 1, Math.min(o, t - 1))) f.push(this.bQd(m));
                await Promise.all(f)
            } else {
                for (let t = a; t < o; t++) n.push(this.Jfd(t));
                await Promise.all(n);
                var v = [];
                for (const c of this.GetAvailableGrid(a, Math.min(o, t - 1))) v.push(this.bQd(c));
                await Promise.all(v)
            }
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
            s = 0 === this.RXl.BackpackType,
            e = i.GetHeightCount(s) * i.GetCellHeight() + i.GetCellVerticalInterval() * (i.GetHeightCount(s) -
                1),
            r = this.xqe.RootUIComp.GetHeight(),
            r = (this.xqe.SetCanScroll(r <= e), i.GetOverflowCapacity() ? this.rCm.GetRootItem()
                .GetHeight() : 0),
            e = (this.yGe.SetHeight(e + r), this.GetItem(15)
                ?.SetStretchBottom(r), this.yGe.GetAnchorOffsetY()),
            r = i.GetCellHeight() + i.GetCellVerticalInterval(),
            h = i.GetWidthCount(),
            s = i.GetHeightCount(s),
            e = Math.floor(e / r),
            r = Math.ceil(this.Ue1 / r) + 2,
            e = Math.max(0, e),
            s = Math.min(s - 1, e + r - 1),
            r = (this.Qfd = e * h, this.Kfd = (s + 1) * h - 1, this.$fd),
            a = this.Wfd,
            o = this.Qfd,
            e = this.Kfd;
        if (this.$fd !== this.Qfd || this.Wfd !== this.Kfd) {
            this.$fd = this.Qfd, this.Wfd = this.Kfd;
            var s = i.GetCapacity() + i.GetOverflowCapacity(),
                n = [];
            if (r < o)
                for (let t = r; t < o; t++) n.push(this.Jfd(t));
            if (e < a)
                for (let t = e + 1; t <= a; t++) n.push(this.Jfd(t));
            await Promise.all(n);
            var f = [];
            if (o < r)
                for (const v of this.GetAvailableGrid(o, Math.min(r - 1, s - 1))) f.push(this.bQd(v));
            if (a < e)
                for (const _ of this.GetAvailableGrid(a + 1, Math.min(e, s - 1))) f.push(this.bQd(_));
            await Promise.all(f)
        }
    }
    uGu(t) {
        var i, s, e;
        t ? ((i = this.GetSprite(5))
                ?.SetUIActive(!0), s = this.RXl.GetCellWidth() + this.RXl.GetCellHorizontalInterval(), e = this
                .RXl.GetCellHeight() + this.RXl.GetCellVerticalInterval(), i.SetWidth(s * t.GetGridWidth()), i
                .SetHeight(e * t.GetGridHeight()), this.tgd(i, t.GetPosition())) : this.GetSprite(5)
            .SetUIActive(!1)
    }
    egd(t) {
        var i, s, e;
        t ? ((i = this.GetSprite(6))
                .SetUIActive(!0), s = this.RXl.GetCellWidth() + this.RXl.GetCellHorizontalInterval(), e = this
                .RXl.GetCellHeight() + this.RXl.GetCellVerticalInterval(), i.SetWidth(s * t.Width), i.SetHeight(
                    e * t.Height), i.SetChangeColor(t.IsValid, i.changeColor), this.tgd(i, t.StartPosition)) :
            this.GetSprite(6)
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
            i = i * this.RXl.GetCellWidth() + (1 + i) * this.RXl.GetCellHorizontalInterval(),
            s = -s * this.RXl.GetCellHeight() - (s + 1) * this.RXl.GetCellVerticalInterval();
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
            await Promise.all(e), await this.lgd(), Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager
                .HonamiStoryModel.GetGamepadLogic()
                .Reset()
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
        this.xqe.OnScrollValueChange.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnHonamiStoryBackpackUpdate, this.TQd), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnHonamiStorySortSuccess, this.Y$m)
    }
    async RQd(t = !1, i = void 0) {
        var s;
        return 0 < this.Vfd.size ? (s = this.Vfd.values()
            .next()
            .value, this.Vfd.delete(s)) : ((s = new HonamiStoryGridItemBase_1.HonamiStoryGridItemBase(t,
                this, i))
            .OnEnterGridCb = this.OnEnterItem, s.OnExitGridCb = this.OnExitItem, s.OnDownGridCb = this
            .OnDownItem, s.OnClickedGridCb = this.OnClickItem, await s.CreateByResourceIdAsync(
                "UiItem_HonamiStoryGrid", this.GetItem(4))), s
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
        return this.PSf = i.GetData()
            ?.GetIncId() ?? -1, this.uGu(i.GetData()), this.RefreshScrollMoveState(void 0), super.OnDragBegin(t,
                i)
    }
    OnDrag(t, i) {
        return this.PSf === (i.GetData()
            ?.GetIncId() ?? -1) ? this.uGu(i.GetData()) : this.uGu(void 0), super.OnDrag(t, i)
    }
    OnDragEnd(t, i) {
        this.PSf = -1, this.uGu(void 0), super.OnDragEnd(t, i), this.RefreshScrollMoveState(void 0)
    }
    GetDragItemPositionInContent(t) {
        var t = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(t.GetWorldPointInPlane()),
            i = this.yGe.GetUIWorldPosition(),
            s = i.X - this.yGe.GetWidth() / 2,
            e = s + this.yGe.GetWidth(),
            i = i.Z - this.yGe.GetHeight() / 2,
            r = i + this.yGe.GetHeight();
        return t.X < s || t.X > e || t.Z < i || t.Z > r ? -1 : (e = t.X - s, i = r - t.Z, s = this.RXl
            .GetCellWidth() + this.RXl.GetCellHorizontalInterval(), r = this.RXl.GetCellHeight() + this.RXl
            .GetCellVerticalInterval(), t = Math.floor(e / s), Math.floor(i / r) * this.RXl
        .GetWidthCount() + t)
    }
    CheckDragItemInViewport(t) {
        var t = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(t.GetWorldPointInPlane()),
            i = this.Ffd.GetUIWorldPosition(),
            s = i.X - this.Ffd.GetWidth() / 2,
            e = s + this.Ffd.GetWidth(),
            i = i.Z - this.Ffd.GetHeight() / 2,
            r = i + this.Ffd.GetHeight();
        return !(t.X < s || t.X > e || t.Z < i || t.Z > r)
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
        for (const m of h)
            if (m) {
                var a = HonamiStoryUtil_1.HonamiStoryUtil.FindAvailablePosition(e, m, this.RXl.GetWidthCount(),
                    !1);
                if (-1 === a.Position) return;
                var o = m.GetGridFillPositionByPosition(a.Position, a.IsCross);
                m.SetIsDragCross(a.IsCross), HonamiStoryUtil_1.HonamiStoryUtil.RemoveEmptyGridPosition(e, o), r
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
            m = this.dgd(s, n, !1, void 0, s, !1);
        if (v || !_ && m && !v) f.IsValid = !v;
        else {
            var m = Math.floor(s.GetBaseGridWidth(!0) / 2),
                v = o - 1 + s.GetBaseGridWidth(!1),
                [o, m] = this.f_m(s, h - m, i - (v - h), e, r, !0),
                i = this.dgd(s, o, !1, void 0, s, !0),
                v = o.length < s.GetGridFillPositionList()
                .length,
                h = o[0],
                e;
            if ((e = t.StartOperateBackpack === t.TargetOperateBackpack && s.GetPosition() === h && s
                    .GetIsCross()) || i && !v && !e && !a) return m.IsValid = !e, this.InteractController
                .RefreshDragItem(t, !0), m;
            if (!_ && this.dgd(s, n, !0, f, s, !1)) f.IsValid = !0;
            else if (!v && !a && this.dgd(s, o, !0, m, s, !0)) return m.IsValid = !0, this.InteractController
                .RefreshDragItem(t, !0), m
        }
        return this.InteractController.RefreshDragItem(t, !1), f
    }
    f_m(s, e, r, h, a, o) {
        let n = 1e4,
            f = -1,
            v = 1e4,
            _ = -1;
        var m = [];
        for (let i = 0; i < s.GetBaseGridWidth(o); i++)
            for (let t = 0; t < s.GetBaseGridHeight(o); t++) {
                var c = i + e,
                    l = t + r;
                c < 0 || h <= c || l < 0 || a <= l || (m.push(l * h + c), n = Math.min(n, l), f = Math.max(f,
                    l), v = Math.min(v, c), _ = Math.max(_, c))
            }
        return [m, {
            IsValid: !1,
            StartPosition: m[0],
            EndPosition: m[m.length - 1],
            Width: _ >= v ? _ - v + 1 : 0,
            Height: f >= n ? f - n + 1 : 0,
            FillPosList: m
        }]
    }
    OnBackpackLogicStateChange(t) {
        0 === t || 4 === t ? (this.RefreshBottomButton(t), this.RefreshAllDataItem()) : 6 !== t && 5 !== t ||
            this.RefreshBottomButton(t)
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
                    for (const m of f.GetGridFillPositionList())
                        if (!a.has(m)) return !1;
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
    RefreshBottomButton(t) {
        var i, s;
        2 !== this.GetBackpackType() && (0 === t || 4 === t ? (this.Vmi?.SetLocalTextNew((i = 0 === t) ?
                "HonamiStory_BackpackSort" : "HonamiStory_ClickSell"), this.Ohm?.SetUiActive(i), s =
            HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(), this.Ghm.SetVisible(!i || s),
            this.SetButtonAlpha(!0)) : 6 !== t && 5 !== t || this.SetButtonAlpha(!1))
    }
    SetButtonAlpha(t) {
        this.Vmi?.SetEnableClick(t), this.Ohm?.SetEnableClick(t);
        t = t ? HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA : HonamiStoryDefine_1.HONAMI_DISABLE_ALPHA;
        this.GetItem(11)
            ?.SetAlpha(t)
    }
    RefreshAllDataItem() {
        var t, i, s = new Set;
        for ([, t] of this.Nfd) !s.has(t) && t && (s.add(t), i = t.GetData()) && t.Refresh(i, i.GetPosition())
    }
    RefreshScrollMoveState(t) {
        var i, s;
        t ? (i = this.yGe.GetStretchTop(), i = HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t,
                this.GetItem(12), !0) && i < 0, s = this.yGe.GetStretchBottom(), s = HonamiStoryUtil_1
            .HonamiStoryUtil.CheckEventDataInItemViewport(t, this.GetItem(13), !0) && s < 0, this.GetItem(
                12)
            ?.SetUIActive(i), this.GetItem(13)
            ?.SetUIActive(s), (i || s) && (s = this.YCm(i, t), this.kdm = i, this.Odm(s))) : (this.GetItem(
                12)
            ?.SetUIActive(!1), this.GetItem(13)
            ?.SetUIActive(!1))
    }
    Odm(t) {
        var i = this.yGe.GetRelativeTransform()
            .GetLocation(),
            t = (this.kdm ? -this.qdm : this.qdm) * t,
            i = (this.xqe.SetScrollValue(new UE.Vector2D(0, Math.max(0, i.Y + t))), this.yGe.GetStretchTop()),
            t = this.yGe.GetStretchBottom();
        this.kdm && 0 <= i ? this.GetItem(12)
            ?.SetUIActive(!1) : !this.kdm && 0 <= t && this.GetItem(13)
            ?.SetUIActive(!1)
    }
    YCm(t, i) {
        var s = this.GetItem(t ? 12 : 13),
            i = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(i.GetWorldPointInPlane()),
            s = s.GetUIWorldPosition();
        return t ? i.Z > s.Z ? 2 : 1 : i.Z > s.Z ? 1 : 2
    }
    SetBottomItemEnable(t) {
        this.rCm?.SetUiActive(t), t && void 0 !== this.rCm && (t = this.RXl.GetCapacity() + this.RXl
            .GetOverflowCapacity(), this.tgd(this.rCm.GetRootItem(), t), this.rCm?.GetRootItem()
            .SetAsLastHierarchy())
    }
    GetCurrentGridListGamepad() {
        var t = [];
        const s = [];
        this.Nfd.forEach((t, i) => {
            s.push(i)
        }), s.sort((t, i) => t - i);
        for (const e of s) {
            var i = this.Nfd.get(e);
            i && t.push(i)
        }
        return t
    }
    CheckPositionValidGamepad(t) {
        return this._gd(t)
    }
    OnScrollToTopOrBottomGamepad(t) {
        t ? this.xqe.ScrollToTop(void 0, this.yGe, !1) : this.xqe.ScrollToBottom(void 0, this.yGe, !1)
    }
    OnScrollValueChangedGamepad(t) {
        var i = this.yGe.GetRelativeTransform()
            .GetLocation(),
            t = 15 * (t ? -this.qdm : this.qdm),
            i = Math.max(0, i.Y + t);
        this.xqe.SetScrollValue(new UE.Vector2D(0, i))
    }
    OnHoverGamepad(t, i, s) {
        -1 !== i && this.Hfd !== i && s.OperateData && (this.jfd = this.ugd(s, i), this.Hfd = i, this.egd(this
                .jfd), (s = UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView")) && s
            .ShowTipsHotKeyOnly(t), i = UiManager_1.UiManager.GetViewByName("HonamiStoryPickUpBackpackView")
            ) && i.ShowTipsHotKeyOnly(t)
    }
    GetUpdateInfoInSameBackpackGamepad(t, i) {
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
                    s.add(a.GetIncId());
                    var o = this.cgd(this.jfd, i.GetPosition(), a.GetPosition(), i, a);
                    let t = !0;
                    for (const f of a.GetGridFillPositionByPosition(o, a.GetIsDragCross()))
                        if (h.includes(f)) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77, "SwapInfo Error"),
                                t = !1;
                            break
                        } if (!t) return;
                    a = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(a, o);
                    e.G$d.push(a)
                }
            }
            return e
        }
    }
    GetUpdateInfoInSendBackpackGamepad(t, i, s) {
        var e = new Set(this.RXl.GetEmptyGridSet());
        for (const v of i.GetGridFillPositionList()) e.add(v);
        var r = [],
            h = Array.from(s);
        for (const _ of h)
            if (_) {
                var a = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(e, _, this.RXl
                    .GetWidthCount());
                if (-1 === a.Position) return;
                var o = _.GetGridFillPositionByPosition(a.Position, a.IsCross);
                HonamiStoryUtil_1.HonamiStoryUtil.RemoveEmptyGridPosition(e, o), r.push(a.Position)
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
    GetUpdateInfoInReceiveBackpackGamepad(t, i, s) {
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
    GetExchangeItemSetGamepad(t, i) {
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
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (!(t.length < 1)) {
            var i, s, e, r, h = t[0];
            if ("BtnSell" === h) return (i = this.GetGuideUiItem("0")) ? [i, i] : void 0;
            if ("ToggleSelect" === h) return (i = this.GetGuideUiItem("1")) ? [i, i] : void 0;
            if ("BtnReset" === h) return (i = this.GetGuideUiItem("2")) ? [i, i] : void 0;
            if ("Item" === h) return i = Number(t[1]), (s = this.RXl.GetItemDataList()[i]) ? (e = s
                .GetPosition(), r = this.Nfd.get(e)
                ?.GetItemGridItem()
                ?.GetRootItem(), s ? r ? [r, r] : void 0 : void(Log_1.Log.CheckError() && Log_1.Log
                    .Error("Guide", 95, "引导获取背包物品GridItem失败", ["position", e]))) : void(Log_1.Log
                .CheckError() && Log_1.Log.Error("Guide", 95, "引导获取背包物品失败", ["index", i]));
            if ("Plugin" === h) {
                var a, o = Number(t[1]);
                for (const n of this.RXl.GetItemDataList())
                    if (n.GetItemId() === o) return a = n.GetPosition(), (a = this.Nfd.get(a)
                        ?.GetItemGridItem()
                        ?.GetRootItem()) ? [a, a] : void 0
            }
        }
    }
}
exports.HonamiStoryBackpackPanel = HonamiStoryBackpackPanel;
//# sourceMappingURL=HonamiStoryBackpackPanel.js.map
