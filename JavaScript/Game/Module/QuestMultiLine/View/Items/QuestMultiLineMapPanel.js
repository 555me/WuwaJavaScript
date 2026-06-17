"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineMapPanel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Macro_1 = require("../../../../../Core/Preprocessor/Macro"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    CatmullRomCurve_1 = require("../../../../Render/Utils/CatmullRomCurve"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestMultiLineDefine_1 = require("../../QuestMultiLineDefine"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils"),
    QuestMultiLineComponentItem_1 = require("./QuestMultiLineComponentItem"),
    QuestMultiLinePathItem_1 = require("./QuestMultiLinePathItem"),
    fightAreaBegin = 3;
class QuestMultiLineMapPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Nbp = void 0, this.Vbp = void 0, this.Hbp = [], this.KX0 = new Map, this.jbp =
            void 0, this.$bp = void 0, this.Gbp = void 0, this.Wbp = new Map, this.QX0 = new Map, this.XX0 =
            new Map, this.Kbp = void 0, this.Qbp = 0, this.Xbp = 0, this.Ybp = 0, this.zbp = 0, this.Jbp =
            void 0, this.Zbp = void 0, this.ewp = {
                MinX: 0,
                MaxX: 0,
                MinY: 0,
                MaxY: 0
            }, this.twp = {
                MinX: 0,
                MaxX: 0,
                MinY: 0,
                MaxY: 0
            }, this.iwp = t => {
                this.rwp();
                t = t.pointerPosition, t = this.owp(t.X, t.Y);
                this.Qbp = t.X, this.Xbp = t.Y, this.Ybp = 0, this.zbp = 0
            }, this.nwp = t => {
                var i, e, s;
                this.Kbp && (t = t.pointerPosition, s = (t = this.owp(t.X, t.Y))
                    .X - this.Qbp, i = t.Y - this.Xbp, this.Qbp = t.X, this.Xbp = t.Y, this.Ybp = s, this
                    .zbp = i, 0 == s && 0 == i || (t = this.Kbp.GetAnchorOffset(), e = this.twp, s =
                        QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue(t.X + s, e.MinX, e.MaxX), t =
                        QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue(t.Y + i, e.MinY, e.MaxY), this
                        .Kbp.SetAnchorOffset(new UE.Vector2D(s, t)), this.Vh0()))
            }, this.swp = t => {
                this.BCa()
            }, this.awp = t => {
                this.Kbp?.SetAnchorOffset(t), this.Vh0()
            }, this.Obp = i => {
                for (let t = 0; t < this.Nbp.length; t++) this.Vbp[t].RefreshSelected(this.Nbp[t] === i);
                this.PanMapToCenterOnComponent(i), this.Gbp?.(i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UINiagara],
            [10, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {}
    OnStart() {
        this.jbp = this.GetItem(10), this.jbp.SetUIActive(!1), this.$bp = this.GetItem(0), this.hwp()
    }
    RefreshFightArea(i) {
        for (let t = 0; t < QuestMultiLineDefine_1.FIGHT_AREA_MAX; t++) {
            var e = fightAreaBegin + t;
            this.GetItem(e)
                ?.SetUIActive(!!i.get(t + 1))
        }
    }
    OnBeforeDestroy() {
        this.StopComponentMoveAlongPath(), this.StopAllPathDraw(), this.lwp()
    }
    hwp() {
        var t, i;
        this.Kbp = this.GetItem(0), this.Kbp && (t = this.Kbp.GetOwner()
            ?.GetComponentByClass(UE.UIDraggableComponent.StaticClass())) && ((i = this.GetTexture(1)) && i
            .SetUIRelativeScale3D(new UE.Vector(QuestMultiLineDefine_1.MAP_TEXTURE_SCALE,
                QuestMultiLineDefine_1.MAP_TEXTURE_SCALE, QuestMultiLineDefine_1.MAP_TEXTURE_SCALE)), this
            ._wp(), this.Zbp = (0, puerts_1.toManualReleaseDelegate)(this.awp), t.OnPointerBeginDragCallBack
            .Bind(this.iwp), t.OnPointerDragCallBack.Bind(this.nwp), t.OnPointerEndDragCallBack.Bind(this
                .swp), t.OnPointerCancelCallBack.Bind(this.swp))
    }
    _wp() {
        var t = Math.max(0, CommonParamById_1.configCommonParamById.GetIntConfig("QuestMultiLineDragOffsetX") ??
                100),
            i = Math.max(0, CommonParamById_1.configCommonParamById.GetIntConfig("QuestMultiLineDragOffsetY") ??
                100),
            t = (this.ewp.MinX = -t, this.ewp.MaxX = t, this.ewp.MinY = -i, this.ewp.MaxY = i, t +
                QuestMultiLineDefine_1.MAP_DRAG_REBOUND_X),
            i = i + QuestMultiLineDefine_1.MAP_DRAG_REBOUND_Y;
        this.twp.MinX = -t, this.twp.MaxX = t, this.twp.MinY = -i, this.twp.MaxY = i
    }
    owp(t, i) {
        var e = UiLayer_1.UiLayer.UiRootItem?.GetCanvasScaler();
        return e ? e.ConvertPositionFromViewportToLGUICanvas(new UE.Vector2D(t, i)) : new UE.Vector2D(t, i)
    }
    BCa() {
        var t, i, e, s, n;
        this.Kbp && (t = this.Kbp.GetAnchorOffset(), s = this.ewp, n = 0 !== this.Ybp || 0 !== this.zbp, i = t
            .X + this.Ybp * QuestMultiLineDefine_1.MAP_DRAG_INERTIA_MULTIPLIER, e = t.Y + this.zbp *
            QuestMultiLineDefine_1.MAP_DRAG_INERTIA_MULTIPLIER, i = QuestMultiLineUtils_1
            .QuestMultiLineUtils.ClampValue(i, s.MinX, s.MaxX), e = QuestMultiLineUtils_1
            .QuestMultiLineUtils.ClampValue(e, s.MinY, s.MaxY), t.X !== i || t.Y !== e) && (s = n ?
            QuestMultiLineDefine_1.MAP_DRAG_INERTIA_DURATION : QuestMultiLineDefine_1
            .MAP_DRAG_BOUNCE_DURATION, this.rwp(), n = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData
                .World, this.Zbp, t, new UE.Vector2D(i, e), s, 0, 2)) && (this.Jbp = n)
    }
    rwp() {
        this.Jbp && (this.Jbp.Kill(), this.Jbp = void 0)
    }
    Vh0() {
        if (this.Vbp)
            for (const t of this.Vbp) t.RefreshDialogueSide()
    }
    lwp() {
        this.rwp(), this.Zbp && ((0, puerts_1.releaseManualReleaseDelegate)(this.awp), this.Zbp = void 0)
    }
    async uwp() {
        if (this.StopComponentMoveAlongPath(), this.Vbp) {
            var t = [];
            for (const i of this.Vbp) t.push(i.CloseMeAsync());
            await Promise.all(t), this.Vbp = []
        }
    }
    async cwp() {
        if (this.Hbp) {
            var t = [];
            for (const i of this.Hbp) t.push(i.CloseMeAsync());
            await Promise.all(t), this.Hbp = [], this.KX0.clear()
        }
    }
    async RefreshComponents(t) {
        await this.uwp(), this.Nbp = t, this.Vbp = [];
        var i = [],
            e = this.Nbp.length;
        for (let t = 0; t < e; t++) {
            var s = new QuestMultiLineComponentItem_1.QuestMultiLineComponentItem;
            i.push(s.CreateThenShowByResourceIdAsync("PnlMissionMapRoleItem", this.$bp, !0)), this.Vbp.push(s)
        }
        await Promise.all(i);
        for (let t = 0; t < this.Nbp.length; t++) this.Vbp[t].RefreshComponent(this.Nbp[t]), this.Vbp[t]
            .SetComponentFunction(this.Obp)
    }
    async DrawComponentMovePath(t) {
        await this.cwp();
        t = await Promise.all(t.map(async t => {
            var i, e;
            if (0 < t.AnimMovePoint?.length) return i = LguiUtil_1.LguiUtil.CopyItem(this.jbp,
                    this.$bp), await (e = new QuestMultiLinePathItem_1
                    .QuestMultiLinePathItem)
                .CreateByActorAsync(i.GetOwner()), e.DrawPath(t), {
                    Component: t,
                    Item: e
                }
        }));
        this.Hbp = [], this.KX0.clear();
        for (const i of t) i && (this.Hbp.push(i.Item), this.KX0.set(i.Component.Id, i.Item))
    }
    StopComponentMoveAlongPath() {
        for (const t of this.Wbp.values()) t.Remove();
        this.Wbp.clear();
        for (const i of this.QX0.values()) i();
        this.QX0.clear()
    }
    PlayComponentMoveAlongPath(t, e, s) {
        const n = t.Id;
        this.Wbp.get(n)
            ?.Remove(), this.Wbp.delete(n);
        var e = "number" == typeof e ? e : t.MoveSpeed,
            i = this.Nbp?.findIndex(t => t.Id === n) ?? -1;
        if (!(i < 0) && this.Vbp?.[i]) {
            t = t.AnimMovePoint;
            if (t?.length) {
                const h = new CatmullRomCurve_1.CatmullRomCurve(t),
                    r = CatmullRomCurve_1.CatmullRomCurve.CreateArcLengthLookup(h, QuestMultiLineDefine_1
                        .PATH_POINT_COUNT),
                    o = this.Vbp[i].GetRootItem(),
                    a = t => {
                        t = h.GetPoint(t);
                        o.SetAnchorOffset(new UE.Vector2D(t.X, t.Y))
                    };
                if (e <= 0) a(1), s?.();
                else {
                    a(0);
                    const u = r.TotalLength;
                    if (u <= 0) a(1), s?.();
                    else {
                        const l = e / QuestMultiLineDefine_1.MILLISECONDS_PER_SECOND;
                        let i = 0;
                        t = TimerSystem_1.TimerSystem.Forever(t => {
                                i = Math.min(u, i + l * t);
                                t = CatmullRomCurve_1.CatmullRomCurve.GetParameterByArcLength(r, i), a(t),
                                    t = i >= u;
                                t && (this.Wbp.get(n)
                                    ?.Remove(), this.Wbp.delete(n), s?.())
                            }, TimerSystem_1.MIN_TIME, 1, void 0,
                            "QuestMultiLineMapPanel.ComponentMoveCatmullRom");
                        t && this.Wbp.set(n, t)
                    }
                }
            }
        }
    }
    async DrawDebugPath(t) {}
    HideComponentsPath() {
        for (const t of this.Hbp) t.SetUiActive(!1)
    }
    ClearAllComponentSelection() {
        if (this.Vbp)
            for (const t of this.Vbp) t.RefreshSelected(!1)
    }
    RefreshFullScreenNiagara(t, i) {
        var e = this.GetUiNiagara(9);
        e?.SetUIActive(t), t && this.SetNiagaraSystemByPath(i, e)
    }
    HideAllForSequencer() {
        if (this.Vbp)
            for (const t of this.Vbp) t.SetVisibleForAnim(!1);
        for (const i of this.Hbp) i.SetVisibleForAnim(!1);
        for (let t = 0; t < QuestMultiLineDefine_1.FIGHT_AREA_MAX; t++) this.GetItem(fightAreaBegin + t)
            ?.SetUIActive(!1);
        this.GetUiNiagara(9)
            ?.SetUIActive(!1)
    }
    async PlayComponentAppearAsync(t) {
        var i = this.YX0(t.Id);
        i && ((t = t.AnimMovePoint) && 2 <= t.length && (t = new CatmullRomCurve_1.CatmullRomCurve(t)
            .GetPoint(0), i.GetRootItem()
            .SetAnchorOffset(new UE.Vector2D(t.X, t.Y))), await i.PlayAppearAsync())
    }
    async PlayPathAppearAsync(n) {
        const h = this.KX0.get(n.Id);
        h && (h.SetVisibleForAnim(!0), await new Promise(t => {
            const i = n.Id;
            var e = this.XX0.get(i);
            e && e();
            let s = !1;
            e = () => {
                s || (s = !0, this.XX0.delete(i), t())
            };
            this.XX0.set(i, e), h.PlayDrawProgressively(n, void 0, e)
        }))
    }
    StopAllPathDraw() {
        for (const t of this.KX0.values()) t.StopDraw();
        for (const i of this.XX0.values()) i();
        this.XX0.clear()
    }
    async PlayComponentMoveAlongPathAsync(h, r) {
        return new Promise(t => {
            const i = h.Id;
            var e = this.QX0.get(i);
            e && e();
            let s = !1;
            const n = () => {
                s || (s = !0, this.QX0.delete(i), t())
            };
            this.QX0.set(i, n), this.PlayComponentMoveAlongPath(h, r, () => {
                this.KX0.get(i)
                    ?.SetVisibleForAnim(!1), n()
            })
        })
    }
    ShowFightArea(t) {
        t < 1 || t > QuestMultiLineDefine_1.FIGHT_AREA_MAX || this.GetItem(fightAreaBegin + (t - 1))
            ?.SetUIActive(!0)
    }
    ShowScreenEffectInstant(t) {
        this.RefreshFullScreenNiagara(!!t, t)
    }
    ApplyZoomPivotOnComponent(i) {
        var t = () => {};
        if (!this.Kbp) return t;
        var e = this.Nbp?.findIndex(t => t.Id === i.Id) ?? -1;
        if (e < 0 || !this.Vbp?.[e]) return t;
        const s = this.Kbp,
            n = s.GetPivot();
        var h = s.GetLGUISpaceAbsolutePositionByPivot(new UE.Vector2D(0, 0)),
            r = s.GetLGUISpaceAbsolutePositionByPivot(new UE.Vector2D(1, 1)),
            e = this.Vbp[e].GetRootItem()
            .GetLGUISpaceCenterAbsolutePosition(),
            o = r.X - h.X,
            r = r.Y - h.Y;
        return Math.abs(o) < .001 || Math.abs(r) < .001 ? t : (t = new UE.Vector2D(QuestMultiLineUtils_1
            .QuestMultiLineUtils.ClampValue((e.X - h.X) / o, 0, 1), QuestMultiLineUtils_1
            .QuestMultiLineUtils.ClampValue((e.Y - h.Y) / r, 0, 1)), s.SetPivot(t), () => {
            this.Kbp === s && s.SetPivot(n)
        })
    }
    async PanMapToCenterOnComponentAsync(t, i = !0) {
        this.PanMapToCenterOnComponent(t, i), await new Promise(t => {
            TimerSystem_1.TimerSystem.Delay(() => {
                    t()
                }, Math.round(QuestMultiLineDefine_1.MAP_CENTER_ON_COMPONENT_DURATION *
                    QuestMultiLineDefine_1.MILLISECONDS_PER_SECOND), void 0,
                "QuestMultiLineMapPanel.PanMapToCenterOnComponentAsync")
        })
    }
    PlayAllComponentsAppearStart() {
        if (this.Vbp)
            for (const t of this.Vbp) t.PlayAppearAsync()
    }
    YX0(i) {
        if (this.Nbp && this.Vbp) {
            var t = this.Nbp.findIndex(t => t.Id === i);
            if (!(t < 0)) return this.Vbp[t]
        }
    }
    GetGuideComponentUiItem(i) {
        if (this.Nbp && this.Vbp) {
            var t = this.Nbp.findIndex(t => t.Id === i);
            if (!(t < 0)) return this.PanMapToCenterOnComponent(this.Nbp[t]), this.Vbp[t].GetRootItem()
        }
    }
    SetComponentFunction(t) {
        this.Gbp = t
    }
    SetComponentsClickable(t) {
        if (this.Vbp)
            for (const i of this.Vbp) i.SetClickable(t)
    }
    PanMapToCenterOnComponent(i, e = !0) {
        if (this.Kbp && UiLayer_1.UiLayer.UiRootItem) {
            var s = this.Nbp?.findIndex(t => t.Id === i.Id) ?? -1;
            if (!(s < 0) && this.Vbp?.[s]) {
                var s = this.Vbp[s].GetRootItem()
                    .GetLGUISpaceCenterAbsolutePosition(),
                    n = UiLayer_1.UiLayer.UiRootItem.GetLGUISpaceCenterAbsolutePosition(),
                    h = n.X - s.X,
                    n = n.Y - s.Y;
                if (0 != h || 0 != n) {
                    this.rwp();
                    s = this.Kbp.GetAnchorOffset();
                    let t = s.X + h,
                        i = s.Y + n;
                    e && (h = this.ewp, t = QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue(t, h.MinX, h
                        .MaxX), i = QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue(i, h.MinY, h
                        .MaxY)), s.X === t && s.Y === i || (this.Zbp ? (n = UE.LTweenBPLibrary.Vector2To(
                        GlobalData_1.GlobalData.World, this.Zbp, s, new UE.Vector2D(t, i),
                        QuestMultiLineDefine_1.MAP_CENTER_ON_COMPONENT_DURATION, 0, 5)) && (this.Jbp =
                        n) : this.Kbp.SetAnchorOffset(new UE.Vector2D(t, i)))
                }
            }
        }
    }
    TryClickComponentAtMousePosition() {
        if (this.Vbp && this.Nbp) {
            var t = Global_1.Global.CharacterController;
            if (t) {
                var i = (0, puerts_1.$ref)(0),
                    e = (0, puerts_1.$ref)(0);
                if (t.GetMousePosition(i, e)) {
                    var s = (0, puerts_1.$unref)(i),
                        n = (0, puerts_1.$unref)(e);
                    for (let t = this.Vbp.length - 1; 0 <= t; t--) {
                        var h = this.Vbp[t].GetRootItem();
                        if (h && h.IsUIActiveInHierarchy()) {
                            UE.LGUIBPLibrary.GetUIWorldPosForceUpdate(h);
                            var r = h.GetPositionInViewportWithPivot(!0, new UE.Vector2D(0, 0)),
                                h = h.GetPositionInViewportWithPivot(!0, new UE.Vector2D(1, 1)),
                                o = Math.min(r.X, h.X),
                                a = Math.max(r.X, h.X),
                                u = Math.min(r.Y, h.Y),
                                r = Math.max(r.Y, h.Y);
                            if (!(s < o || a < s || n < u || r < n)) {
                                h = this.Nbp[t];
                                if (h) return this.Obp(h), !0
                            }
                        }
                    }
                }
            }
        }
        return !1
    }
}
exports.QuestMultiLineMapPanel = QuestMultiLineMapPanel;
//# sourceMappingURL=QuestMultiLineMapPanel.js.map
