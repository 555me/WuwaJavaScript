"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationNewController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    HotKeyViewDefine_1 = require("../HotKeyViewDefine"),
    UiNavigationJoystickInput_1 = require("../Module/UiNavigationJoystickInput"),
    TsUiNavigationBehaviorListener_1 = require("./TsUiNavigationBehaviorListener"),
    TsUiNavigationPanelConfig_1 = require("./TsUiNavigationPanelConfig"),
    UiNavigationDefine_1 = require("./UiNavigationDefine"),
    UiNavigationGlobalData_1 = require("./UiNavigationGlobalData"),
    UiNavigationInputEventData_1 = require("./UiNavigationInputEventData"),
    UiNavigationLogic_1 = require("./UiNavigationLogic"),
    UiNavigationViewManager_1 = require("./UiNavigationViewManager");
class UiNavigationNewController extends UiControllerBase_1.UiControllerBase {
    static KBo() {
        var i = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        if (i) return i.GetScrollbarData();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
            "[GetCurrentNavigationScrollbarData]查找不到当前的导航句柄")
    }
    static GetCurrentNavigationActiveListenerByTag(i, t = !1) {
        var a = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        if (a)
            if (a.GetIsActive()) {
                var e = a.GetActiveListenerByTag(i);
                if (e || t) return e;
                Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                    "[GetCurrentNavigationActiveListenerByTag]查找不到对应的按钮", ["Tag", i], ["ViewName", a
                        .ViewName
                    ])
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
                "[GetCurrentNavigationActiveListenerByTag]当前的导航句柄不在显示中", ["Tag", i], ["ViewName", a
                    .ViewName]);
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
            "[GetCurrentNavigationActiveListenerByTag]查找不到当前的导航句柄")
    }
    static GetCurrentNavigationFocusListener() {
        var i = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        if (i) {
            i = i.GetFocusListener();
            if (i) return i
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
            "[GetCurrentNavigationFocusListener]查找不到当前的导航句柄")
    }
    static QBo() {
        var i = this.GetCurrentNavigationFocusListener();
        if (i) {
            UiNavigationLogic_1.UiNavigationLogic.MemoryGroupConfigLastSelect(i);
            i = i.GetNavigationGroup();
            if (i) return i;
            Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[GetCurrentNavigationListenerGroup]查找不到当前导航的导航组,逻辑上有问题")
        }
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoadLguiEventSystemActor, this.aGe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DestroyLguiEventSystemActor, this.Yfe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, this.cEa),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PointerInputTypeChange, this.$Bo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CsNotifyUiNavigationNewControllerSetNavigationFocusForView, UiNavigationNewController
                .SetNavigationFocusForView), InputDistributeController_1.InputDistributeController.BindActions([
                InputMappingsDefine_1.actionMappings.Ui方向上, InputMappingsDefine_1.actionMappings.Ui方向下,
                InputMappingsDefine_1.actionMappings.Ui方向左, InputMappingsDefine_1.actionMappings.Ui方向右
            ], this.YBo), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.手柄引导下一步, this.JBo)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoadLguiEventSystemActor, this.aGe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DestroyLguiEventSystemActor, this.Yfe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.cEa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PointerInputTypeChange, this.$Bo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CsNotifyUiNavigationNewControllerSetNavigationFocusForView, UiNavigationNewController
                .SetNavigationFocusForView), InputDistributeController_1.InputDistributeController
            .UnBindActions([InputMappingsDefine_1.actionMappings.Ui方向上, InputMappingsDefine_1.actionMappings
                .Ui方向下, InputMappingsDefine_1.actionMappings.Ui方向左, InputMappingsDefine_1.actionMappings
                .Ui方向右
            ], this.YBo), InputDistributeController_1.InputDistributeController.UnBindAction(
                InputMappingsDefine_1.actionMappings.手柄引导下一步, this.JBo)
    }
    static OnTick(i) {
        UiNavigationJoystickInput_1.UiNavigationJoystickInput.Tick(i), ModelManager_1.ModelManager
            .UiNavigationModel.Tick(i)
    }
    static HotKeyCloseView() {
        var i = this.GetCurrentNavigationActiveListenerByTag(HotKeyViewDefine_1.EXIT_TAG, !0);
        Info_1.Info.IsInGamepad() && this.JumpNavigationGroup(6) ? UiNavigationLogic_1.UiNavigationLogic
            .ExecuteInterfaceMethod(i.GetNavigationComponent(), "InteractClickPrevGroup") : i && this.Dje(i)
    }
    static ClickButton(i) {
        i = this.GetCurrentNavigationActiveListenerByTag(i, !0);
        i && this.Dje(i)
    }
    static SimulateClickItem(i, t) {
        var a, e = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor;
        return !!e && (a = UiNavigationInputEventData_1.UiNavigationInputEventData.ActivateInputEventDataOnce(),
            e.SimulateClickButton(a, i, t))
    }
    static Dje(i) {
        this.yMd() || (this.SimulateClickItem(i.GetBehaviorComponent()
                .RootUIComp, i.ClickPivot) ? (UiNavigationLogic_1.UiNavigationLogic.ExecuteInterfaceMethod(i
                    .GetNavigationComponent(), "InteractClickHandle"), ModelManager_1.ModelManager
                .UiNavigationModel?.RepeatMove()) : UiNavigationLogic_1.UiNavigationLogic
            .ExecuteInterfaceMethod(i.GetNavigationComponent(), "InteractClickFailHandle"))
    }
    static ClickButtonInside(t) {
        var a = this.GetCurrentNavigationFocusListener();
        if (a) {
            let i = UiNavigationNewController.GetFocusListenerInsideListenerByTag(a, t);
            (i = i || a.GetChildListenerByTag(t)) ? this.Dje(i): Log_1.Log.CheckError() && Log_1.Log.Error(
                "UiNavigation", 10, "[ClickButtonInside]查找不到对应的热键按钮", ["Tag", t])
        }
    }
    static Interact(i, t) {
        var a = this.GetCurrentNavigationFocusListener();
        return !!a && (i ? this.zBo(a, !0, t, this.DefaultPivot) : this.zBo(a, !1, t, this.DefaultPivot))
    }
    static InteractRelease(i, t) {
        return !!t && this.zBo(t, !1, i, this.DefaultPivot)
    }
    static InteractClick() {
        var i = this.GetCurrentNavigationFocusListener();
        this.InteractClickByListener(i)
    }
    static InteractClickByListener(i) {
        i && (UiNavigationGlobalData_1.UiNavigationGlobalData.IsAllowLoopScrollInteractHighlight = !0, this.Dje(
            i), UiNavigationGlobalData_1.UiNavigationGlobalData.IsAllowLoopScrollInteractHighlight = !1)
    }
    static FindScrollbar(i) {
        var t = this.KBo();
        t && (i ? t.FindNextScrollbar() : t.FindPrevScrollbar())
    }
    static ScrollBarChangeSchedule(i) {
        var t = this.KBo();
        t && (t = t.GetCurrentScrollbar(), this.ZBo(t, i))
    }
    static ScrollBarChangeScheduleByListener(i, t) {
        i = i.GetBehaviorComponent();
        i && this.ZBo(i, t)
    }
    static VerticalScrollBarChangeSchedule(i) {
        var t = this.KBo();
        t && (t = t.GetCurrentScrollbar()) && this._nm(t, i)
    }
    static HorizontalScrollBarChangeSchedule(i) {
        var t = this.KBo();
        t && (t = t.GetCurrentScrollbar(), this.unm(t, i))
    }
    static BookMarkNavigation(e, i) {
        var n = this.GetCurrentNavigationActiveListenerByTag(i);
        if (n) {
            n = n.GetNavigationGroup();
            if (n) {
                let t = void 0;
                const s = n.ListenerList.filter(i => i.IsCanFocus());
                var r, o = s.filter(i => i.IsSelectedToggle());
                1 === o.length ? t = o[0].GetSelectableComponent() : 1 < o.length && (r = (o = o.map(i => s
                            .indexOf(i))
                        .sort((i, t) => i - t))
                    .every((i, t, a) => 0 === t || i === a[t - 1] + 1), t = (r ? (r = 2 === e || 4 === e ||
                        5 === e ? o[o.length - 1] : o[0], s[r]) : s[o[o.length - 1]])
                    .GetSelectableComponent());
                const g = UiNavigationLogic_1.UiNavigationLogic.TryFindNavigationDelegate(e, t);
                let a = g?.GetOwner()
                    ?.GetComponentByClass(UE.UIExtendToggle.StaticClass());
                if (!a || t === a) {
                    let i = void 0;
                    switch (e) {
                        case 3:
                            i = 1;
                            break;
                        case 4:
                            i = 2;
                            break;
                        case 1:
                            i = 3;
                            break;
                        case 2:
                            i = 4;
                            break;
                        default:
                            i = 0
                    }
                    const g = UiNavigationLogic_1.UiNavigationLogic.TryFindNavigationDelegate(i, t);
                    a = g?.GetOwner()
                        ?.GetComponentByClass(UE.UIExtendToggle.StaticClass())
                }
                a && (r = a.GetOwner()
                    .GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass()), a
                    ?.bAutoScrollOnSelected && r?.ScrollProxy?.ScrollView?.IsValid() && this.ebo(r), this
                    .Dje(r), n.RefreshNavigation) && this.MarkViewHandleRefreshNavigationDirty()
            } else Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[BookMarkNavigation]查找不到对应的导航组", ["Tag", i])
        }
    }
    static MarkViewHandleRefreshNavigationDirty() {
        UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle()
            ?.MarkRefreshNavigationDirty()
    }
    static MarkViewHandleRefreshNavigationDirtyByGroupItem(i) {
        i = i.GetOwner()
            .GetComponentByClass(UE.TsUiNavigationPanelConfig_C.StaticClass());
        i && i.ViewHandle?.MarkRefreshNavigationDirty()
    }
    static JumpNavigationGroupByTag(i) {
        var t = this.QBo();
        return !!t && (StringUtils_1.StringUtils.IsBlank(i) ? this.JumpNavigationGroup(5) : (i = t.GroupNameMap
            .Get(i), this.JumpNavigationGroupByName(t.GroupName, i)))
    }
    static JumpNavigationGroupByName(i, t) {
        var a = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle(),
            e = this.tbo(a, t);
        return e && (a = a.GetActiveNavigationGroupByNameCheckAll(t)) && (a.PrevGroupName = i), e
    }
    static JumpNavigationGroup(i) {
        var t = this.QBo();
        if (!t) return !1;
        var a = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        switch (i) {
            case 5:
                return this.tbo(a, t.NextGroupName);
            case 6:
                var e = this.tbo(a, t.PrevGroupName);
                return e && t.SelectableMemory && (t.LastSelectListener = void 0), e;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10, "导航组跳转方向错误", ["direction",
                    i
                ]), !1
        }
    }
    static tbo(i, t) {
        return !(UiNavigationGlobalData_1.UiNavigationGlobalData.IsBlockNavigation || !(i = i
            .GetActiveNavigationGroupByNameCheckAll(t)) || ((i = this.ibo(i)) ? (this.ebo(i), this
            .SwitchNavigationFocus(i), 0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation",
            10, "[ChangeFocusListenerByGroupName]找不到可跳转的导航对象", ["GroupName", t]), 1)))
    }
    static ebo(i) {
        var t;
        i.ScrollProxy?.ScrollView && (t = i.GetSelectableComponent()) && i.ScrollProxy.ScrollView.ScrollTo(t
            .GetRootComponent())
    }
    static ibo(i) {
        if (i) {
            if (i.SelectableMemory && i.LastSelectListener) {
                var t = i.LastSelectListener;
                if (t.IsCanFocus()) return t
            }
            return this.obo(i)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "[GetActiveListenerInGroup]找不到导航组")
    }
    static obo(t) {
        if (t.DefaultListener) {
            let i = t.DefaultListener;
            if (i.IsIgnoreScrollOrLayoutCheckInSwitchGroup()) return this.foC(t);
            var a;
            if (!(i = i.GetNavigationGroup()
                    ?.SuitableListenerByNoDynamic && (a = this.FindSuitableListenerWithoutLayout(t)) ? a : i)
                .IsScrollOrLayoutActor() && i.IsCanFocus()) return i
        }
        return this.FindLoopOrDynListener(t)
    }
    static FindLoopOrDynListener(i) {
        var t = i.DefaultListener;
        if (t) {
            t = this.nbo(i, t);
            if (t) return t
        }
        return this.foC(i)
    }
    static sFf(a, i) {
        let e = void 0;
        var n = (i.ScrollProxy?.ScrollView)
            .DisplayItemArray;
        for (let i = 0, t = n.Num(); i < t; ++i) {
            var r = n.Get(i),
                o = UiNavigationNewController.hBd(r, a);
            if (0 !== o.length)
                for (let i = 0, t = o.length; i < t; ++i) {
                    var s = o[i];
                    if (!e && s.IsCanFocus() && (e = s), s.IsInDynScrollDisplay() && s
                        .IsInScrollOrLayoutCanFocus()) return s
                }
        }
        return e
    }
    static goC(i, t) {
        let a = void 0;
        var e = t.GetScrollOrLayoutActor(),
            n = i.MultiTemplateScrollSortListenerList;
        for (let i = 0, t = n.length; i < t; ++i) {
            var r = n[i];
            if (!a && r.IsCanFocus() && (a = r), r.IsInScrollDisplayByGridActor() && ((!e || r
                    .GetScrollOrLayoutActor() === e) && r.IsInScrollOrLayoutCanFocus())) return r
        }
        return a
    }
    static rbo(i, t) {
        return t.HasDynamicScrollView() ? UiNavigationNewController.sFf(i, t) : t.HasMultiTemplateScrollView() ?
            UiNavigationNewController.goC(i, t) : t.IsInScrollOrLayoutCanFocus() ? t : void 0
    }
    static foC(a) {
        let e = void 0;
        for (let i = 0, t = a.ListenerList.length; i < t; ++i) {
            var n = a.ListenerList[i],
                n = (!e && n.IsCanFocus() && (e = n), UiNavigationNewController.rbo(a, n));
            if (n) return n
        }
        return e
    }
    static nbo(i, t) {
        return t.HasDynamicScrollView() ? UiNavigationNewController.AWs(i, t) : t.HasMultiTemplateScrollView() ?
            UiNavigationNewController.AUf(i, t) : UiNavigationNewController.UWs(i, t)
    }
    static hBd(i, t) {
        var a = UE.LGUIBPLibrary.GetComponentsInChildren(i, UE.TsUiNavigationBehaviorListener_C.StaticClass(), !
                0),
            e = [];
        for (let i = a.Num() - 1; 0 <= i; --i) {
            var n = a.Get(i);
            n.GroupName === t.GroupName && n.IsCanFocus() && e.push(n)
        }
        return e
    }
    static AWs(a, i) {
        let e = void 0;
        var n = (i.ScrollProxy?.ScrollView)
            .DisplayItemArray;
        for (let i = 0, t = n.Num(); i < t; ++i) {
            var r = n.Get(i),
                o = UiNavigationNewController.hBd(r, a);
            if (0 !== o.length)
                for (let i = 0, t = o.length; i < t; ++i) {
                    var s = o[i];
                    if (s.IsInDynScrollDisplay() && (s.IsScrollOrLayoutActor() && (!e && s.IsCanFocus() && (e =
                            s), s.IsInScrollOrLayoutCanFocus()))) return s
                }
        }
        return e
    }
    static UWs(i, t) {
        let a = void 0;
        var e = t.GetScrollOrLayoutActor(),
            n = i.LoopScrollSortListenerList;
        for (let i = 0, t = n.length; i < t; ++i) {
            var r = n[i];
            if (r.IsScrollOrLayoutActor() && (r.IsInNormalScrollDisplayByGridActor() && r
                    .IsInLoopScrollDisplayByGridActor() && (!a && r.IsCanFocus() && (a = r), !e || r
                        .GetScrollOrLayoutActor() === e) && r.IsInScrollOrLayoutCanFocus())) return r
        }
        return a
    }
    static AUf(i, t) {
        let a = void 0;
        var e = t.GetScrollOrLayoutActor(),
            n = i.MultiTemplateScrollSortListenerList;
        for (let i = 0, t = n.length; i < t; ++i) {
            var r = n[i];
            if (r.IsScrollOrLayoutActor() && (r.IsInScrollDisplayByGridActor() && (!a && r.IsCanFocus() && (a =
                    r), !e || r.GetScrollOrLayoutActor() === e) && r.IsInScrollOrLayoutCanFocus())) return r
        }
        return a
    }
    static FindSuitableListenerWithoutLayout(a) {
        let e = void 0;
        for (let i = 0, t = a.ListenerList.length; i < t; ++i) {
            var n = a.ListenerList[i];
            if (!e && n.IsCanFocus() && (e = n), n.IsInScrollOrLayoutCanFocus()) return n
        }
        return e
    }
    static GetCanFocusInsideListener(i) {
        var a = i.GetNavigationGroup()
            .InsideGroupNameSet,
            e = UE.LGUIBPLibrary.GetComponentsInChildrenWithHirerarchyIndex(i.InsideGroupActor, UE
                .TsUiNavigationBehaviorListener_C.StaticClass(), !0);
        if (e)
            for (let i = 0, t = e.Num(); i < t; ++i) {
                var n = e.Get(i);
                if (!StringUtils_1.StringUtils.IsEmpty(n.GroupName) && (a.has(n.GroupName) && n.IsCanFocus()))
                    return n
            }
    }
    static GetCanFocusInsideListenerList(i) {
        var a = i.GetNavigationGroup()
            .InsideGroupNameSet,
            e = UE.LGUIBPLibrary.GetComponentsInChildrenWithHirerarchyIndex(i.InsideGroupActor, UE
                .TsUiNavigationBehaviorListener_C.StaticClass(), !0);
        if (!e) return [];
        var n = [];
        for (let i = 0, t = e.Num(); i < t; ++i) {
            var r = e.Get(i);
            StringUtils_1.StringUtils.IsEmpty(r.GroupName) || a.has(r.GroupName) && r.IsCanFocus() && n.push(r)
        }
        return n
    }
    static IsInFocusInsideListenerList(i, t) {
        var a;
        return !StringUtils_1.StringUtils.IsEmpty(t.GroupName) && (a = i.GetNavigationGroup()
                .InsideGroupNameSet, !!(i = UE.LGUIBPLibrary.GetComponentsInChildren(i.InsideGroupActor, UE
                    .TsUiNavigationBehaviorListener_C.StaticClass(), !0))) && !!a.has(t.GroupName) && i
            .Contains(t)
    }
    static JumpInsideNavigationGroup() {
        var i, t = this.QBo();
        t && (i = this.GetCurrentNavigationFocusListener(), (i = this.GetCanFocusInsideListener(i)) ? this
            .SwitchNavigationFocus(i) : Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[JumpInsideNavigationGroup]查找不到内部有可导航对象", ["InsideGroupName", Array.from(t
                    .InsideGroupNameSet)]))
    }
    static SimulationPointUp(i, t, a = this.DefaultPivot) {
        i = this.GetCurrentNavigationActiveListenerByTag(i, !0);
        if (i) this.zBo(i, !1, t, a);
        else {
            var e = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor;
            if (e) {
                var n = UiNavigationInputEventData_1.UiNavigationInputEventData.TryClearUnValidData();
                for (let i = 0, t = n.length; i < t; ++i) {
                    var r = n[i];
                    e.ResetNowIsTriggerPressed(r)
                }
            }
        }
    }
    static SimulationPointUpInside(i, t, a) {
        a ? this.zBo(a, !1, t, this.DefaultPivot) : (a = this.GetCurrentNavigationFocusListener()) && ((a = a
                .GetChildListenerByTag(i)) ? this.zBo(a, !1, t, this.DefaultPivot) : Log_1.Log
        .CheckError() && Log_1.Log.Error("UiNavigation", 10, "[SimulationPointUpInside]查找不到对应的热键按钮", ["Tag",
                i
            ]))
    }
    static zBo(i, t, a, e) {
        if (t && this.yMd()) return !1;
        var n = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor;
        if (!n) return !1;
        if (t) {
            const r = UiNavigationInputEventData_1.UiNavigationInputEventData.CreateInputEventData(a, i);
            return n.SimulationPointerDownUp(r, i.RootUIComp, !0, e.ToUeVector2D())
        }
        const r = UiNavigationInputEventData_1.UiNavigationInputEventData.RecycleInputEventData(a, i);
        return n.SimulationPointerDownUp(r, i.RootUIComp, !1, e.ToUeVector2D())
    }
    static GamepadInteractSimulationPointer(i, t) {
        var a;
        return !!i && !!(a = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor) && a
            .SimulationPointerDownUp(0, i.RootUIComp, t, this.DefaultPivot.ToUeVector2D())
    }
    static SimulationPointDown(i, t, a = this.DefaultPivot) {
        i = this.GetCurrentNavigationActiveListenerByTag(i, !0);
        i && this.zBo(i, !0, t, a)
    }
    static SimulationPointDownInside(i, t) {
        var a = this.GetCurrentNavigationFocusListener();
        if (a) {
            a = a.GetChildListenerByTag(i);
            if (a) return this.zBo(a, !0, t, this.DefaultPivot), a;
            Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[SimulationPointDownInside]查找不到对应的热键按钮", ["Tag", i])
        }
    }
    static FindTarget(i) {
        var t = this.GetCurrentNavigationFocusListener();
        t && (t = t.GetSelectableComponent(), (i = UiNavigationLogic_1.UiNavigationLogic
            .TryFindNavigationDelegate(i, t)) !== t.RootUIComp) && (t = i.GetOwner()
            .GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass()), this.ebo(t))
    }
    static SliderComponentSetValue(i, t) {
        i = this.GetCurrentNavigationActiveListenerByTag(i);
        i && this.sbo(i.GetSelectableComponent(), t)
    }
    static SliderInsideComponentSetValue(i, t) {
        var a = this.GetCurrentNavigationFocusListener();
        a && ((a = this.GetFocusListenerInsideListenerByTag(a, i)) ? this.sbo(a.GetSelectableComponent(), t) :
            Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[SliderInsideComponentSetValue]查找不到对应的热键按钮", ["Tag", i]))
    }
    static ScrollbarInsideComponentSetValue(i, t) {
        var a = this.GetCurrentNavigationFocusListener();
        a && ((a = this.GetFocusListenerInsideListenerByTag(a, i)) ? this.ZBo(a.GetBehaviorComponent(), t) :
            Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[ScrollbarInsideComponentSetValue]查找不到对应的热键按钮", ["Tag", i]))
    }
    static ZBo(i, t) {
        i && (i.Vertical ? i.SetVelocity(t * UiNavigationDefine_1.SCROLLBAR_INTERVAL) : i.SetVelocity(-t *
            UiNavigationDefine_1.SCROLLBAR_INTERVAL))
    }
    static _nm(i, t) {
        i && i.SetVerticalVelocity(t * UiNavigationDefine_1.SCROLLBAR_INTERVAL)
    }
    static unm(i, t) {
        i && i.SetHorizontalVelocity(t * UiNavigationDefine_1.SCROLLBAR_INTERVAL)
    }
    static sbo(i, t) {
        var a;
        i && (a = i.Value, i.SetProgressIncrement(t, i.WholeNumbers, !0), a === i.Value) && (0 < t && a !== i
            .MaxValue ? i.SetValueWithAudio(a + 1) : t < 0 && a !== i.MinValue && i.SetValueWithAudio(a - 1)
            )
    }
    static DraggableComponentNavigate(i, t) {
        i = this.GetCurrentNavigationActiveListenerByTag(i);
        i && this.abo(i.GetSelectableComponent(), t)
    }
    static DraggableInsideComponentNavigate(i, t) {
        var a = this.GetCurrentNavigationFocusListener();
        a && ((a = this.GetFocusListenerInsideListenerByTag(a, i)) ? this.abo(a.GetSelectableComponent(), t) :
            Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[ScrollbarInsideComponentSetValue]查找不到对应的热键按钮", ["Tag", i]))
    }
    static abo(i, t) {
        i && (t ? i.NotifyNavigateToNext() : i.NotifyNavigateToPrev())
    }
    static SwitchNavigationFocus(i) {
        const t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        if (t && !t.HasGamepadControlMouse()) {
            if (!LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem.navigationComponent)
                if (!this.GetCurrentNavigationFocusListener() && !i) return;
            UiNavigationGlobalData_1.UiNavigationGlobalData.IsAllowCrossNavigationGroup = !0,
                LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem.navigationComponent || (a =
                    LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0),
                    LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem?.SetSelectComponent(void 0,
                        a, 0));
            var a = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor,
                e = i?.GetSceneComponent();
            if (a?.UpdateNavigationListener(e), !i) {
                const t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
                t.UpdateFocus(void 0)
            }
            UiNavigationGlobalData_1.UiNavigationGlobalData.IsAllowCrossNavigationGroup = !1
        }
    }
    static SwitchNavigationFocusWithDirtyCheck(i) {
        var t = i?.PanelConfig?.ViewHandle;
        t ? t?.MarkSwitchNavigationFocusDirty(i) : Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
            "[SwitchNavigationFocusWithDirtyCheck]查找不到当前的导航句柄")
    }
    static SetNavigationFocusForView(i, t = !1, a = !1) {
        var e;
        Info_1.Info.IsInTouch() || (a ? UiNavigationViewManager_1.UiNavigationViewManager
            .SetNavigationFocusForView(i, t) : i?.IsValid() && (a = i?.GetOwner()
                ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass())) && !
            StringUtils_1.StringUtils.IsBlank(a.GroupName) && (e = a.GetNavigationGroup()) && 2 !== e
            .GroupType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "业务设置了导航对象", ["名字", i
                    .displayName
                ]), t ? UiNavigationNewController.SwitchNavigationFocusWithDirtyCheck(a) :
                UiNavigationNewController.SwitchNavigationFocus(a)))
    }
    static SetNavigationFocusForViewByRootItem(a, e, n = !1) {
        if (Info_1.Info.IsInGamepad() && a.IsValid()) {
            var r = UE.LGUIBPLibrary.GetComponentsInChildren(a.GetOwner(), UE.TsUiNavigationBehaviorListener_C
                .StaticClass(), !0);
            if (0 !== r.Num())
                for (let i = 0, t = r.Num(); i < t; ++i) {
                    var o = r.Get(i);
                    if (!StringUtils_1.StringUtils.IsBlank(o.GroupName) && o.GroupName === e) {
                        var s = o.GetNavigationGroup();
                        if (s && 2 !== s.GroupType) {
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "业务设置了导航对象", ["名字", a
                                    .displayName
                                ]), n ? this.SwitchNavigationFocusWithDirtyCheck(o) : this
                                .SwitchNavigationFocus(o);
                            break
                        }
                    }
                }
        }
    }
    static ResetNavigationFocusForViewWithDirtyCheck() {
        Info_1.Info.IsInTouch() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "业务重置了导航对象"),
            this.SwitchNavigationFocus(void 0))
    }
    static SetNavigationFocusForViewSameGroup(i) {
        var t, a;
        Info_1.Info.IsInGamepad() && i?.IsValid() && (!(t = i?.GetOwner()
                ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass())) ||
            StringUtils_1.StringUtils.IsBlank(t.GroupName) || !(a = t.GetNavigationGroup()) || 2 === a
            .GroupType || (a = this.GetCurrentNavigationFocusListener()) && a.GroupName !== t.GroupName || (
                Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "业务设置了导航对象", ["名字", i
                    .displayName
                ]), this.SwitchNavigationFocus(t)))
    }
    static JBa(i) {
        var t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        t && t.HasGamepadControlMouse() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
            "引导设置了光标位置", ["名字", i.displayName]), t.UpdateMousePositionForGuide(i))
    }
    static SetNavigationFocusForGuide(i) {
        var t, a;
        Info_1.Info.IsInGamepad() && i?.IsValid() && ((t = i?.GetOwner()
                ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass())) ? ((a =
                    UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle()) && a
                .HasGamepadControlMouse() && this.JBa(i), StringUtils_1.StringUtils.IsBlank(t.GroupName) ||
                (a = t.GetNavigationGroup()) && 2 !== a.GroupType && (0 === a.GroupType ? (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "引导设置了导航对象", ["名字", i
                        .displayName]), this.SwitchNavigationFocusWithDirtyCheck(t)) : (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "引导设置了非导航对象", ["名字", i
                        .displayName
                    ]), ModelManager_1.ModelManager.UiNavigationModel.SetGuideFocusListener(t)))) : this
            .JBa(i))
    }
    static SetNavigationMousePositionForView(i) {
        var t;
        Info_1.Info.IsInGamepad() && i?.IsValid() && (t = UiNavigationViewManager_1.UiNavigationViewManager
            .GetCurrentViewHandle()) && t.HasGamepadControlMouse() && (Log_1.Log.CheckInfo() && Log_1.Log
            .Info("UiNavigation", 10, "业务设置了模拟光标位置", ["名字", i.displayName]), t.UpdateMousePositionByItem(i))
    }
    static MarkViewHandleRefreshNavigationDirtyByItem(i) {
        var t, a;
        Info_1.Info.IsInTouch() || i?.IsValid() && (t = i?.GetOwner()
                ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass())) && !StringUtils_1
            .StringUtils.IsBlank(t.GroupName) && (a = t.GetNavigationGroup()) && 2 !== a.GroupType && (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "业务刷新界面导航对象查找", ["名字", i.displayName]), t
                .PanelConfig?.ViewHandle?.MarkRefreshNavigationDirty())
    }
    static MarkViewHandleRefreshNavigationDirtyByListener(i) {
        Info_1.Info.IsInTouch() || i && i.PanelConfig?.ViewHandle?.MarkRefreshNavigationDirty()
    }
    static ResetNavigationFocusForGuide() {
        var i;
        Info_1.Info.IsInGamepad() && ((i = UiNavigationViewManager_1.UiNavigationViewManager
                .GetCurrentViewHandle()) && i.ResetNavigationFocusForGuide(), ModelManager_1.ModelManager
            .UiNavigationModel.ResetGuideFocusListener())
    }
    static GetNoneTagNavigateItemByUiItem(i) {
        var t = UE.LGUIBPLibrary.GetComponentsInChildren(i.GetOwner(), UE.TsUiNavigationBehaviorListener_C
            .StaticClass(), !0);
        if (t)
            for (let i = t.Num() - 1; 0 <= i; --i) {
                var a = t.Get(i);
                if (a.TagArray && !(0 < a.TagArray.Num()) && a.IsCanFocus()) return a.RootUIComp
            }
    }
    static GetFocusListenerInsideListenerByTag(i, t) {
        let a = i.InsideActorMap?.Get(t);
        a = a || i.GetOwner();
        var e = UE.LGUIBPLibrary.GetComponentsInChildren(a, UE.TsUiNavigationBehaviorListener_C.StaticClass(), !
            0);
        if (e)
            for (let i = e.Num() - 1; 0 <= i; --i) {
                var n = e.Get(i);
                if (n.TagArray?.Contains(t) && n.IsCanFocus()) return n
            }
    }
    static GetMarkBookActiveListenerList(a) {
        if (!a) return [];
        if (1 !== a?.GroupType) return [];
        var e = [];
        for (let i = 0, t = a.ListenerList.length; i < t; ++i) {
            var n = a.ListenerList[i];
            n.IsListenerActive() && e.push(n)
        }
        return e
    }
    static ActiveTextInput(i) {
        i = this.GetCurrentNavigationActiveListenerByTag(i);
        i && i.GetBehaviorComponent()
            .ActivateInputText()
    }
    static ActiveTextInputInside(i) {
        var t = this.GetCurrentNavigationFocusListener();
        t && (t = this.GetFocusListenerInsideListenerByTag(t, i)) && t.GetBehaviorComponent()
            .ActivateInputText()
    }
    static HandleCommonConsumeNavigation(i) {
        var t, a, e;
        StringUtils_1.StringUtils.IsBlank(i) || (a = this.QBo()) && (i = i ? a.GroupNameMap.Get(i) : a
            .NextGroupName, StringUtils_1.StringUtils.IsEmpty(i) || (t = (e = UiNavigationViewManager_1
                    .UiNavigationViewManager.GetCurrentViewHandle())
                .GetActiveNavigationGroupByNameCheckAll(i)) && (1 < t.ActiveListenerList.length ? this.tbo(
                    e, i) && (t.PrevGroupName = a.GroupName) : 1 === t.ActiveListenerList.length && (a = (
                        i = e.GetFocusListener())
                    .IsInScrollOrLayoutCanFocus(), e = t.ActiveListenerList[0], this.Dje(e), a) && !i
                .IsInScrollOrLayoutCanFocus() && this.MarkViewHandleRefreshNavigationDirty()))
    }
    static HandleCommonConsumeNavigationInside() {
        var i, t, a = this.GetCurrentNavigationFocusListener();
        a && (1 < (t = this.GetCanFocusInsideListenerList(a))
            .length ? (i = t[0], this.SwitchNavigationFocus(i)) : 1 === t.length && (i = a
                .IsInScrollOrLayoutCanFocus(), t = t[0], this.Dje(t), i) && !a
        .IsInScrollOrLayoutCanFocus() && this.MarkViewHandleRefreshNavigationDirty())
    }
    static IsGamepadHitListenerUseDrag() {
        return !!Info_1.Info.IsInGamepad() && UiNavigationViewManager_1.UiNavigationViewManager
            .GetCurrentViewHandle()
            .IsGamepadHitListenerUseDrag()
    }
    static SimulationPointerTrigger(i) {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor;
        t && (t.SimulationPointerTrigger(0, i), UiNavigationViewManager_1.UiNavigationViewManager
            .GetCurrentViewHandle()
            ?.SetGamepadMouseTrigger(i))
    }
    static GamepadControlMouseMoveForward(i) {
        var t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        t && t.SetGamepadMouseMoveForward(i)
    }
    static GamepadControlMouseMoveRight(i) {
        var t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        t && t.SetGamepadMouseMoveRight(i)
    }
    static RepeatCursorMove() {
        Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove()
    }
    static yMd() {
        return UiLayer_1.UiLayer.IsInMask() || !ModelManager_1.ModelManager.ReConnectModel.IsRpcEmpty()
    }
    static GetDynamicScrollListenerListByListener(i) {
        var a = i.GetNavigationGroup();
        if (!a) return [];
        var e = (i.ScrollProxy?.ScrollView)
            .DisplayItemArray,
            n = [];
        for (let i = 0, t = e.Num(); i < t; ++i) {
            var r = e.Get(i),
                r = UiNavigationNewController.hBd(r, a);
            n.push(...r)
        }
        return n
    }
    static NotifyNavigationMousePositionDragState(i) {
        var t;
        Info_1.Info.IsInTouch() || (t = UiNavigationViewManager_1.UiNavigationViewManager
        .GetCurrentViewHandle()) && t.NotifyNavigationMousePositionDragState(i)
    }
    static IsNavigationMousePositionDragging() {
        var i;
        return !Info_1.Info.IsInTouch() && !!(i = UiNavigationViewManager_1.UiNavigationViewManager
            .GetCurrentViewHandle()) && i.IsNavigationMousePositionDragging()
    }
    static SetLockUseDragState(i) {
        var t;
        Info_1.Info.IsInTouch() || (t = UiNavigationViewManager_1.UiNavigationViewManager
        .GetCurrentViewHandle()) && t.SetLockUseDragState(i)
    }
    static SetLockUseDragStateByPanelItem(i, t) {
        Info_1.Info.IsInTouch() || i?.IsValid() && (i = i?.GetOwner()
                ?.GetComponentByClass(TsUiNavigationPanelConfig_1.TsUiNavigationPanelConfig.StaticClass())) && i
            .ViewHandle?.SetLockUseDragState(t)
    }
    static GetMouseViewportPosition() {
        if (Info_1.Info.IsInGamepad()) {
            var i = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
            if (i) return i.GetMouseViewportPosition()
        }
    }
}
exports.UiNavigationNewController = UiNavigationNewController, (_a = UiNavigationNewController)
    .IsTickEvenPausedInternal = !0, UiNavigationNewController.DefaultPivot = Vector2D_1.Vector2D.Create(.5, .5),
    UiNavigationNewController.aGe = () => {
        var i = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem;
        i && (UiNavigationLogic_1.UiNavigationLogic.InitNavigationDelegate(LguiEventSystemManager_1
                .LguiEventSystemManager.LguiEventSystem), i.HighlightWhenMouseMoveOut = ConfigManager_1
            .ConfigManager.UiNavigationConfig.GetHighlightWhenMouseMoveOut(), UE.UISelectableComponent
            .SetShieldMobileHighlight(ConfigManager_1.ConfigManager.UiNavigationConfig.GetMobileHighlight()), UE
            .UISelectableComponent.SetShieldPCPress(ConfigManager_1.ConfigManager.UiNavigationConfig.GetPcPress()),
            ModelManager_1.ModelManager.InputDistributeModel?.AddInputDistributeTagChangedListener(
                InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag,
                UiNavigationNewController.jk_))
    }, UiNavigationNewController.Yfe = () => (UiNavigationLogic_1.UiNavigationLogic.ClearNavigationDelegate(
            LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem), ModelManager_1.ModelManager
        .InputDistributeModel?.RemoveInputDistributeTagChangedListener(InputDistributeDefine_1.inputDistributeTagDefine
            .UiInputRoot.NavigationTag, UiNavigationNewController.jk_), !0), UiNavigationNewController.jk_ = (i, t) => {
        t || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "导航的输入分发被删除,需要抬起持续输入的按钮"),
            UiNavigationJoystickInput_1.UiNavigationJoystickInput.ResetJoystickActionInput())
    }, UiNavigationNewController.cEa = (i, t) => {
        2 !== i && 1 !== i || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "输入总类型发生变更,需要抬起持续输入的按钮"),
            UiNavigationJoystickInput_1.UiNavigationJoystickInput.ResetJoystickActionInput())
    }, UiNavigationNewController.XBo = (i, t) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "[InputChange]输入类型改变!", ["last", i], ["now", t]),
            ModelManager_1.ModelManager.UiNavigationModel.InputControllerModeChange(), UiNavigationLogic_1
            .UiNavigationLogic.HandleInputControllerTypeChange(), UiNavigationLogic_1.UiNavigationLogic
            .ForceChangeInputType()
    }, UiNavigationNewController.$Bo = i => {
        Info_1.Info.IsInGamepad() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
                "[InputChange]输入类型改变!", ["InputType", i]), UiNavigationLogic_1.UiNavigationLogic
            .HandleInputControllerTypeChange())
    }, UiNavigationNewController.YBo = (i, t) => {
        UiNavigationJoystickInput_1.UiNavigationJoystickInput.TriggerActionInputTick(i, t)
    }, UiNavigationNewController.JBo = () => {
        var i = ModelManager_1.ModelManager.UiNavigationModel;
        i && i.GuideFocusListener && (_a.Dje(i.GuideFocusListener), _a.ResetNavigationFocusForGuide())
    };
//# sourceMappingURL=UiNavigationNewController.js.map
