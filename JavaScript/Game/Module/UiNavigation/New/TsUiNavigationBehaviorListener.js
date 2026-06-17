"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsUiNavigationBehaviorListener = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../../GlobalData"),
    UiNavigationScrollProxy_1 = require("./Scroll/UiNavigationScrollProxy"),
    NavigationSelectableCreator_1 = require("./Selectable/NavigationSelectableCreator"),
    UiNavigationCursorModule_1 = require("./UiNavigationCursorModule"),
    UiNavigationGlobalData_1 = require("./UiNavigationGlobalData"),
    UiNavigationLogic_1 = require("./UiNavigationLogic"),
    UiNavigationModeModule_1 = require("./UiNavigationModeModule"),
    UiNavigationViewManager_1 = require("./UiNavigationViewManager");
class TsUiNavigationBehaviorListener extends UE.UINavigationBehaviour {
    constructor() {
        super(...arguments), this.GroupName = "", this.TagArray = void 0, this.ExitTagPriority = 0, this
            .ShieldHotKeyIndexArray = void 0, this.ScrollViewActor = void 0, this.GridBaseActor = void 0, this
            .LayoutActor = void 0, this.HotKeyTipsTextIdMap = void 0, this.ClickPivot = new UE.Vector2D(.5, .5),
            this.InsideGroupActor = void 0, this.InsideActorMap = void 0, this.ScrollbarIndex = 0, this
            .InteractiveTag = "", this.InteractiveParam = void 0, this.DynamicTag = "", this.OpenAdsorbed = !1,
            this.AdsorbedDistance = 0, this.AdsorbedPivot = new UE.Vector2D(.5, .5), this.IsUseDrag = !1, this
            .IsUsePool = !1, this.NavigateTolerance = 0, this.NavigateToleranceReverse = 0, this.ScrollProxy =
            void 0, this.LayoutBase = void 0, this.TextChangeComponent = void 0, this.PanelConfig = void 0, this
            .InNavigation = !1, this.ChildTagMap = void 0, this.NavigationComponent = void 0, this
            .IsAwakeCalled = !1, this.IsStartCalled = !1, this.IsInitLayout = !1, this.IsFocusScrollbar = !1,
            this.AnimController = void 0, this.IsInitAnimController = !1, this.DynamicGridActor = void 0, this
            .InstanceId = 0, this.NavigationMode = void 0, this.ModeModule = void 0, this.Cursor = void 0, this
            .CursorModule = void 0
    }
    Constructor() {
        this.ScrollProxy = void 0, this.LayoutBase = void 0, this.TextChangeComponent = void 0, this
            .PanelConfig = void 0, this.InNavigation = !1, this.ChildTagMap = void 0, this.NavigationComponent =
            void 0, this.IsAwakeCalled = !1, this.IsStartCalled = !1, this.IsInitLayout = !1, this
            .IsFocusScrollbar = !1, this.AnimController = void 0, this.IsInitAnimController = !1, this
            .DynamicGridActor = void 0, this.InstanceId = 0, this.ModeModule = void 0, this.CursorModule =
            void 0
    }
    AwakeBP() {
        GlobalData_1.GlobalData.GameInstance && (this.InstanceId = UiNavigationGlobalData_1
            .UiNavigationGlobalData.GetListenerInstanceId(), this.AwakeInit())
    }
    StartBP() {
        GlobalData_1.GlobalData.GameInstance && this.StartInit()
    }
    OnNotifyNavigationEnterBP(i) {
        !GlobalData_1.GlobalData.GameInstance || StringUtils_1.StringUtils.IsBlank(this.GroupName) || this
            .PanelConfig?.IsAllowNavigate() && this.GetNavigationComponent()
            .HandlePointerEnter(i) && this.SetListenerInNavigation()
    }
    OnNotifyNavigationSelectBP(i) {
        !GlobalData_1.GlobalData.GameInstance || StringUtils_1.StringUtils.IsBlank(this.GroupName) || this
            .PanelConfig?.IsAllowNavigate() && (this.GetNavigationComponent()
                .HandlePointerSelect(i) ? this.SetListenerInNavigation() : UiNavigationLogic_1.UiNavigationLogic
                .UpdateSameNavigationListener(this))
    }
    OnCheckCanSetNavigationBP() {
        var i;
        return !this.ScrollProxy || !this.ScrollProxy.HasLoopScrollView() || -1 === (i = this.ScrollProxy
                .GetLoopScrollViewNavigationIndex()) ? this.InNavigation : UiNavigationGlobalData_1
            .UiNavigationGlobalData.IsAllowLoopScrollInteractHighlight ? i === this.LoopScrollViewGridIndex &&
            this.InNavigation : i !== this.LoopScrollViewGridIndex && this.InNavigation
    }
    OnCheckLoopScrollChangeNavigationBP() {
        return !!this.ScrollProxy && this.ScrollProxy.CheckLoopScrollChangeNavigation()
    }
    OnEnableBP() {
        GlobalData_1.GlobalData.GameInstance && (this.TryReStartInit(), UiNavigationViewManager_1
            .UiNavigationViewManager.RefreshCurrentHotKey(), this.RefreshPanelConfig(), this
            .TryFindScrollbar())
    }
    OnDisableBP() {
        GlobalData_1.GlobalData.GameInstance && (UiNavigationViewManager_1.UiNavigationViewManager
            .RefreshCurrentHotKey(), this.DisActiveHandle())
    }
    OnNotifyInteractiveBP() {
        GlobalData_1.GlobalData.GameInstance && (this.GetNavigationComponent()
            .SetIsInteractive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiNavigation", 10, "导航对象可交互",
                ["name", this.RootUIComp.displayName]), UiNavigationViewManager_1.UiNavigationViewManager
            .RefreshCurrentHotKey())
    }
    OnNotifyNotInteractiveBP() {
        GlobalData_1.GlobalData.GameInstance && (this.GetNavigationComponent()
            .SetIsInteractive(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiNavigation", 10, "导航对象不可交互",
                ["name", this.RootUIComp.displayName]), UiNavigationViewManager_1.UiNavigationViewManager
            .RefreshCurrentHotKey(), this.DisActiveHandle())
    }
    OnPreDestroyBP() {
        GlobalData_1.GlobalData.GameInstance && (this.DisActiveHandle(), this.UnBindLoopScrollView(), this
            .UnRegisterListenerToPanel(), this.NavigationComponent?.Clear(), this.PanelConfig = void 0, this
            .LayoutBase = void 0)
    }
    AwakeInit() {
        this.IsAwakeCalled || (this.InNavigation = !1, this.ModeModule = new UiNavigationModeModule_1
            .UiNavigationModeModule(this), this.CursorModule = new UiNavigationCursorModule_1
            .UiNavigationCursorModule(this.Cursor), this.ChildTagMap = new Map, this
            .CreateNavigationComponent(), this.RegisterListenerToPanel(), this.IsAwakeCalled = !0)
    }
    StartInit() {
        this.IsStartCalled || (this.SetTextChangeComponent(), this.InitInsideGroupActor(), this
            .NotifyParentListener(this), this.RegisterListenerToPanel(), this.InitScrollViewAndLayout(),
            UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey(), this
            .RefreshPanelConfig(), this.IsStartCalled = !0)
    }
    TryReStartInit() {
        !this.IsUsePool || !this.IsStartCalled || !this.PanelConfig || this.PanelConfig.IsValid() && this
            .PanelConfig.RootUIComp?.IsValid() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
                    "可能存在从对象池获取的情况[TsUiNavigationBehaviorListener]", ["GroupName", this.GroupName], ["Name",
                        this.RootUIComp.displayName
                    ]), this.IsStartCalled = !1, this.ScrollProxy = void 0, this.IsInitLayout = !1, this
                .PanelConfig = void 0, this.StartInit())
    }
    InitScrollViewAndLayout() {
        this.InitScrollView(), this.InitLayout()
    }
    InitAnimController() {
        this.IsInitAnimController || (this.IsInitAnimController = !0, this.ScrollProxy && (this.AnimController =
            this.ScrollProxy.GetInturnAnimController()), this.LayoutBase && (this.AnimController = this
            .LayoutBase?.GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass())))
    }
    InitScrollView() {
        !this.ScrollViewActor || this.ScrollProxy || (this.ScrollProxy = new UiNavigationScrollProxy_1
            .UiNavigationScrollProxy, this.ScrollProxy.InitScrollView(this.ScrollViewActor, this), this
            .DynamicGridActor = this.ScrollProxy.GetDynamicGridActor(), this.BindLoopScrollView(), this
            .ScrollProxy.ScrollView) || Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
            "找不到滚动列表组件", ["节点", this.RootUIComp.displayName])
    }
    InitLayout() {
        !this.LayoutActor || this.IsInitLayout || (this.LayoutBase = this.LayoutActor.GetComponentByClass(UE
                .UILayoutBase.StaticClass()), this.IsInitLayout = !0, this.LayoutBase) || Log_1.Log
        .CheckError() && Log_1.Log.Error("UiNavigation", 10, "找不到循环滚动列表组件", ["节点", this.RootUIComp.displayName])
    }
    TryFindScrollbar() {
        this.PanelConfig && this.PanelConfig.TryFindScrollbar()
    }
    DisActiveHandle() {
        this.PanelConfig && (this.InNavigation && (this.InNavigation = !1, this.PanelConfig.ReFindNavigation()),
            this.IsFocusScrollbar) && this.PanelConfig.ReFindScrollbar()
    }
    SetTextChangeComponent() {
        this.TextChangeComponent = this.GetOwner()
            .GetComponentByClass(UE.TsUiNavigationTextChangeListener_C.StaticClass())
    }
    NotifyParentListener(i) {
        var t = UiNavigationLogic_1.UiNavigationLogic.FindUpNavigationListener(this.GetOwner());
        t && t.RegisterChildListener(i)
    }
    RegisterChildListener(s) {
        for (let i = 0, t = s.TagArray.Num(); i < t; ++i) {
            var h = s.TagArray.Get(i);
            this.ChildTagMap.set(h, s)
        }
        this.NotifyParentListener(s)
    }
    InitInsideGroupActor() {
        this.InsideGroupActor || (this.InsideGroupActor = this.GetOwner())
    }
    BindLoopScrollView() {
        var i;
        this.ScrollProxy && (i = this.GetSelectableComponent(), this.ScrollProxy.BindScrollView(i))
    }
    UnBindLoopScrollView() {
        var i;
        this.ScrollProxy && (i = this.GetSelectableComponent(), this.ScrollProxy.UnBindScrollView(i))
    }
    HasNormalScrollView() {
        return !!this.ScrollProxy && this.ScrollProxy.HasNormalScrollView()
    }
    HasLoopScrollView() {
        return !!this.ScrollProxy && this.ScrollProxy.HasLoopScrollView()
    }
    HasDynamicScrollView() {
        return !!this.ScrollProxy && this.ScrollProxy.HasDynamicScrollView()
    }
    HasMultiTemplateScrollView() {
        return !!this.ScrollProxy && this.ScrollProxy.HasMultiTemplateScrollView()
    }
    RegisterListenerToPanel() {
        this.PanelConfig || (this.PanelConfig = UiNavigationLogic_1.UiNavigationLogic
            .FindUiNavigationPanelConfig(this.GetOwner()), this.PanelConfig && (this.PanelConfig
                .RegisterNavigationListener(this), this.PanelConfig.DynamicListenerConfigHandle(this)))
    }
    UnRegisterListenerToPanel() {
        this.PanelConfig && this.PanelConfig.UnRegisterNavigationListener(this)
    }
    RefreshPanelConfig() {
        StringUtils_1.StringUtils.IsBlank(this.GroupName) || this.PanelConfig && this.PanelConfig
            .FindNavigationInNoneState()
    }
    CreateNavigationComponent() {
        if (!this.NavigationComponent) {
            var s = [];
            for (let i = 0, t = this.InteractiveParam.Num(); i < t; ++i) {
                var h = this.InteractiveParam.Get(i);
                s.push(h)
            }
            this.NavigationComponent = NavigationSelectableCreator_1.NavigationSelectableCreator
                .CreateNavigationBehavior(this.GetOwner(), this.InteractiveTag, s), this.NavigationComponent
                .SetListener(this), this.NavigationComponent.Init()
        }
    }
    GetNavigationComponent() {
        return this.NavigationComponent || this.CreateNavigationComponent(), this.NavigationComponent
    }
    GetSelectableComponent() {
        return this.GetBehaviorComponent()
    }
    GetBehaviorComponent() {
        return this.GetNavigationComponent()
            .GetSelectable()
    }
    GetSceneComponent() {
        return this.GetBehaviorComponent()
            .GetRootComponent()
    }
    GetChildListenerByTag(i) {
        return this.ChildTagMap.get(i)
    }
    IsScrollOrLayoutActor() {
        return this.InitScrollViewAndLayout(), !!(this.ScrollProxy?.ScrollView ?? this.LayoutBase)
    }
    GetScrollOrLayoutActor() {
        return this.ScrollViewActor || this.LayoutActor || void 0
    }
    IsScrollOrLayoutActive() {
        return this.InitScrollViewAndLayout(), this.ScrollProxy ? this.ScrollProxy.IsScrollViewActive() : !!this
            .LayoutBase && this.LayoutBase.RootUIComp.IsUIActiveInHierarchy()
    }
    IsInScrollOrLayoutAnimation() {
        return this.InitAnimController(), this.AnimController?.IsPlaying() ?? !1
    }
    IsInNormalScrollDisplayByGridActor() {
        return !this.HasNormalScrollView() || !this.GridBaseActor || this.ScrollProxy
            .IsInNormalScrollDisplayByGridActor(this.GridBaseActor)
    }
    IsInLoopScrollDisplay() {
        return !this.ScrollProxy || this.ScrollProxy.IsInLoopScrollDisplay(this.LoopScrollViewGridIndex)
    }
    IsInLoopScrollDisplayByGridActor() {
        return !this.ScrollProxy || this.ScrollProxy.IsInLoopScrollDisplayByGridActor(this.GridBaseActor)
    }
    IsInDynScrollDisplay() {
        return !this.ScrollProxy || this.ScrollProxy.IsInDynScrollDisplay(this.GridBaseActor)
    }
    IsInScrollDisplayByGridActor() {
        return !this.ScrollProxy || this.ScrollProxy.IsScrollDisplayByGridActor(this.GridBaseActor)
    }
    IsInScrollOrLayoutCanFocus() {
        var i = this.GetNavigationComponent();
        return !!i && i.CanFocusInScrollOrLayout()
    }
    IsCanFocus() {
        var i = this.GetNavigationComponent();
        return !!i && i.CanFocus()
    }
    IsRegisterToPanelConfig() {
        return this.IsStartCalled
    }
    IsListenerActive() {
        var i = this.GetNavigationComponent();
        return !!i && i.IsActive()
    }
    IsIgnoreScrollOrLayoutCheckInSwitchGroup() {
        var i = this.GetNavigationComponent();
        return !!i && i.IsIgnoreScrollOrLayoutCheckInSwitchGroup()
    }
    ResetNavigationState() {
        this.InNavigation = !1, this.PanelConfig?.ViewHandle?.ResetNavigationDirty(this.InstanceId), this
            .UpdateNavigationState(), this.UpdateLoopNavigationIndex(-1), this.NotifyUnFocusListener()
    }
    ActiveNavigationState(i) {
        this.InNavigation = !0, this.UpdateNavigationState(), this.UpdateLoopNavigationIndex(this
            .LoopScrollViewGridIndex), this.NotifyFocusListener(i)
    }
    UpdateNavigationState() {
        var i = this.GetBehaviorComponent();
        i?.IsValid() && i instanceof UE.UISelectableComponent && (i.SetSelectionState(i.GetSelectionState()), i
            .ApplySelectionState(!0))
    }
    UpdateLoopNavigationIndex(i) {
        this.ScrollViewActor && this.ScrollProxy && this.ScrollProxy.SetLoopScrollViewNavigationIndex(i)
    }
    NotifyUnFocusListener() {
        var i = this.GetBehaviorComponent();
        i instanceof UE.UISelectableComponent && i.NotifyUnFocusListener()
    }
    NotifyFocusListener(i) {
        var t = this.GetNavigationComponent(),
            i = (t.NotifyFocusListener(i), t.GetSelectable());
        i instanceof UE.UISelectableComponent && i.NotifyFocusListener()
    }
    SetListenerInNavigation() {
        UiNavigationGlobalData_1.UiNavigationGlobalData.IsAllowCrossNavigationGroup ? (UiNavigationGlobalData_1
                .UiNavigationGlobalData.IsAllowCrossNavigationGroup = !1, this.PanelConfig.NotifyListenerFocus(
                    this)) : this.InNavigation && this.IsInLoopScrollDisplay() || this.PanelConfig
            .NotifyListenerFocus(this)
    }
    GetNavigationGroup() {
        return this.PanelConfig?.GetNavigationGroup(this.GroupName)
    }
    IsSelectedToggle() {
        var i = this.GetSelectableComponent();
        return !!i && 1 === i.ToggleState
    }
    NotifyTextChangeByComponent(i) {
        this.PanelConfig && this.PanelConfig.UpdateHotKeyTextForce(this.TagArray, i)
    }
    GetTipsTextIdByState() {
        return this.GetNavigationComponent()
            .GetTipsTextId()
    }
    GetTextChangeComponent() {
        return this.TextChangeComponent
    }
    FindNavigation(i) {
        var t;
        return 0 === i ? this.GetSceneComponent() : 6 === i ? (t = this.ModeModule.FindActorByDirection(1)) &&
            t !== this.GetSceneComponent() ? t : this.ModeModule.FindActorByDirection(3) : 5 === i ? (t = this
                .ModeModule.FindActorByDirection(2)) && t !== this.GetSceneComponent() ? t : this.ModeModule
            .FindActorByDirection(4) : this.ModeModule.FindActorByDirection(i)
    }
    GetCursorOffset() {
        return this.CursorModule.GetCursorOffset()
    }
    GetCursorRotation() {
        return this.CursorModule.GetCursorRotation()
    }
    GetBoundOffset() {
        return this.CursorModule.GetBoundOffset()
    }
}
exports.TsUiNavigationBehaviorListener = TsUiNavigationBehaviorListener, exports.default =
    TsUiNavigationBehaviorListener;
//# sourceMappingURL=TsUiNavigationBehaviorListener.js.map
