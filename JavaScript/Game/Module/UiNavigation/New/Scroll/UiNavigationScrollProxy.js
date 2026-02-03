"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationScrollProxy = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
class UiNavigationScrollProxy {
    constructor() {
        this.ScrollView = void 0, this.RootUiComp = void 0
    }
    wUf(t) {
        var i, r = this.RootUiComp.RelativeScale3D;
        let s = 2 * MathUtils_1.MathUtils.KindaSmallNumber;
        return t && 1 < r.Y ? (i = r.Y - 1, s += i * this.RootUiComp.Height / 2) : !t && 1 < r.X && (i = r.X - 1, s += i * this.RootUiComp.Width / 2), s
    }
    InitScrollView(t, i) {
        this.RootUiComp = i, this.ScrollView = t.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass())
    }
    IsScrollViewActive() {
        return !!this.ScrollView && this.ScrollView.RootUIComp.IsUIActiveInHierarchy()
    }
    GetInturnAnimController() {
        if (this.ScrollView) return this.ScrollView.GetContent()?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    get IsVertical() {
        return !!this.ScrollView && this.ScrollView.Vertical
    }
    HasNormalScrollView() {
        return !(!this.ScrollView || this.HasLoopScrollView() || this.HasMultiTemplateScrollView() || this.HasDynamicScrollView())
    }
    IsInNormalScrollDisplayByGridActor(t) {
        var i = (0, puerts_1.$ref)(3),
            r = (0, puerts_1.$ref)(3);
        return this.ScrollView.GetOutOfBottomBoundsType(t.GetUIItem(), i, r), this.ScrollView.Vertical ? 0 === (0, puerts_1.$unref)(i) : 0 === (0, puerts_1.$unref)(r)
    }
    BindScrollView(t) {
        (this.HasLoopScrollView() || this.HasMultiTemplateScrollView()) && this.ScrollView.BindParentUIItem(t)
    }
    UnBindScrollView(t) {
        (this.HasLoopScrollView() || this.HasMultiTemplateScrollView()) && this.ScrollView.IsValid() && this.ScrollView.UnBindParentUIItem(t)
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
        return !!this.ScrollView && !!this.ScrollView.IsChangeNavigation && (this.ScrollView.ResetIsChangeNavigation(), !0)
    }
    IsInLoopScrollDisplay(t) {
        var i;
        return !this.HasLoopScrollView() || -1 === (i = this.ScrollView).NavigationIndex || i.NavigationIndex === t
    }
    IsInLoopScrollDisplayByGridActor(t) {
        if (!this.HasLoopScrollView()) return !0;
        var i = this.ScrollView,
            r = (0, puerts_1.$ref)(3),
            s = (0, puerts_1.$ref)(3),
            e = this.wUf(i.Vertical);
        let o = void 0;
        return o = t ? t.GetUIItem() : this.RootUiComp, i.GetOutOfBottomBoundsType(o, r, s, e), i.Vertical ? 0 === (0, puerts_1.$unref)(r) : 0 === (0, puerts_1.$unref)(s)
    }
    IsScrollDisplayByGridActor(t) {
        if (!this.ScrollView) return !0;
        var i = (0, puerts_1.$ref)(3),
            r = (0, puerts_1.$ref)(3),
            s = this.wUf(this.ScrollView.Vertical);
        let e = void 0;
        return e = t ? t.GetUIItem() : this.RootUiComp, this.ScrollView.GetOutOfBottomBoundsType(e, i, r, s), this.ScrollView.Vertical ? 0 === (0, puerts_1.$unref)(i) : 0 === (0, puerts_1.$unref)(r)
    }
    GetDynamicGridActor() {
        if (this.HasDynamicScrollView()) {
            var r = this.ScrollView?.GetContent();
            if (r) {
                let t = this.RootUiComp.GetOwner(),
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
            e = this.wUf(i.Vertical);
        let o = void 0;
        return o = t ? t.GetUIItem() : this.RootUiComp, i.GetOutOfBottomBoundsType(o, r, s, e), i.Vertical ? 0 === (0, puerts_1.$unref)(r) : 0 === (0, puerts_1.$unref)(s)
    }
    GetMultiTemplateScrollPositiveFind(t, i, r) {
        return !this.ScrollView || (this.ScrollView.Vertical ? 0 !== t.Z ? 0 < t.Z ? r < i : i < r : 0 < t.X ? i < r : r < i : 0 !== t.X ? 0 < t.X ? i < r : r < i : 0 < t.Z ? r < i : i < r)
    }
    TryMultiTemplateScrollToGridIndex(t, i) {
        var r;
        this.ScrollView && (r = this.ScrollView, t < i ? r.TryScrollToGridIndex(i, !1) : r.TryScrollToGridIndex(i, !0))
    }
    HasMultiTemplateScrollView() {
        return !!this.ScrollView && this.ScrollView instanceof UE.UIMultiTemplateScrollViewComponent
    }
}
exports.UiNavigationScrollProxy = UiNavigationScrollProxy;
//# sourceMappingURL=UiNavigationScrollProxy.js.map