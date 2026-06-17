"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsUiNavigationPanelConfig = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    UiNavigationUtil_1 = require("../UiNavigationUtil"),
    FindNavigationResult_1 = require("./FindNavigationResult"),
    NavigationGroup_1 = require("./NavigationGroup"),
    NavigationPanelHandleCreator_1 = require("./PanelHandle/NavigationPanelHandleCreator"),
    UiNavigationModeModule_1 = require("./UiNavigationModeModule");
class TsUiNavigationPanelConfig extends UE.LGUIBehaviour {
    constructor() {
        super(...arguments), this.ViewName = "", this.Independent = !0, this.IsChildPanel = !1, this
            .DefaultNavigationActor = void 0, this.DynamicListenerConfigMap = new UE.TMap, this.NormalGroup =
            void 0, this.BookmarkGroup = void 0, this.ScrollBarGroup = void 0, this.AllowNavigateInKeyBoard = !
            1, this.FirstFindFromSubPanelWhenFindNone = !1, this.InteractiveTag = "", this.TsScrollBarGroup =
            void 0, this.ViewHandle = void 0, this.IsInActive = !1, this
            .LastFindResultWasWaitingScrollAnimation = !1, this.PanelHandle = void 0, this
            .ViewHandleCacheFunctionList = [], this.IncId = 0, this.FindAction = void 0, this
            .DynamicListenerIndexMap = new Map, this.HotKeyItemSet = void 0, this.CacheHotKeyStateMap = void 0,
            this.CacheHotKeyComponentCallbackMap = void 0, this.GamepadMouseActor = void 0, this
            .GamepadMouseItemInternal = void 0
    }
    Constructor() {
        this.TsScrollBarGroup = void 0, this.ViewHandle = void 0, this.IsInActive = !1, this
            .LastFindResultWasWaitingScrollAnimation = !1, this.PanelHandle = void 0, this
            .ViewHandleCacheFunctionList = [], this.IncId = 0, this.FindAction = void 0, this
            .DynamicListenerIndexMap = new Map, this.HotKeyItemSet = void 0, this.CacheHotKeyStateMap = void 0,
            this.CacheHotKeyComponentCallbackMap = void 0, this.GamepadMouseItemInternal = void 0
    }
    AwakeBP() {
        GlobalData_1.GlobalData.GameInstance && (this.InitDefaultParam(), this.InitDynamicListenerIndexMap(),
            this.InitPanelHandle())
    }
    StartBP() {
        GlobalData_1.GlobalData.GameInstance && this.NavigationViewCreate()
    }
    OnEnableBP() {
        GlobalData_1.GlobalData.GameInstance && (this.IsInActive = !0, this.HandleAddPanel(), this
            .HandleUIActivePanel(), this.HandleChildUIActivePanel())
    }
    OnDisableBP() {
        GlobalData_1.GlobalData.GameInstance && (this.IsInActive = !1, this.HandleAddPanel(), this
            .HandleUIActivePanel(), this.HandleChildUIActivePanel(), this
            .LastFindResultWasWaitingScrollAnimation) && this.ViewHandle?.NotifyWaitingScrollPanelHidden()
    }
    HandleUIActivePanel() {
        this.Independent && this.HandleViewHandleFunction(() => {
            this.ViewHandle?.SetIsActive(this.IsInActive)
        })
    }
    HandleAddPanel() {
        this.IsInActive && this.ViewHandle?.SetCurrentAddPanel(this)
    }
    HandleChildUIActivePanel() {
        this.IsChildPanel && this.Independent && this.ViewHandle?.SetIsUsable(this.IsInActive)
    }
    OnPreDestroyBP() {
        GlobalData_1.GlobalData.GameInstance && (this.PanelHandle.Clear(), this.NavigationViewDestroy(), this
            .ViewHandle = void 0)
    }
    InitDefaultParam() {
        this.HotKeyItemSet = new Set
    }
    InitDynamicListenerIndexMap() {
        this.DynamicListenerIndexMap = new Map;
        for (let i = 0, t = this.DynamicListenerConfigMap.Num(); i < t; ++i) {
            var s = this.DynamicListenerConfigMap.GetKey(i),
                s = this.DynamicListenerConfigMap.Get(s);
            s && this.DynamicListenerIndexMap.set(s.Index, s.NeedWaitRegister)
        }
    }
    NavigationViewCreate() {
        this.IncId = ++UiNavigationUtil_1.UiNavigationUtil.IncId, EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.NavigationViewCreate, this.IncId, this.GetOwner())
    }
    NavigationViewDestroy() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NavigationViewDestroy, this.IncId, this
            .GetOwner())
    }
    GetGroupMap() {
        var s = new Map;
        for (let i = 0, t = this.NormalGroup.Num(); i < t; ++i) {
            var e = this.NormalGroup.Get(i),
                o = (e.GroupType = 0, new NavigationGroup_1.NavigationGroup(e));
            s.set(e.GroupName, o)
        }
        for (let i = 0, t = this.BookmarkGroup.Num(); i < t; ++i) {
            var a = this.BookmarkGroup.Get(i),
                n = (a.GroupType = 1, new NavigationGroup_1.NavigationGroup(a));
            s.set(a.GroupName, n)
        }
        return this.ScrollBarGroup && (this.ScrollBarGroup.GroupType = 2, this.TsScrollBarGroup =
            new NavigationGroup_1.NavigationGroup(this.ScrollBarGroup), s.set(this.ScrollBarGroup.GroupName,
                this.TsScrollBarGroup)), s
    }
    InitPanelHandle() {
        this.PanelHandle = NavigationPanelHandleCreator_1.NavigationPanelHandleCreator.GetPanelHandle(this
                .InteractiveTag), this.PanelHandle.Init(), this.PanelHandle.SetGroupMap(this.GetGroupMap()),
            this.PanelHandle.SetDefaultNavigationListenerList(this.DefaultNavigationActor)
    }
    HandleViewHandleFunction(i) {
        this.ViewHandle ? i() : (this.ViewHandleCacheFunctionList || (this.ViewHandleCacheFunctionList = []),
            this.ViewHandleCacheFunctionList.push(i))
    }
    ExecuteViewHandleFunction() {
        if (this.ViewHandleCacheFunctionList) {
            for (const i of this.ViewHandleCacheFunctionList) i();
            this.ViewHandleCacheFunctionList = []
        }
    }
    RegisterNavigationListener(i) {
        var t;
        this.PanelHandle.AddListener(i), i.GetNavigationComponent()
            .SetPanelHandle(this.PanelHandle), i.GetNavigationComponent()
            .Start(), StringUtils_1.StringUtils.IsEmpty(i.GroupName) || ((t = this.PanelHandle
                .GetNavigationGroup(i.GroupName)) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "UiNavigation", 10, "加入监听组件到导航组", ["导航组名字", i.GroupName], ["DisplayName", i.RootUIComp
                    .displayName
                ]), t.AddListener(i), 2 === t.GroupType && this.HandleViewHandleFunction(() => {
                this.ViewHandle?.MarkRefreshScrollDataDirty()
            })) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiNavigation", 10, "导航监听组件找不到对应的导航组", ["导航组名字",
                    i.GroupName
                ], ["Path", UiNavigationUtil_1.UiNavigationUtil.GetFullPathOfActor(i.RootUIComp
            .GetOwner())]))
    }
    DynamicListenerConfigHandle(i) {
        var t = i.DynamicTag;
        StringUtils_1.StringUtils.IsBlank(t) || StringUtils_1.StringUtils.IsBlank(i.GroupName) || (this
            .PanelHandle.GetNavigationGroup(i.GroupName) ? (t = this.DynamicListenerConfigMap.Get(t)) ? (t
                .LayoutActor && (i.LayoutActor = t.LayoutActor), t.ScrollActor && (i.ScrollViewActor = t
                    .ScrollActor), this.PanelHandle.ReplaceDefaultNavigationListener(i, t.Index)) : Log_1
            .Log.CheckWarn() && Log_1.Log.Warn("UiNavigation", 10, "导航监听组件找不到对应的动态配置", ["导航组名字", i
                .GroupName], ["ViewName", this.ViewName]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "UiNavigation", 10, "导航监听组件找不到对应的导航组", ["导航组名字", i.GroupName], ["ViewName", this.ViewName]))
    }
    UnRegisterNavigationListener(i) {
        this.PanelHandle.TryRemoveListener(i)
    }
    SetViewHandle(i) {
        this.ViewHandle = i, this.ExecuteViewHandleFunction()
    }
    GetNavigationGroup(i) {
        return this.PanelHandle.GetNavigationGroup(i)
    }
    GetFocusListener() {
        return this.ViewHandle?.GetFocusListener()
    }
    GetPanelHandle() {
        return this.PanelHandle
    }
    CommonFindNavigationLogic(i) {
        if (this.IsAllowNavigate())
            if (this.RootUIComp.IsUIActiveInHierarchy())
                if (this.FindAction) this.FindAction.FindNavigation(i), i.IsFinishFind() && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "结束导航行为", ["动作", this.FindAction
                        .constructor.name
                    ]), this.FindAction = void 0);
                else {
                    if (this.ViewHandle?.IsWaitToFindDynamicGrid) {
                        var t = this.ViewHandle.GetDynamicScrollViewNavigationContext(),
                            s = t.ScrollView;
                        if (!s.IsAllDisplayItemUpdateCompleted()) return void(i.Result = 7);
                        var e = UiNavigationModeModule_1.UiNavigationModeModule
                            .FindDynamicScrollViewNavigationComponent(t);
                        if (e?.IsCanFocus()) return i.Result = 1, i.Listener = e, s.NavigateScrollToUIItem(e
                                .RootUIComp, t.Reversed, t.WrapMode), void this.ViewHandle
                            .ClearDynamicScrollViewNavigationContext();
                        if (t.LastListener?.IsCanFocus()) return i.Result = 1, i.Listener = t.LastListener,
                            void this.ViewHandle.ClearDynamicScrollViewNavigationContext()
                    }
                    i.Result = 0
                }
        else i.Result = 2;
        else i.Result = 2
    }
    CommonFindNavigationByListener(t, s, i) {
        if (s) {
            let i = s;
            if (s.IsScrollOrLayoutActor()) {
                if (!s.IsScrollOrLayoutActive()) return void(t.Result = 0);
                var e = s.GetNavigationGroup();
                if ((!e || e.WaitScrollAnimation) && s.IsInScrollOrLayoutAnimation()) return void(t.Result = 4);
                if (s.HasDynamicScrollView())
                    if (!(s.ScrollProxy?.ScrollView)
                        .IsAllDisplayItemUpdateCompleted()) return void(t.Result = 7);
                e = this.PanelHandle.GetLoopOrLayoutListener(s);
                if (!e) return void(t.Result = 0);
                i = e
            } else s.GetNavigationGroup()
                ?.SuitableListenerByNoDynamic && (e = this.PanelHandle.GetSuitableListenerWithoutLayout(s)) && (
                    i = e);
            i.IsCanFocus() ? i.IsRegisterToPanelConfig() ? (t.Result = 1, t.Listener = i) : t.Result = 5 : t
                .Result = 0
        } else t.Result = i ? 6 : 0
    }
    FindSuitableNavigation(i) {
        var s = new FindNavigationResult_1.FindNavigationResult;
        if (this.CommonFindNavigationLogic(s), 0 === s.Result) {
            var e = this.PanelHandle.GetSuitableNavigationListenerList(i);
            for (let i = 0, t = e.length; i < t; ++i) {
                var o = e[i],
                    a = this.DynamicListenerIndexMap.get(i) ?? !0;
                if (this.CommonFindNavigationByListener(s, o, a), 0 !== s.Result) break
            }
            0 === s.Result && (s.Result = 2)
        }
        this.LastFindResultWasWaitingScrollAnimation = TsUiNavigationPanelConfig.IsWaitingScrollAnimationResult(
            s.Result), this.PanelHandle.NotifyFindResult(s), this.ViewHandle.NotifySuitableNavigation(s)
    }
    static IsWaitingScrollAnimationResult(i) {
        return 6 === i || 4 === i || 7 === i || 5 === i
    }
    SetFindNavigationAction(i) {
        this.FindAction = i, Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "新增导航行为", ["动作", i
            .constructor.name
        ])
    }
    CheckReFindCondition() {
        return !(!this.ViewHandle || (!this.IsInActive && this.Independent ? (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("UiNavigation", 10, "[ReFindNavigation]独立界面刚刚隐藏,触发导航对象取消不做通知处理"), 1) : this
            .ViewHandle.HasNavigationButDisActive() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "UiNavigation", 10,
                "[ReFindNavigation]界面已经处于HasNavigationButDisActive状态,触发导航对象取消不做通知处理"), 1) : !this
            .Independent && !this.ViewHandle.GetIsActive()))
    }
    ReFindNavigation() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiNavigation", 10, "触发导航的重新查找"), this
        .CheckReFindCondition() && this.ViewHandle.MarkRefreshNavigationDirty()
    }
    ReFindScrollbar() {
        this.ViewHandle && this.ViewHandle.FindNextScrollData()
    }
    TryFindScrollbar() {
        this.ViewHandle && this.ViewHandle.TryFindScrollData()
    }
    FindNavigationInNoneState() {
        this.ViewHandle && this.ViewHandle.IsNonNavigation() && (this.ViewHandle.MarkResetCurrentPanelDirty(),
            this.ViewHandle.MarkRefreshNavigationDirty())
    }
    IsAllowNavigate() {
        var i = Info_1.Info.IsInGamepad() ?? !1;
        return this.AllowNavigateInKeyBoard || i
    }
    CanOverrideFindNavigation(i, t, s) {
        return !!this.PanelHandle && this.PanelHandle.CanOverrideFindNavigation(i, t, s)
    }
    HandleOverrideFindNavigation(i, t, s) {
        if (this.PanelHandle) return this.PanelHandle.HandleOverrideFindNavigation(i, t, s)
    }
    HandleAfterFindOpposite(i, t, s, e) {
        if (this.PanelHandle) return this.PanelHandle.HandleAfterFindOpposite(i, t, s, e)
    }
    AddHotKeyItem(i) {
        this.HotKeyItemSet.add(i), this.HandleAsyncHotKeyState(i)
    }
    HandleAsyncHotKeyState(i) {
        for (var [t, s] of this.GetOrCreateCacheHotKeyStateMap())
            for (const e of i.GetHotKeyComponentArray()) e.SetVisibleMode(t, s), e.RefreshSelfHotKeyState(this
                .ViewHandle), e.RefreshSelfHotKeyText(this.ViewHandle);
        if (this.CacheHotKeyComponentCallbackMap)
            for (const o of this.CacheHotKeyComponentCallbackMap.values()) o(i)
    }
    GetOrCreateCacheHotKeyStateMap() {
        return this.CacheHotKeyStateMap || (this.CacheHotKeyStateMap = new Map), this.CacheHotKeyStateMap
    }
    DeleteKeyItem(i) {
        this.HotKeyItemSet.delete(i)
    }
    SetHotKeyVisibleMode(i, t) {
        if (this.GetOrCreateCacheHotKeyStateMap()
            .set(i, t), this.HotKeyItemSet)
            for (const s of this.HotKeyItemSet)
                for (const e of s.GetHotKeyComponentArray()) e.SetVisibleMode(i, t)
    }
    NotifyListenerFocus(i) {
        this.ViewHandle ? this.ViewHandle.IsListenerCanFocusByPanelConfig && this.IsAllowNavigate() && this
            .ViewHandle.UpdateFocus(i) : this.HandleViewHandleFunction(() => {
                this.NotifyListenerFocus(i)
            })
    }
    UpdateHotKeyTextForce(i, t) {
        for (const e of this.HotKeyItemSet)
            for (const o of e.GetHotKeyComponentArray()) {
                var s = o.GetBindButtonTag();
                i.Contains(s) && o.SetHotKeyDescTextForce(t)
            }
    }
    GetListenerListByTag(i) {
        return this.PanelHandle.GetListenerListByTag(i)
    }
    RefreshHotKeyComponents() {
        if (this.HotKeyItemSet)
            for (const i of this.HotKeyItemSet)
                for (const t of i.GetHotKeyComponentArray()) t.RefreshSelfHotKeyState(this.ViewHandle), t
                    .RefreshSelfHotKeyText(this.ViewHandle)
    }
    RefreshHotKeyTextId() {
        if (this.HotKeyItemSet)
            for (const i of this.HotKeyItemSet)
                for (const t of i.GetHotKeyComponentArray()) t.RefreshSelfHotKeyText(this.ViewHandle)
    }
    get IsGamepadControlMouse() {
        return !!this.Independent && !!this.GamepadMouseActor && this.GamepadMouseActor.IsValid()
    }
    get GamepadMouseItem() {
        return this.GamepadMouseItemInternal || (this.GamepadMouseItemInternal = this.GamepadMouseActor
            ?.GetComponentByClass(UE.UIItem.StaticClass())), this.GamepadMouseItemInternal
    }
    MarkToFindDynamicGrid(i) {
        this.ViewHandle?.SetDynamicScrollViewNavigationContext(i), this.ViewHandle?.MarkRefreshNavigationDirty()
    }
}
exports.TsUiNavigationPanelConfig = TsUiNavigationPanelConfig, exports.default = TsUiNavigationPanelConfig;
//# sourceMappingURL=TsUiNavigationPanelConfig.js.map
