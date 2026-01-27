"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NavigationSelectableBase = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    FindMultiTemplateNavigationListener_1 = require("../FindAction/FindMultiTemplateNavigationListener"),
    TsUiNavigationBehaviorListener_1 = require("../TsUiNavigationBehaviorListener"),
    UiNavigationGlobalData_1 = require("../UiNavigationGlobalData");
class NavigationSelectableBase {
    constructor(t, i, e) {
        this.IsInteractive = !0, this.Selectable = void 0, this.Listener = void 0, this.PanelHandle = void 0, this.E9 = "Button", this.ParamList = [], this.Selectable = t, this.E9 = i, this.ParamList = e
    }
    Init() {
        this.OnInit()
    }
    Start() {
        this.OnStart()
    }
    Clear() {
        this.OnClear()
    }
    CanFocus() {
        return !!this.IsInteractive && !!this.Selectable.IsValid() && !!this.Selectable.RootUIComp.IsUIActiveInHierarchy()
    }
    CanFocusInScrollOrLayout() {
        return this.OnCanFocusInScrollOrLayout()
    }
    IsActive() {
        return !!this.IsInteractive && !!this.Selectable.IsValid() && !!this.Selectable.RootUIComp.IsUIActiveInHierarchy()
    }
    SetIsInteractive(t) {
        this.IsInteractive = t
    }
    GetSelectable() {
        return this.Selectable
    }
    SetListener(t) {
        this.Listener = t
    }
    SetPanelHandle(t) {
        this.PanelHandle = t
    }
    GetTipsTextId() {
        return this.OnGetTipsTextId()
    }
    CheckFindNavigationBefore() {
        return !UiLayer_1.UiLayer.IsInMask() && this.OnCheckFindNavigationBefore()
    }
    CheckFindOpposite() {
        return !!this.Listener.IsCanFocus() && this.OnCheckFindOpposite()
    }
    CheckFindNavigationAfter(t) {
        return this.OnCheckFindNavigationAfter(t)
    }
    HandlePointerEnter(t) {
        return !!this.IsAllowNavigationByGroup() && !!this.IsAllowNavigationBySelfParam(t) && !!this.cBo() && this.OnHandlePointerEnter(t)
    }
    HandlePointerSelect(t) {
        return !!this.cBo() && this.OnHandlePointerSelect(t)
    }
    IsIgnoreScrollOrLayoutCheckInSwitchGroup() {
        return this.OnIsIgnoreScrollOrLayoutCheck()
    }
    FindLoopScrollViewNavigationComponent(t, i) {
        return this.OnFindLoopScrollViewNavigationComponent(t, i)
    }
    FindMultiTemplateScrollViewNavigationComponent(t, i, e, r, n, s) {
        t = this.OnFindMultiTemplateScrollViewNavigationComponent(t, i, e, n, s), i = t[0]?.GetOwner()?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass()), e = this.Listener.PanelConfig?.HandleAfterFindOpposite(r, this.Listener, i, t[1]), -1 === t[2] || e || ((n = new FindMultiTemplateNavigationListener_1.FindMultiTemplateNavigationListener).PanelConfig = this.Listener.PanelConfig, n.AddParam([this.Listener, t[2]]), this.Listener.PanelConfig?.SetFindNavigationAction(n), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()), s = e?.GetSelectableComponent();
        return s
    }
    MultiTemplateScrollViewScrollToIndex(t, i) {
        this.Listener.ScrollProxy.ScrollView.TryScrollToGridIndex(t, i)
    }
    NotifyFocusListener(t) {
        this.OnNotifyFocusListener(t)
    }
    IsAllowNavigationByGroup() {
        var t;
        return !StringUtils_1.StringUtils.IsEmpty(this.Listener.GroupName) && !!(t = this.Listener.PanelConfig.GetNavigationGroup(this.Listener.GroupName)) && 0 === t.GroupType
    }
    OnGetTipsTextId() {
        return this.Listener.HotKeyTipsTextIdMap.Get(1)
    }
    OnCheckFindNavigationBefore() {
        return !0
    }
    OnCheckFindOpposite() {
        return !0
    }
    OnCheckFindNavigationAfter(t) {
        return !0
    }
    IsAllowNavigationBySelfParam(t) {
        return !0
    }
    OnCanFocusInScrollOrLayout() {
        return !!this.IsInteractive && !!this.Selectable.RootUIComp.IsUIActiveInHierarchy()
    }
    OnHandlePointerEnter(t) {
        return !0
    }
    OnIsIgnoreScrollOrLayoutCheck() {
        return !1
    }
    OnFindLoopScrollViewNavigationComponent(e, r) {
        let n = void 0;
        if (this.Listener.HasLoopScrollView()) {
            let t = 0,
                i = this.Listener;
            for (; t < 20 && void 0 !== (n = this.Listener.ScrollProxy.ScrollView.FindNavigationComponent(i.GetSelectableComponent(), e, r)) && (i = n?.GetOwner()?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass()), t++, !i?.IsCanFocus()););
        }
        return n
    }
    OnFindMultiTemplateScrollViewNavigationComponent(t, i, e, r, n) {
        let s = void 0,
            o = !0,
            a = -1;
        var h, l;
        return this.Listener.HasMultiTemplateScrollView() && (l = (h = this.Listener.ScrollProxy.ScrollView).GetGridIndexByChildComponent(this.Listener.GetSelectableComponent()), -1 !== (a = h.FindNavigationIndex(this.Listener.GetSelectableComponent(), t, i, e, r, n))) && (s = h.IsInDisplayRange(a) ? h.GetNavigationComponentByGridIndex(a) : void 0, o = this.Listener.ScrollProxy.GetMultiTemplateScrollPositiveFind(t, l, a), this.Listener.ScrollProxy.TryMultiTemplateScrollToGridIndex(l, a)), [s, o, a]
    }
    cBo() {
        var t, i;
        return !(!this.Listener.PanelConfig || !UiNavigationGlobalData_1.UiNavigationGlobalData.IsAllowCrossNavigationGroup && (t = this.Listener.PanelConfig.GetFocusListener()) && (!(i = this.Listener.PanelConfig.GetNavigationGroup(t.GroupName)) || i.GroupName !== this.Listener.GroupName || !i.AllowNavigationInSelfDynamic && (void 0 === this.Listener.ScrollViewActor && void 0 === t.ScrollViewActor && void 0 === this.Listener.LayoutActor && void 0 === t.LayoutActor || this.Listener.ScrollViewActor !== t.ScrollViewActor || this.Listener.LayoutActor !== t.LayoutActor)))
    }
    OnNotifyFocusListener(t) {}
    OnInit() {}
    OnStart() {}
    OnClear() {}
    GetType() {
        return this.E9
    }
}
exports.NavigationSelectableBase = NavigationSelectableBase;
//# sourceMappingURL=NavigationSelectableBase.js.map