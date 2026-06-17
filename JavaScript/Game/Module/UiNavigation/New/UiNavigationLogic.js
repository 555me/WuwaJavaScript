"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationLogic = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    TsUiNavigationBehaviorListener_1 = require("./TsUiNavigationBehaviorListener"),
    UiNavigationGlobalData_1 = require("./UiNavigationGlobalData"),
    UiNavigationModeModule_1 = require("./UiNavigationModeModule"),
    UiNavigationViewManager_1 = require("./UiNavigationViewManager");
class UiNavigationLogic {
    static InitNavigationDelegate(i) {
        i.TryFindNavigationDelegate.Bind(UiNavigationLogic.TryFindNavigationDelegate)
    }
    static ClearNavigationDelegate(i) {
        i.TryFindNavigationDelegate.Unbind()
    }
    static efc(i, e) {
        if (i.Horizontal) {
            if (2 === e || 1 === e) return !0
        } else if (4 === e || 3 === e) return !0;
        return !1
    }
    static oj1(i, e) {
        return !(!e || (!e.SlideToRightOrDown || !i) && (!e.SlideToLeftOrTop || i))
    }
    static j2m(i, e, a) {
        var t = i.ScrollProxy?.ScrollView,
            i = i.GetNavigationGroup(),
            n = 2 === a || 4 === a;
        this.oj1(n, i) && this.efc(t, a) && (e ? UiNavigationModeModule_1.UiNavigationModeModule
            .FindOppositeNavigationResult.IsOppositeNavigationPositive || (t?.SetScrollProgress(n ? 0 : 1),
                ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove(), UiNavigationViewManager_1
                .UiNavigationViewManager.RefreshCurrentHotKey()) : (t?.SetScrollProgress(!n ? 0 : 1),
                ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove(), UiNavigationViewManager_1
                .UiNavigationViewManager.RefreshCurrentHotKey()))
    }
    static H2m(i, e, a) {
        var t = e.GetNavigationGroup(),
            t = e.ScrollProxy?.ScrollView?.Horizontal ? t.HorizontalWrapMode : t.VerticalWrapMode,
            n = e.ScrollProxy?.ScrollView,
            a = (2 === a || 4 === a) !== UiNavigationModeModule_1.UiNavigationModeModule
            .FindOppositeNavigationResult.IsOppositeNavigationPositive;
        n.NavigateScrollToUIItem(e?.GetRootComponent(), a, t)
    }
    static TBo(i, e, a) {
        i?.HasNormalScrollView() && UiNavigationLogic.j2m(i, e, a), e?.HasDynamicScrollView() && UiNavigationLogic
            .H2m(i, e, a)
    }
    static LBo(i) {
        i && AudioSystem_1.AudioSystem.PostEvent("play_ui_gamepad_navigation_common")
    }
    static DBo(e, a) {
        if (e && e.PanelConfig?.IsAllowNavigate() && e.GetNavigationComponent()
            .CheckFindNavigationBefore()) {
            let i = void 0;
            var t = e.GetNavigationGroup(),
                t = (i = 0 === t?.GroupType ? UiNavigationLogic.RBo(e, a, t.AllowNavigationInSelfDynamic) : e
                    .FindNavigation(a), UiNavigationLogic.UBo(i));
            if (e.GetNavigationComponent()
                .CheckFindNavigationAfter(t)) return t
        }
    }
    static RBo(i, e, a) {
        e = i.FindNavigation(e);
        return !a && (a = this.UBo(e)) && (void 0 === i.ScrollViewActor && void 0 === a.ScrollViewActor &&
            void 0 === i.LayoutActor && void 0 === a.LayoutActor || i.ScrollViewActor !== a.ScrollViewActor || i
            .LayoutActor !== a.LayoutActor) ? i.GetSceneComponent() : e
    }
    static UBo(i) {
        return i?.GetOwner()
            ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.TsUiNavigationBehaviorListener.StaticClass())
    }
    static FindUiNavigationPanelConfig(i) {
        let e = i.GetAttachParentActor(),
            a = void 0;
        for (; void 0 !== e && !(a = e.GetComponentByClass(UE.TsUiNavigationPanelConfig_C.StaticClass()));) e = e
            .GetAttachParentActor();
        return a
    }
    static FindUpNavigationListener(i) {
        let e = i.GetAttachParentActor(),
            a = void 0;
        for (; void 0 !== e;) {
            if (e.GetComponentByClass(UE.TsUiNavigationPanelConfig_C.StaticClass())) break;
            if (a = e.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass())) break;
            e = e.GetAttachParentActor()
        }
        return a
    }
    static BindHotKeyComponentAction(i, e) {
        var a, t = ModelManager_1.ModelManager.UiNavigationModel;
        t && (a = i.GetActionName()) && (t = t.GetOrAddActionHotKeyComponentSet(a), e ? (t.size <= 0 &&
            InputDistributeController_1.InputDistributeController.BindAction(a, UiNavigationLogic.bMe), t
            .has(i) || t.add(i)) : t.size <= 0 || (t.delete(i), t.size <= 0 && InputDistributeController_1
            .InputDistributeController.UnBindAction(a, UiNavigationLogic.bMe)))
    }
    static BindHotKeyComponentAxis(i, e) {
        var a, t = ModelManager_1.ModelManager.UiNavigationModel;
        t && (a = i.GetAxisName()) && (t = t.GetOrAddAxisHotKeyComponentsSet(a), e ? (t.size <= 0 &&
            InputDistributeController_1.InputDistributeController.BindAxis(a, UiNavigationLogic.ABo), t.has(
                i) || t.add(i)) : t.size <= 0 || (t.delete(i), t.size <= 0 && InputDistributeController_1
            .InputDistributeController.UnBindAxis(a, UiNavigationLogic.ABo)))
    }
    static HasActiveListenerInGroup(a) {
        if (a)
            for (let i = 0, e = a.ListenerList.length; i < e; ++i)
                if (a.ListenerList[i].IsListenerActive()) return !0;
        return !1
    }
    static UpdateNavigationListener(i) {
        var e = ModelManager_1.ModelManager.UiNavigationModel;
        e && (LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem.navigationComponent = i?.RootUIComp, e
            .SetCursorFollowItem(i), this.MemoryGroupConfigLastSelect(i), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.UpdateNavigationListener))
    }
    static UpdateSameNavigationListener(i) {
        var e;
        LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem.navigationComponent === i.RootUIComp && (e =
            ModelManager_1.ModelManager.UiNavigationModel) && (e.SetCursorFollowItem(i), this
            .MemoryGroupConfigLastSelect(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .UpdateNavigationListener))
    }
    static MemoryGroupConfigLastSelect(i) {
        var e;
        i && ((e = i.GetNavigationGroup()) ? e.SelectableMemory && (e.LastSelectListener = i) : Log_1.Log
            .CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "[MemoryGroupConfigLastSelect]查找不到当前导航的导航组,逻辑上有问题"))
    }
    static HandleInputControllerTypeChange() {
        var i, e = Info_1.Info.IsInGamepad(),
            a = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor;
        a && a.GetPointerEventData(0) ? (i = !(i = UiNavigationViewManager_1.UiNavigationViewManager
                .GetCurrentViewHandle()) || i.GetCurrentPanel()
            ?.AllowNavigateInKeyBoard, e ? (a.SetIsUseMouse(!1), a.SwitchToNavigationInputType(), a
                .UpdateNavigationListener(void 0), ModelManager_1.ModelManager.UiNavigationModel.SetIsUseMouse(!
                    1), i || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ResetNavigationListener)) :
            i ? ModelManager_1.ModelManager.UiNavigationModel.SetIsUseMouse(!e) : (ModelManager_1.ModelManager
                .UiNavigationModel.SetIsUseMouse(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .ResetNavigationListener))) : ModelManager_1.ModelManager.UiNavigationModel.SetIsUseMouse(!
            e)
    }
    static ForceChangeInputType() {
        var i;
        Info_1.Info.IsInKeyBoard() && (i = UiNavigationViewManager_1.UiNavigationViewManager
        .GetCurrentViewHandle()) && !i.GetCurrentPanel()
            .IsAllowNavigate() && (i = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor) &&
            1 === i.GetPointerEventData(0)
            .inputType && i.SetIsForceChange(!0)
    }
    static ExecuteInputNavigation(i, e) {
        1 === e ? this.wut && (this.wut = !1, LguiEventSystemManager_1.LguiEventSystemManager.InputNavigation(i,
            1)) : (e = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle()) && e
            .GetFocusListener() && (this.wut = !0, LguiEventSystemManager_1.LguiEventSystemManager.InputNavigation(
                i, 0))
    }
    static ExecuteInterfaceMethod(i, e, ...a) {
        e in i && "function" == typeof i[e] && i[e](...a)
    }
}
exports.UiNavigationLogic = UiNavigationLogic, (_a = UiNavigationLogic)
    .TryFindNavigationDelegate = (i, e) => {
        var a;
        return 0 !== i || e ? UiNavigationGlobalData_1.UiNavigationGlobalData.IsBlockNavigation ? void 0 : (e = e ? e
                .GetRootComponent() : LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem
                .navigationComponent, e = UiNavigationLogic.UBo(e), a = UiNavigationLogic.DBo(e, i), (e.PanelConfig
                    ?.CanOverrideFindNavigation(i, e, a) ? e.PanelConfig?.HandleOverrideFindNavigation(i, e, a) : (_a
                        .TBo(e, a, i), _a.LBo(a), a))
                ?.GetSceneComponent()) : LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem
            .navigationComponent
    }, UiNavigationLogic.bMe = (i, e) => {
        var a = ModelManager_1.ModelManager.UiNavigationModel;
        if (a) {
            a = a.GetActionHotKeyComponentSet(i);
            for (const t of new Set(a)) t.IsHotKeyActive() && (0 === e ? t.Press() : t.Release())
        }
    }, UiNavigationLogic.ABo = (i, e) => {
        var a = ModelManager_1.ModelManager.UiNavigationModel;
        if (a) {
            a = a.GetAxisHotKeyComponentSet(i);
            for (const t of new Set(a)) t.IsAllowTickContinue() && t.InputAxis(i, e)
        }
    }, UiNavigationLogic.wut = !1;
//# sourceMappingURL=UiNavigationLogic.js.map
