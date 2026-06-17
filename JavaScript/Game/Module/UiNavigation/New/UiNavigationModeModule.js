"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationModeModule = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    NavigationDynamicScrollViewFindContext_1 = require("./DynScrollView/NavigationDynamicScrollViewFindContext"),
    FindOppositeNavigationResult_1 = require("./FindOppositeNavigationResult"),
    ERRORTOLERANCE = 1e-4;
class UiNavigationModeModule {
    constructor(i) {
        this.Nxo = void 0, this.PBo = MathUtils_1.MathUtils.SmallNumber, this.r2d = MathUtils_1.MathUtils
            .KindaSmallNumber, this.fgt = 0, this.Nxo = i, this.PBo = i.NavigateTolerance, this.r2d = i
            .NavigateToleranceReverse
    }
    static xBo(i, t, e) {
        var o = e.GetRootComponent()
            .GetLocalSpaceCenter(),
            a = e.GetRootComponent()
            .GetLocalSpaceLeftBottomPoint(),
            e = e.GetRootComponent()
            .GetLocalSpaceRightTopPoint();
        if (t) {
            t = o.X - i.X;
            if (t < a.X || t > e.X) return !1
        } else {
            t = o.Y - i.Z;
            if (t < a.Y || t > e.Y) return !1
        }
        return !0
    }
    static wBo(i, t) {
        return Math.abs(i - t) < MathUtils_1.MathUtils.KindaSmallNumber && (UiNavigationModeModule.BBo.X < 0 || 0 <
            UiNavigationModeModule.BBo.Z) || t - i >= MathUtils_1.MathUtils.KindaSmallNumber
    }
    static kRc(i, t, e) {
        return 4 === e && i !== t.ScrollProxy?.ScrollView
    }
    static FindDynamicScrollViewNavigationComponent(i) {
        var t, e;
        if (0 === i.NextType) return e = i.GroupConfig, t = i.ScrollView, e = e.GetOppositeListenerListByListener(t
                .GetOwner(), void 0), a = i.IsScrollToEdge ? i.LastListenerPosition : UiNavigationModeModule
            .qBo(i.LastListener), UiNavigationModeModule.FindOppositeNavigationComponent(a, e, i.WrapMode, i
                .PriorityMode, i.IsVertical, i.NavigateTolerance, i.NavigateToleranceReverse, i
                .VerticalScrollValue, i.HorizontalScrollValue, t, i.GroupConfig, i.NegativeDirection);
        if (!i.NeedWaitScroll) {
            var o = UiNavigationModeModule.uZd(i.LastListener),
                a = i.IsScrollToEdge ? -1 : o.indexOf(i.LastListener);
            if (1 === i.NextType) {
                var r = -1 === a ? 0 : a + 1;
                for (let i = r; i < o.length; ++i) {
                    var n = o[i];
                    if (n.IsCanFocus()) return n
                }
                for (let i = 0; i < r; ++i) {
                    var s = o[i];
                    if (s.IsCanFocus()) return s
                }
            } else {
                var d = -1 === a ? o.length - 1 : a - 1;
                for (let i = d; 0 <= i; --i) {
                    var v = o[i];
                    if (v.IsCanFocus()) return v
                }
                for (let i = o.length - 1; i > d; --i) {
                    var M = o[i];
                    if (M.IsCanFocus()) return M
                }
            }
        }
    }
    static FindOppositeNavigationComponent(e, o, i, a, r, n, s, t, d, v, M, l = !1) {
        let h = 0,
            u = Number.MAX_VALUE,
            N = Number.MAX_VALUE,
            g = !1,
            U = void 0,
            _ = 0,
            c = Number.MAX_VALUE,
            f = Number.MIN_VALUE,
            p = void 0;
        var C = Vector_1.Vector.Create(),
            m = Vector_1.Vector.Create();
        for (let i = 0, t = o.length; i < t; ++i) {
            var R = o[i];
            if (R.GetNavigationComponent()
                .CheckFindOpposite() && !this.kRc(v, R, a)) {
                this.qBo(R)
                    .Subtraction(e, C);
                var E = C.Size(),
                    F = (m.DeepCopy(C), m.Normalize(), Vector_1.Vector.DotProduct(UiNavigationModeModule.BBo, m));
                if (!MathUtils_1.MathUtils.IsNearlyEqual(F, 0, MathUtils_1.MathUtils.KindaSmallNumber)) {
                    var O, V, y = r ? Math.abs(C.Z) : Math.abs(C.X);
                    if (0 < F) {
                        var L = MathUtils_1.MathUtils.IsNearlyEqual(F, 1, n),
                            b = MathUtils_1.MathUtils.IsNearlyEqual(h, 1, n);
                        let i = !1,
                            t = !1;
                        switch (a) {
                            case 1:
                                L && E < u && (i = !0);
                                break;
                            case 0:
                            case 4:
                                (t = this.xBo(C, r, R)) && g ? MathUtils_1.MathUtils.IsNearlyEqual(y, N, 1) ? this
                                    .wBo(E, u) && (i = !0) : y < N && (i = !0) : this.wBo(E, u) && (i = !0);
                                break;
                            case 2:
                                L ? (!b || E < u) && (i = !0) : !b && E < u && (i = !0);
                                break;
                            case 3:
                                L && (!b || F > h) && (i = !0)
                        }
                        i && (h = F, u = E, U = R, N = y, g = t)
                    } else {
                        let i = !1;
                        4 === a ? MathUtils_1.MathUtils.IsNearlyEqual(y, f, 1) ? E < c && (i = !0) : y > f && (i = !
                            0) : (V = MathUtils_1.MathUtils.IsNearlyEqual(F, -1, s), O = MathUtils_1.MathUtils
                            .IsNearlyEqual(_, -1, s), V ? (!O || E > c) && (i = !0) : !O && (!(V = MathUtils_1
                                .MathUtils.IsNearlyEqual(F, _)) && F < _ || V && E > c) && (i = !0)), i && (_ =
                            F, f = y, c = E, p = R)
                    }
                }
            }
        }
        return l && p ? (UiNavigationModeModule.FindOppositeNavigationResult.IsOppositeNavigationPositive = !1, p) :
            MathUtils_1.MathUtils.IsNearlyEqual(h, 0) ? (!(v instanceof UE.UIDynScrollViewComponent) || v
                .IsAllItemDisplayed()) && 1 === i && this.nvc(t, d, p, v, M) ? (UiNavigationModeModule
                .FindOppositeNavigationResult.IsOppositeNavigationPositive = !1, p) : void 0 : (
                UiNavigationModeModule.FindOppositeNavigationResult.IsOppositeNavigationPositive = !0, U)
    }
    static nvc(i, t, e, o, a) {
        return !e?.ScrollProxy?.ScrollView || !o || !(!o.CheckContentUnderSize() && (o.Horizontal && 0 !==
            UiNavigationModeModule.BBo.X ? (e = t, t = 0 < UiNavigationModeModule.BBo.X, e < 1 -
                ERRORTOLERANCE && t && a?.SlideToRightOrDown || e > ERRORTOLERANCE && !t && a
                ?.SlideToLeftOrTop) : o.Vertical && 0 !== UiNavigationModeModule.BBo.Z && (e = i, t =
                UiNavigationModeModule.BBo.Z < 0, e < 1 - ERRORTOLERANCE && t && a?.SlideToRightOrDown ||
                e > ERRORTOLERANCE && !t && a?.SlideToLeftOrTop)))
    }
    LUf(i, t, e) {
        return this.Nxo.GetNavigationComponent()
            .FindMultiTemplateScrollViewNavigationComponent(UiNavigationModeModule.BBo.ToUeVectorOld(), i, t, this
                .fgt, this.PBo, this.r2d)
    }
    PUf(i, t, e) {
        let o = this.Nxo.GetNavigationComponent()
            .FindLoopScrollViewNavigationComponent(UiNavigationModeModule.BBo.ToUeVectorOld(), i);
        var a, r, n, s;
        return o || (a = this.Nxo.GetNavigationGroup(), r = this.Nxo.ScrollProxy?.ScrollView, s = this.Nxo
            .ScrollViewActor, n = this.Nxo.LayoutActor, s = a.GetOppositeListenerListByListener(s, n)
            .filter(i => i !== this.Nxo), n = UiNavigationModeModule.qBo(this.Nxo), n = UiNavigationModeModule
            .FindOppositeNavigationComponent(n, s, i, t, e, this.PBo, this.r2d, r?.Progress.Y ?? 0, r?.Progress
                .X ?? 0, r, a), s = this.Nxo.PanelConfig?.HandleAfterFindOpposite(this.fgt, this.Nxo, n,
                UiNavigationModeModule.FindOppositeNavigationResult.IsOppositeNavigationPositive), o = s
            ?.GetSelectableComponent(), !n && this.Nxo.HasDynamicScrollView() && this.Vud(e, i, t, a, 0)), o
    }
    GBo(i, t, e) {
        return this.Nxo.HasMultiTemplateScrollView() ? this.LUf(i, t, e) : this.PUf(i, t, e)
    }
    qgm(i, t, e) {
        var o, a = i.TotalItemNum,
            r = i.GetStartItemIndex(),
            n = i.GetEndItemIndex();
        let s = -1,
            d = !1,
            v = !1,
            M = !1;
        return n === a - 1 && e ? (o = i.IsItemInViewportEdgeByIndex(a - 1), t.SlideToRightOrDown && !o ? s = a -
            1 : (s = 0, M = !0, v = !0)) : 0 !== r || e ? (d = !0, s = e ? n + 1 : r - 1, v = !e) : (o = i
            .IsItemInViewportEdgeByIndex(0), t.SlideToLeftOrTop && !o ? s = 0 : (s = a - 1, M = !0, v = !1)), {
            NeedScrollToIndex: s,
            NeedScrollNext: d,
            IsReversed: v,
            IsNegativeDirection: M
        }
    }
    Vud(i, t, e, o, a) {
        var r, n, s, d, v;
        !this.Nxo.HasDynamicScrollView() || (r = this.Nxo.ScrollProxy?.ScrollView) && i !== r.Vertical && 0 === t ||
            r.IsAllItemDisplayed() || (n = r.TotalItemNum, s = i ? UiNavigationModeModule.BBo.Z < 0 : 0 <
                UiNavigationModeModule.BBo.X, s = this.qgm(r, o, s), v = UiNavigationModeModule.qBo(this.Nxo), (d =
                    new NavigationDynamicScrollViewFindContext_1.NavigationDynamicScrollViewFindContext)
                .LastListenerPosition = v, d.WrapMode = t, d.IsVertical = i, d.PriorityMode = e, d.ScrollView = r, d
                .GroupConfig = o, d.NavigateTolerance = this.PBo, d.NavigateToleranceReverse = this.r2d, d
                .NegativeDirection = s.IsNegativeDirection, d.Reversed = s.IsReversed, d.LastListener = this.Nxo, d
                .NextType = a, d.NeedWaitScroll = s.NeedScrollNext, d.IsScrollToEdge = 0 === s.NeedScrollToIndex ||
                s.NeedScrollToIndex === n - 1, d.VerticalScrollValue = r.VerticalScrollbarComp?.Value ?? 0, d
                .HorizontalScrollValue = r.HorizontalScrollbarComp?.Value ?? 0, i !== r.Vertical && !s
                .IsNegativeDirection || this.Nxo.PanelConfig?.MarkToFindDynamicGrid(d), v = i ? this.Nxo.RootUIComp
                .Height : this.Nxo.RootUIComp.Width, r.ScrollToItemIndexForNavigation(s.NeedScrollToIndex, s
                    .IsReversed, v))
    }
    static uZd(i) {
        return i.HasDynamicScrollView() ? ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .GetDynamicScrollListenerListByListener(i) : i.GetNavigationGroup()
            .ListenerList
    }
    NBo(i, t, e) {
        if (this.Nxo.HasMultiTemplateScrollView()) return UiNavigationModeModule.BBo.Set(1, 0, 0), this.Nxo
            .GetNavigationComponent()
            .FindMultiTemplateScrollViewNavigationComponent(UiNavigationModeModule.BBo.ToUeVectorOld(), 2, e,
                this.fgt, this.PBo, this.r2d);
        if (this.Nxo.HasLoopScrollView()) {
            UiNavigationModeModule.BBo.Set(1, 0, 0);
            var o = this.Nxo.ScrollProxy.ScrollView.FindNavigationComponent(this.Nxo.GetSelectableComponent(),
                UiNavigationModeModule.BBo.ToUeVectorOld(), 2);
            if (o) return o
        }
        var a = UiNavigationModeModule.uZd(this.Nxo),
            r = a.length;
        if (r <= 0) return this.Nxo.GetSelectableComponent();
        var n = a.indexOf(this.Nxo);
        if (-1 !== n) {
            for (let i = n + 1; i < r; i++) {
                var s = a[i];
                if (s.IsCanFocus()) return UiNavigationModeModule.FindOppositeNavigationResult
                    .IsOppositeNavigationPositive = !0, s.GetSelectableComponent()
            }
            if (this.Nxo?.HasDynamicScrollView())
                if (!(this.Nxo.ScrollProxy?.ScrollView)
                    .IsAllItemDisplayed()) return UiNavigationModeModule.FindOppositeNavigationResult
                    .IsOppositeNavigationPositive = !1, void this.Vud(i, t, e, this.Nxo.GetNavigationGroup(), 1);
            for (let i = 0; i < n; i++) {
                var d = a[i];
                if (d.IsCanFocus()) return UiNavigationModeModule.FindOppositeNavigationResult
                    .IsOppositeNavigationPositive = !1, d.GetSelectableComponent()
            }
        }
    }
    OBo(i, t, e) {
        if (this.Nxo.HasMultiTemplateScrollView()) return UiNavigationModeModule.BBo.Set(-1, 0, 0), this.Nxo
            .GetNavigationComponent()
            .FindMultiTemplateScrollViewNavigationComponent(UiNavigationModeModule.BBo.ToUeVectorOld(), 2, e,
                this.fgt, this.PBo, this.r2d);
        if (this.Nxo.HasLoopScrollView()) {
            UiNavigationModeModule.BBo.Set(-1, 0, 0);
            var o = this.Nxo.ScrollProxy.ScrollView.FindNavigationComponent(this.Nxo.GetSelectableComponent(),
                UiNavigationModeModule.BBo.ToUeVectorOld(), 2);
            if (o) return o
        }
        var a = UiNavigationModeModule.uZd(this.Nxo),
            o = a.length;
        if (o <= 0) return this.Nxo.GetSelectableComponent();
        var r = a.indexOf(this.Nxo);
        if (-1 !== r) {
            for (let i = r - 1; 0 <= i; i--) {
                var n = a[i];
                if (n.IsCanFocus()) return UiNavigationModeModule.FindOppositeNavigationResult
                    .IsOppositeNavigationPositive = !0, n.GetSelectableComponent()
            }
            if (this.Nxo?.HasDynamicScrollView())
                if (!(this.Nxo.ScrollProxy?.ScrollView)
                    .IsAllItemDisplayed()) return UiNavigationModeModule.FindOppositeNavigationResult
                    .IsOppositeNavigationPositive = !1, void this.Vud(i, t, e, this.Nxo.GetNavigationGroup(), 2);
            for (let i = o - 1; i > r; i--) {
                var s = a[i];
                if (s.IsCanFocus()) return UiNavigationModeModule.FindOppositeNavigationResult
                    .IsOppositeNavigationPositive = !1, s.GetSelectableComponent()
            }
        }
    }
    kBo(i) {
        if (Math.abs(UiNavigationModeModule.BBo.X) >= Math.abs(UiNavigationModeModule.BBo.Z)) switch (i
            .HorizontalWrapMode) {
            case 2:
                return 0 < UiNavigationModeModule.BBo.X ? this.NBo(!1, i.HorizontalWrapMode, i
                    .HorizontalPriorityMode) : this.OBo(!1, i.HorizontalWrapMode, i.HorizontalPriorityMode);
            case 0:
            case 1:
                return UiNavigationModeModule.BBo.Set(Math.sign(UiNavigationModeModule.BBo.X), 0, 0), this.GBo(i
                    .HorizontalWrapMode, i.HorizontalPriorityMode, !1);
            default:
                return
        } else switch (i.VerticalWrapMode) {
            case 2:
                return UiNavigationModeModule.BBo.Z < 0 ? this.NBo(!0, i.VerticalWrapMode, i
                    .VerticalPriorityMode) : this.OBo(!0, i.VerticalWrapMode, i.VerticalPriorityMode);
            case 0:
            case 1:
                return UiNavigationModeModule.BBo.Set(0, 0, Math.sign(UiNavigationModeModule.BBo.Z)), this
                    .GBo(i.VerticalWrapMode, i.VerticalPriorityMode, !0);
            default:
                return
        }
    }
    FBo(i) {
        return 3 === i ? this.Nxo.NavigationMode.TopActor : 4 === i ? this.Nxo.NavigationMode.DownActor : 1 === i ?
            this.Nxo.NavigationMode.LeftActor : 2 === i ? this.Nxo.NavigationMode.RightActor : void 0
    }
    VBo(i) {
        return 3 === i ? this.Nxo.NavigationMode.TopMode : 4 === i ? this.Nxo.NavigationMode.DownMode : 1 === i ?
            this.Nxo.NavigationMode.LeftMode : 2 === i ? this.Nxo.NavigationMode.RightMode : void 0
    }
    HBo(i) {
        var t;
        3 === (this.fgt = i) && (t = this.Nxo.GetRootComponent()
            .D_GetRightVector(), UiNavigationModeModule.BBo.Set(t.X, t.Y, t.Z)), 4 === i && (t = this.Nxo
            .GetRootComponent()
            .D_GetRightVector(), UiNavigationModeModule.BBo.Set(-t.X, -t.Y, -t.Z)), 1 === i && (t = this.Nxo
            .GetRootComponent()
            .D_GetForwardVector(), UiNavigationModeModule.BBo.Set(-t.X, -t.Y, -t.Z)), 2 === i && (t = this.Nxo
            .GetRootComponent()
            .D_GetForwardVector(), UiNavigationModeModule.BBo.Set(t.X, t.Y, t.Z))
    }
    jBo() {
        var i = this.Nxo.RootUIComp;
        if (i) {
            var t = i.GetRenderCanvas();
            if (void 0 !== t && void 0 !== t.GetRootCanvas()) return i.IsScreenSpaceOverlayUI() ? (t = i
                .GetRootCanvas()
                .GetOwner()
                .RootComponent, this.WBo(t)) : this.WBo(void 0)
        }
    }
    WBo(i) {
        UiNavigationModeModule.BBo.Normalize(0);
        var t = this.Nxo.GetNavigationGroup();
        if (t) return this.kBo(t);
        var e = UiNavigationModeModule.qBo(this.Nxo);
        let o = Number.MIN_VALUE,
            a = this.Nxo.GetSelectableComponent();
        var r = UE.LGUIBPLibrary.GetComponentsInChildren(i.GetOwner(), UE.TsUiNavigationBehaviorListener_C
            .StaticClass(), !1);
        for (let i = 0, t = r.Num(); i < t; ++i) {
            var n, s, d = r.Get(i);
            d.GroupName === this.Nxo.GroupName && d.IsCanFocus() && ((n = UiNavigationModeModule.qBo(d))
                .Subtraction(e, n), (s = Vector_1.Vector.DotProduct(UiNavigationModeModule.BBo, n)) <= .1 || (
                    s = s / n.SizeSquared()) > o && (o = s, a = d.GetSelectableComponent()))
        }
        return a
    }
    static qBo(i) {
        var t = i.GetRootComponent()
            .GetLocalSpaceCenter(),
            t = Vector_1.Vector.Create(t.X, t.Y, 0);
        return Transform_1.Transform.Create(i.GetRootSceneComponent()
                .D_K2_GetComponentToWorld())
            .TransformPosition(t, t), t
    }
    FindActorByDirection(i, t = !0) {
        var e, o = this.VBo(i);
        return 2 === o ? (e = this.Nxo.RootUIComp, t && !e.IsUIActiveInHierarchy() ? void(Log_1.Log.CheckError() &&
                Log_1.Log.Error("UiNavigation", 10, "当前选中的导航监听组件按钮不可视", ["DisplayName", e.displayName])) : (t =
                this.FBo(i)
                .GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass())) && !t.IsCanFocus() ? t
            .ModeModule?.FindActorByDirection(i, !1) : t.GetBehaviorComponent()
            .GetRootSceneComponent()) : 1 === o ? (this.HBo(i), this.jBo()
            ?.GetRootSceneComponent()) : void 0
    }
}(exports.UiNavigationModeModule = UiNavigationModeModule)
.BBo = Vector_1.Vector.Create(), UiNavigationModeModule.FindOppositeNavigationResult =
    new FindOppositeNavigationResult_1.FindOppositeNavigationResult;
//# sourceMappingURL=UiNavigationModeModule.js.map
