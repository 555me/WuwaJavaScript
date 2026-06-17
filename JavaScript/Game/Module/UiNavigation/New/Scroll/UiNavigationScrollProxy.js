"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationScrollProxy = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TsUiNavigationBehaviorListener_1 = require("../TsUiNavigationBehaviorListener"),
    ERRORTOLERANCE = .001;
class UiNavigationScrollProxy {
    constructor() {
        this.ScrollView = void 0, this.Listener = void 0, this.lXC = -1
    }
    RUf(t) {
        var i, r = this.Listener.RootUIComp.RelativeScale3D;
        let s = 2 * MathUtils_1.MathUtils.KindaSmallNumber;
        return t && 1 < r.Y ? (i = r.Y - 1, s += i * this.Listener.RootUIComp.Height / 2) : !t && 1 < r.X && (i = r
            .X - 1, s += i * this.Listener.RootUIComp.Width / 2), s
    }
    InitScrollView(t, i) {
        this.Listener = i, this.ScrollView = t.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent
            .StaticClass())
    }
    IsScrollViewActive() {
        return !!this.ScrollView && this.ScrollView.RootUIComp.IsUIActiveInHierarchy()
    }
    GetInturnAnimController() {
        if (this.ScrollView) return this.ScrollView.GetContent()
            ?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    get IsVertical() {
        return !!this.ScrollView && this.ScrollView.Vertical
    }
    HasNormalScrollView() {
        return !(!this.ScrollView || this.HasLoopScrollView() || this.HasMultiTemplateScrollView() || this
            .HasDynamicScrollView())
    }
    IsInNormalScrollDisplayByGridActor(t) {
        var i = (0, puerts_1.$ref)(3),
            r = (0, puerts_1.$ref)(3);
        return this.ScrollView.GetOutOfBottomBoundsType(t.GetUIItem(), i, r), this.ScrollView.Vertical ? 0 === (0,
            puerts_1.$unref)(i) : 0 === (0, puerts_1.$unref)(r)
    }
    BindScrollView(t) {
        (this.HasLoopScrollView() || this.HasMultiTemplateScrollView()) && this.ScrollView.BindParentUIItem(t)
    }
    UnBindScrollView(t) {
        (this.HasLoopScrollView() || this.HasMultiTemplateScrollView()) && this.ScrollView.IsValid() && this
            .ScrollView.UnBindParentUIItem(t)
    }
    HasLoopScrollView() {
        return !!this.ScrollView && this.ScrollView instanceof UE.UILoopScrollViewComponent
    }
    SetLoopScrollViewNavigationIndex(t) {
        this.HasLoopScrollView() && this.ScrollView.SetNavigationIndex(t)
    }
    GetLoopScrollViewNavigationIndex() {
        return this.HasLoopScrollView() ? this.ScrollView.NavigationIndex : -1
    }
    CheckLoopScrollChangeNavigation() {
        return !!this.ScrollView && !!this.ScrollView.IsChangeNavigation && (this.ScrollView
            .ResetIsChangeNavigation(), !0)
    }
    IsInLoopScrollDisplay(t) {
        var i;
        return !this.HasLoopScrollView() || -1 === (i = this.ScrollView)
            .NavigationIndex || i.NavigationIndex === t
    }
    IsInLoopScrollDisplayByGridActor(t) {
        if (!this.HasLoopScrollView()) return !0;
        var i = this.ScrollView,
            r = (0, puerts_1.$ref)(3),
            s = (0, puerts_1.$ref)(3),
            e = this.RUf(i.Vertical);
        let o = void 0;
        return o = t ? t.GetUIItem() : this.Listener.RootUIComp, i.GetOutOfBottomBoundsType(o, r, s, e), i
            .Vertical ? 0 === (0, puerts_1.$unref)(r) : 0 === (0, puerts_1.$unref)(s)
    }
    IsScrollDisplayByGridActor(t) {
        if (!this.ScrollView) return !0;
        var i = (0, puerts_1.$ref)(3),
            r = (0, puerts_1.$ref)(3),
            s = this.RUf(this.ScrollView.Vertical);
        let e = void 0;
        return e = t ? t.GetUIItem() : this.Listener.RootUIComp, this.ScrollView.GetOutOfBottomBoundsType(e, i, r,
            s), this.ScrollView.Vertical ? 0 === (0, puerts_1.$unref)(i) : 0 === (0, puerts_1.$unref)(r)
    }
    GetDynamicGridActor() {
        if (this.HasDynamicScrollView()) {
            var r = this.ScrollView?.GetContent();
            if (r) {
                let t = this.Listener.GetOwner(),
                    i = !1;
                for (; t && t.IsValid() && t !== r;) {
                    if (t.GetAttachParentActor() === r) {
                        i = !0;
                        break
                    }
                    t = t.GetAttachParentActor()
                }
                return i ? t : void 0
            }
        }
    }
    HasDynamicScrollView() {
        return !!this.ScrollView && this.ScrollView instanceof UE.UIDynScrollViewComponent
    }
    IsInDynScrollDisplay(t) {
        if (!this.HasDynamicScrollView()) return !0;
        var i = this.ScrollView,
            r = (0, puerts_1.$ref)(3),
            s = (0, puerts_1.$ref)(3),
            e = this.RUf(i.Vertical);
        let o = void 0;
        return o = t ? t.GetUIItem() : this.Listener.RootUIComp, i.GetOutOfBottomBoundsType(o, r, s, e), i
            .Vertical ? 0 === (0, puerts_1.$unref)(r) : 0 === (0, puerts_1.$unref)(s)
    }
    GetMultiTemplateScrollPositiveFind(t, i, r) {
        return !this.ScrollView || (this.ScrollView.Vertical ? 0 !== t.Z ? 0 < t.Z ? r < i : i < r : 0 < t.X ? i <
            r : r < i : 0 !== t.X ? 0 < t.X ? i < r : r < i : 0 < t.Z ? r < i : i < r)
    }
    IsNeedSlideToEdge(t, i, r, s) {
        return !(r || !(i < t && s.SlideToLeftOrTop) && !(t < i && s.SlideToRightOrDown))
    }
    IsNeedReturnBestPick(t, i) {
        var r, s, e = this.ScrollView;
        return !(e && (e.Horizontal && e.HorizontalScrollbarComp && 0 !== t.X ? (r = e.HorizontalScrollbarComp
                .Value, s = 0 < t.X, r < 1 - ERRORTOLERANCE && s && i?.SlideToRightOrDown || r >
                ERRORTOLERANCE && !s && i?.SlideToLeftOrTop) : e.Vertical && e.VerticalScrollbarComp &&
            0 !== t.Z && (r = e.VerticalScrollbarComp.Value, s = t.Z < 0, r < 1 - ERRORTOLERANCE && s && i
                ?.SlideToRightOrDown || r > ERRORTOLERANCE && !s && i?.SlideToLeftOrTop)))
    }
    SetScrollProgress(t) {
        this.ScrollView?.SetScrollProgress(t ? 0 : 1)
    }
    TryMultiTemplateScrollToGridIndex(t, i) {
        var r;
        this.ScrollView && (r = this.ScrollView, t < i ? r.TryScrollToGridIndex(i, !1) : r.TryScrollToGridIndex(i, !
            0))
    }
    HasMultiTemplateScrollView() {
        return !!this.ScrollView && this.ScrollView instanceof UE.UIMultiTemplateScrollViewComponent
    }
    RecordFocusListenerIndexInMultiTemplateScrollView() {
        var t;
        this.HasMultiTemplateScrollView() && (t = this.ScrollView, this.lXC = t.GetGridIndexByChildComponent(this
            .Listener.GetSelectableComponent()))
    }
    GetCurrentFocusListenerInMultiTemplateScrollView() {
        return this.HasMultiTemplateScrollView() && -1 !== this.lXC && this.ScrollView
            .GetNavigationComponentByGridIndex(this.lXC)
            ?.GetOwner()
            ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.TsUiNavigationBehaviorListener.StaticClass()) ||
            this.Listener
    }
}
exports.UiNavigationScrollProxy = UiNavigationScrollProxy;
//# sourceMappingURL=UiNavigationScrollProxy.js.map
