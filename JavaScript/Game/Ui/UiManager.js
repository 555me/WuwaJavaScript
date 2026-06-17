"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiManager = void 0;
const cpp_1 = require("cpp"),
    CustomPromise_1 = require("../../Core/Common/CustomPromise"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    Stats_1 = require("../../Core/Common/Stats"),
    Time_1 = require("../../Core/Common/Time"),
    EventCSharpBridge_1 = require("../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    GlobalData_1 = require("../GlobalData"),
    ModelManager_1 = require("../Manager/ModelManager"),
    ScrollingTipsController_1 = require("../Module/ScrollingTips/ScrollingTipsController"),
    UiCameraAnimationController_1 = require("../Module/UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../Module/UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../Module/UiComponent/UiSceneManager"),
    UiNavigationViewManager_1 = require("../Module/UiNavigation/New/UiNavigationViewManager"),
    LguiUtil_1 = require("../Module/Util/LguiUtil"),
    UiPopFrameView_1 = require("./Base/UiPopFrameView"),
    UiTimeDilation_1 = require("./Base/UiTimeDilation"),
    UiViewFloatContainer_1 = require("./Container/Float/UiViewFloatContainer"),
    UiViewListContainer_1 = require("./Container/UiViewListContainer"),
    UiViewPlotStackContainer_1 = require("./Container/UiViewPlotStackContainer"),
    UiViewSetContainer_1 = require("./Container/UiViewSetContainer"),
    UiViewStackContainer_1 = require("./Container/UiViewStackContainer"),
    CsUiDefine_1 = require("./CsUiProxy/Define/CsUiDefine"),
    CsUiLife_1 = require("./CsUiProxy/Define/CsUiLife"),
    UiConfig_1 = require("./Define/UiConfig"),
    UiLayerType_1 = require("./Define/UiLayerType"),
    LguiEventSystemManager_1 = require("./LguiEventSystem/LguiEventSystemManager"),
    UiActorPool_1 = require("./UiActorPool"),
    UIGlobalMaterialParam_1 = require("./UIGlobalMaterialParam"),
    UiLayer_1 = require("./UiLayer"),
    UiModel_1 = require("./UiModel");
class UiManager {
    static get IsInited() {
        return 2 === UiManager.Ife
    }
    static pF_(i, e = void 0, a, r, n = !0, o = 0, t = !1) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpenViewBegined, i), UiManager.OpenViewAsync(i, e,
                a, n, o, t)
            .then(e => {
                void 0 !== e ? (r?.(!0, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16,
                    "[OpenView]流程执行成功", ["ViewName", i], ["ViewId", e])) : (r?.(!1, 0), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OpenViewFail, i), Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("UiCore", 16, "[OpenView]流程执行失败", ["ViewName", i]))
            }, e => {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16,
                        "[OpenView]流程执行异常", e, ["error", e.message], ["ViewName", i]) : Log_1.Log
                .CheckError() && Log_1.Log.Error("UiCore", 16, "[OpenView]流程执行异常", ["ViewName", i], ["error",
                        e]), r?.(!1, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpenViewFail,
                        i)
            })
    }
    static OpenView(e, i = void 0, a) {
        UiManager.pF_(e, i, void 0, a)
    }
    static OpenViewWithLayer(e, i, a = void 0, r) {
        UiManager.pF_(e, a, i, r)
    }
    static OpenViewByPlot(e, i = void 0, a) {
        0 < (UiConfig_1.UiConfig.TryGetViewInfo(e)
            .Type & UiLayerType_1.NORMAL_PLOT_CONTAINER_TYPE) ? UiManager.OpenViewWithLayer(e, UiLayerType_1
            .ELayerType.Plot, i, a) : UiManager.OpenView(e, i, a)
    }
    static async OpenViewAsync(e, i = void 0, a, r = !0, n = 0, o = !1) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[OpenViewAsync]请求打开界面", ["界面名称", e]);
        var t = !!i && i?.IsMultipleView;
        if (UiManager.iVe(e, t, i)) {
            t = UiManager.BCr(e, i, a, o);
            if (r && (o = t.GetViewId() - 1, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                    .OpenViewRedirectToCs, e, o, n, a ?? 0)), t) {
                t.OpenParam = i, t.OpenPromise = new CustomPromise_1.CustomPromise;
                r = await Promise.all([UiManager.bCr.get(t.Info.GetContainerLayerType())
                    .OpenViewAsync(t), t.OpenPromise.Promise
                ]);
                if (t.OpenPromise = void 0, r[1]) return t.TryEmitInterruptOpExitView(), !0 === t.Info
                    ?.IsFullScreen ? cpp_1.FKuroPerfSightHelper.BeginExtTag(
                        `UiViewInFullScreen[${t.Info.Name}]`) : !1 === t.Info?.IsFullScreen && cpp_1
                    .FKuroPerfSightHelper.BeginExtTag(`UiViewInWindow[${t.Info.Name}]`), t.GetViewId();
                Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[OpenViewAsync]打开界面失败, 界面在缓存队列中被清理", ["name",
                    e
                ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[OpenViewAsync]打开界面失败, 注册界面失败", ["name",
                e
            ])
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[OpenViewAsync]打开界面失败, 不满足界面打开条件", ["界面名称",
            e])
    }
    static CloseView(i, a, e = !0) {
        UiManager.CloseViewAsync(i, e)
            .then(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[CloseView]流程执行成功", ["ViewName", i]), a?.
                    (!0)
            }, e => {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16,
                        "[CloseView]流程执行异常", e, ["error", e.message], ["ViewName", i]) : Log_1.Log
                .CheckError() && Log_1.Log.Error("UiCore", 16, "[CloseView]流程执行异常", ["ViewName", i], ["error",
                        e]), a?.(!1)
            })
    }
    static async CloseViewAsync(e, i = !0) {
        var a = this.Ncr.get(e);
        if (!a) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16, "[CloseViewAsync]关闭界面失败, 界面不存在", [
            "界面名称", e
        ]), !1;
        const r = [];
        return a.forEach(e => r.push(UiManager.CloseViewImplementAsync(e, i))), (await Promise.all(r))
            .every(e => e)
    }
    static CloseViewById(i, a) {
        UiManager.CloseViewByIdAsync(i)
            .then(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[CloseViewById]流程执行成功", ["viewId", i]), a
                    ?.(!0)
            }, e => {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16,
                    "[CloseViewById]流程执行异常", e, ["error", e.message], ["viewId", i]) : Log_1.Log
                .CheckError() && Log_1.Log.Error("UiCore", 16, "[CloseViewById]流程执行异常", ["viewId", i], [
                    "error", e
                ]), a?.(!1)
            })
    }
    static async CloseViewByIdAsync(e) {
        var i = this.qCr.get(e);
        return i ? UiManager.CloseViewImplementAsync(i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16,
            "[CloseViewByIdAsync]关闭界面失败, 界面不存在", ["viewId", e]), !1)
    }
    static async CloseViewImplementAsync(e, i = !0, a = !1) {
        var r = e.Info;
        return i && EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.CloseViewRedirectToCs, r
                .Name, e.GetViewId(), a), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16,
                "[CloseViewAsync]请求关闭界面", ["界面名称", r.Name], ["ViewId", e.GetViewId()]), e.OpenPromise && e
            .OpenPromise.SetResult(!0), e.ClosePromise || (e.ClosePromise = new CustomPromise_1.CustomPromise),
            await UiManager.bCr.get(e.Info.GetContainerLayerType())
            .CloseViewAsync(e), await e.ClosePromise?.Promise, e.ClosePromise = void 0, Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("UiCore", 16, "[CloseViewAsync]关闭界面成功", ["界面名称", r.Name], ["ViewId", e.GetViewId()]), !
            0 === e.Info?.IsFullScreen ? cpp_1.FKuroPerfSightHelper.EndExtTag(
            `UiViewInFullScreen[${e.Info.Name}]`) : !1 === e.Info?.IsFullScreen && cpp_1.FKuroPerfSightHelper
            .EndExtTag(`UiViewInWindow[${e.Info.Name}]`), !0
    }
    static CloseAndOpenView(i, a, e = void 0, r, n = !0) {
        UiManager.CloseAndOpenViewAsync(i, a, e, n)
            .then(() => {
                r?.(!0)
            }, e => {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16,
                    "[CloseAndOpenView]流程执行异常", e, ["error", e.message], ["closeViewName", i], [
                        "openViewName", a
                    ]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[CloseAndOpenView]流程执行异常",
                    ["closeViewName", i], ["openViewName", a], ["error", e]), r?.(!1)
            })
    }
    static async CloseAndOpenViewAsync(e, i, a, r = !0) {
        var n, o;
        return UiConfig_1.UiConfig.TryGetViewInfo(i)
            .Type !== UiLayerType_1.ELayerType.Normal ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16,
                "[CloseAndOpenViewAsync]非栈容器的界面不允许使用该接口"), !1) : (n = UiManager.GCr(e)) ? (o = !!a && a
                ?.IsMultipleView, UiManager.iVe(i, o, a) ? ((o = UiManager.BCr(i, a))
                    .OpenParam = a, a = UiManager.bCr.get(UiLayerType_1.ELayerType.Normal), r && (r = o
                    .GetViewId() - 1, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                            .CloseAndOpenRedirectToCs, e, i, r)), await a.CloseAndOpenNewAsync(n, o), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("UiCore", 16, "[CloseAndOpenView]流程执行成功", ["closeViewName", e], [
                        "openViewName", i
                    ]), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16,
                    "[CloseAndOpenView]流程执行失败, 不满足界面打开条件", ["closeViewName", e], ["openViewName", i]), !1)) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[CloseAndOpenViewAsync]未找到待关闭界面", [
                    "closeViewName", e
                ]), !1)
    }
    static async PreOpenViewAsync(e, i = !0) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[OpenViewAsync]请求预打开界面", ["界面名称", e]);
        var a = UiManager.BCr(e);
        if (a) return i && EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                .PreOpenViewAsyncRedirectToCs, e, a.GetViewId() - 1), a.OnPreOpen(), UiManager.NCr.set(a
                .GetViewId(), a), await UiManager.bCr.get(a.Info.GetContainerLayerType())
            .PreOpenViewAsync(a), a.GetViewId();
        Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[OpenViewAsync]打开界面失败, 注册界面失败", ["name", e])
    }
    static async OpenViewAfterPreOpenedAsync(e, i, a = !0) {
        var r, n, o = UiManager.NCr.get(e);
        return !(!o || (r = o.Info.Name, Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16,
                "[OpenViewAfterPreOpenedAsync](已预打开过)请求打开界面", ["界面名称", r]), n = !!i && i?.IsMultipleView,
            UiManager.iVe(r, n, i) ? (a && EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1
                    .EEventName.OpenViewAfterPreOpenedAsyncToCs, e), o.OpenParam = i, o.OpenPromise =
                new CustomPromise_1.CustomPromise, UiManager.RemovePreOpenView(e), await Promise.all([
                    UiManager.bCr.get(o.Info.GetContainerLayerType())
                    .OpenViewAfterPreOpenedAsync(o), o.OpenPromise.Promise
                ]), o.OpenPromise = void 0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16,
                "[OpenViewAfterPreOpenedAsync](已预打开过)打开界面失败, 不满足界面打开条件", ["界面名称", r]), 1)))
    }
    static RemovePreOpenView(e) {
        UiManager.NCr.delete(e)
    }
    static hPn() {
        for (const e of UiManager.NCr.values()) try {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "[Clear] 尝试执行销毁的界面", ["Name", e.constructor
                .name
            ], ["ComponentId", e.ComponentId]), e.OnOpenAfterPreOpened(), e.ClearAsync()
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 10,
                    "界面同步关闭异常,业务变量可能未初始化完成,需要关注", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log
                .Error("UiCore", 10, "界面同步关闭异常,业务变量可能未初始化完成,需要关注", ["error", e])
        }
        UiManager.NCr.clear()
    }
    static IsViewShow(e) {
        e = UiManager.Ncr.get(e);
        if (e)
            for (const i of e) {
                if (i.IsPreOpening) return !1;
                if (i.IsShowOrShowing) return !0
            }
        return !1
    }
    static IsViewOpen(e) {
        e = UiManager.Ncr.get(e);
        if (e)
            for (const i of e) {
                if (i.IsPreOpening) return !1;
                if (i.WaitToDestroy) return !1;
                if (!i.IsDestroyOrDestroying && !i.IsHideOrHiding) return !0
            }
        return !1
    }
    static IsViewCreating(e) {
        e = UiManager.Ncr.get(e);
        if (e)
            for (const i of e)
                if (i.IsCreating) return !0;
        return !1
    }
    static IsViewDestroying(e) {
        e = UiManager.Ncr.get(e);
        if (e)
            for (const i of e)
                if (i.IsDestroying) return !0;
        return !1
    }
    static IsViewHide(e) {
        e = UiManager.Ncr.get(e);
        if (e)
            for (const i of e)
                if (i.IsHideOrHiding) return !0;
        return !1
    }
    static OCr() {
        UiManager.bCr.clear(), UiManager.bCr.set(UiLayerType_1.ELayerType.HUD, new UiViewSetContainer_1
            .UiViewSetContainer(UiModel_1.UiModel.HudMap));
        var e = new UiViewStackContainer_1.UiViewStackContainer(UiModel_1.UiModel.NormalStack);
        UiManager.bCr.set(UiLayerType_1.ELayerType.Normal, e), UiManager.bCr.set(UiLayerType_1.ELayerType.CG, e),
            UiManager.bCr.set(UiLayerType_1.ELayerType.Plot, new UiViewPlotStackContainer_1.UiViewPlotContainer(
                UiModel_1.UiModel.PlotNormalStack)), UiManager.bCr.set(UiLayerType_1.ELayerType.Pop,
                new UiViewListContainer_1.UiViewListContainer(UiModel_1.UiModel.PopList)), UiManager.bCr.set(
                UiLayerType_1.ELayerType.Float, new UiViewFloatContainer_1.UiViewFloatContainer(UiModel_1.UiModel
                    .FloatQueueMap, UiModel_1.UiModel.ShowViewMap, UiModel_1.UiModel.HideViewMap)), UiManager.bCr
            .set(UiLayerType_1.ELayerType.Guide, new UiViewListContainer_1.UiViewListContainer(UiModel_1.UiModel
                .GuideList)), UiManager.bCr.set(UiLayerType_1.ELayerType.Loading, new UiViewSetContainer_1
                .UiViewSetContainer(UiModel_1.UiModel.LoadingMap)), UiManager.bCr.set(UiLayerType_1.ELayerType
                .NetWork, new UiViewListContainer_1.UiViewListContainer(UiModel_1.UiModel.NetWorkList)), Info_1.Info
            .IsBuildShipping || UiManager.bCr.set(UiLayerType_1.ELayerType.Debug, new UiViewSetContainer_1
                .UiViewSetContainer(UiModel_1.UiModel.DebugMap))
    }
    static dde() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ExitNormalQueueState, UiManager.FCr), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, UiManager.VCr), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.DisActiveBattleView, UiManager.HCr), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OpenViewRedirectToTs, UiManager.CsNotifyOpenTsView), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CloseViewRedirectToTs, UiManager.CsNotifyCloseTsView),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HideViewRedirectToTs, UiManager
                .CsNotifyHideTsView), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PreOpenViewAsyncRedirectToTs, UiManager.sEm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsNotifyTsViewOnCreateAsync, UiManager.aEm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsNotifyTsBeforeStartAsync, UiManager.hEm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsNotifyTsOnBeforeHideAsync, UiManager.lEm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsNotifyTsOnPlayingStartSequenceAsync, UiManager._Em), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CsNotifyTsOnPlayingCloseSequenceAsync, UiManager.uEm), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsNotifyTsOnBeforeShowAsyncImplementImplement, UiManager.cEm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestTsOpenView, this.dEm), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ResetToViewRedirectToTs, this.CsNotifyResetToView),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseAndOpenRedirectToTs, this
                .CloseAndOpenRedirectToTs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.StackOpenView,
                this.OUp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.StackCloseView, this.FUp)
    }
    static NUp() {
        var e = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)
            ?.Info?.Name;
        void 0 !== e && UiManager.VUp !== e && (UiManager.VUp = e, EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnNormalTopViewChange, e))
    }
    static ResetToBattleView(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "重置回到主界面"), UiManager.bCr.get(UiLayerType_1.ELayerType
                .Pop)
            .CloseAllView(), UiManager.NormalResetToView(UiModel_1.UiModel.MainViewName, e), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnResetToBattleView)
    }
    static NormalResetToView(i, a, e = !0) {
        UiManager.NormalResetToViewAsync(i, e)
            .then(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[NormalResetToView]流程执行成功", ["ViewName",
                    i
                ]), a?.(!0)
            }, e => {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16,
                        "[NormalResetToView]流程执行异常", e, ["error", e.message], ["ViewName", i]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("UiCore", 16, "[NormalResetToView]流程执行异常", ["ViewName", i],
                        ["error", e]), a?.(!1)
            })
    }
    static async NormalResetToViewAsync(e, i = !0) {
        i && EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.ResetToViewRedirectToCs, e);
        var i = UiManager.bCr.get(UiLayerType_1.ELayerType.Normal),
            a = UiManager.GCr(e);
        a ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[NormalResetToView]重置到界面", ["viewName", e]),
            await i.ResetToViewAsync(a)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16, "未找到待重置界面", [
            "viewName", e
        ])
    }
    static CloseHistoryRingView(i, a) {
        UiManager.CloseHistoryRingViewAsync(i)
            .then(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[CloseHistoryRingView]流程执行成功", [
                    "ViewName", i
                ]), a?.(!0)
            }, e => {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16,
                        "[CloseHistoryRingView]流程执行异常", e, ["error", e.message], ["ViewName", i]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("UiCore", 16, "[CloseHistoryRingView]流程执行异常", ["ViewName",
                        i
                    ], ["error", e]), a?.(!1)
            })
    }
    static async CloseHistoryRingViewAsync(e) {
        var i = UiManager.bCr.get(UiLayerType_1.ELayerType.Normal);
        void 0 !== i && await i.CloseHistoryRingViewAsync(e)
    }
    static AddTickView(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[AddTickView] 添加界面Tick", ["name", e.constructor
            .name]), UiManager.jCr.add(e)
    }
    static RemoveTickView(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[RemoveTickView] 移除界面Tick", ["name", e.constructor
            .name
        ]), UiManager.jCr.delete(e)
    }
    static BCr(i, a, r, n = !1) {
        var o = UiConfig_1.UiConfig.TryGetViewInfo(i);
        if (o) {
            o.SetContainerLayerType(r);
            let e = CsUiDefine_1.CsUiDefine.IsRedirectToCs(i);
            n && (e = !0);
            var r = UiConfig_1.UiConfig.GetCsViewProxyInfo(),
                n = new(e ? r : o)
                .Ctor(o);
            return e && (n.CsUiLife = new CsUiLife_1.CsUiLife, n.IsCsViewProxy = !0), UiConfig_1.UiConfig
                .RewritePath(o, n, a), UiConfig_1.UiConfig.RewritePopFrameType(o, n, a), n.InitRootActorLoadInfo(),
                0 < o.CommonPopBg && !e && (r = new UiPopFrameView_1.UiPopFrameView(o), n.ChildPopView = r, n
                    .AddChild(r)), UiManager.WCr(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .CreateViewInstance, n), n
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "界面信息viewInfo获取失败", ["name", i])
    }
    static KCr() {
        UiManager.bCr.get(UiLayerType_1.ELayerType.Float)
            .StartWaitingNormalView()
    }
    static GCr(e) {
        e = this.Ncr.get(e);
        if (e && 0 !== e.size)
            for (const i of e.values()) return i
    }
    static async Initialize() {
        GlobalData_1.GlobalData.World ? 0 === UiManager.Ife && (UiManager.IsClear = !1, UiManager.Ife = 1, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("UiCore", 16, "[Initialize]初始化UiManager"), await Promise.all([
                UiLayer_1.UiLayer.Initialize(), LguiEventSystemManager_1.LguiEventSystemManager.Initialize()
            ]), await UiActorPool_1.UiActorPool.Init(), UiManager.OCr(), UiNavigationViewManager_1
            .UiNavigationViewManager.Initialize(), await UIGlobalMaterialParam_1.UiGlobalMaterialParam
            .InitAsync(), UiManager.VUp = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)
            ?.Info?.Name, UiManager.dde(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .UiManagerInit), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                .OnTsUiManagerInit), UiManager.Ife = 2) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore",
            16, "游戏世界不存在")
    }
    static LockOpen() {
        LguiUtil_1.LguiUtil.SetActorIsPermanent(UiLayer_1.UiLayer.UiRoot, !0, !0), UiManager.QCr = !0, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("UiCore", 16, "[UIManager.UnLockOpen] 禁止打开界面")
    }
    static UnLockOpen() {
        UiManager.QCr = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[UIManager.UnLockOpen] 恢复打开界面")
    }
    static get IsLockOpen() {
        return UiManager.QCr
    }
    static async J$_(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
            "[UIManager.ClearAsync] ClearNonNormalAndPlotContainerView");
        for (var [i, a] of UiManager.bCr) 0 < (i & UiLayerType_1.NORMAL_PLOT_CONTAINER_TYPE) || a.ClearContainer(e);
        var r = [];
        for (const n of UiManager.qCr.values()) n.IsCsViewProxy || n.Info?.IsPermanent || 0 < (n.Info.Type &
            UiLayerType_1.NORMAL_PLOT_CONTAINER_TYPE) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
            "[UIManager.ClearAsync] 需要等待销毁的界面-非stack plot容器", ["Name", n.constructor.name], ["ComponentId",
                n.ComponentId
            ]), r.push(n.DeadPromise?.Promise));
        await Promise.all(r)
    }
    static async Z$_(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
            "[UIManager.ClearAsync] ClearNormalAndPlotContainerView");
        var i = UiManager.bCr.get(UiLayerType_1.ELayerType.Normal);
        0 < UiModel_1.UiModel.PlotNormalStack.Size && UiManager.ResumeNormalContainerInClear(), UiManager.hPn(),
            await i.BeforeClearContainerAsync(e);
        UiManager.bCr.get(UiLayerType_1.ELayerType.Plot)
            .ClearContainer(e), i.ClearContainer(e);
        var a = [];
        for (const r of UiManager.qCr.values()) r.IsCsViewProxy || r.Info.IsPermanent || (r.Info.Type &
            UiLayerType_1.NORMAL_PLOT_CONTAINER_TYPE) <= 0 || e && UiModel_1.UiModel.SeamlessStackWhileList.has(
            r.Info.Name) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
            "[UIManager.ClearAsync] 需要等待销毁的界面-Stack和Plot容器", ["Name", r.constructor.name], ["ComponentId", r
                .ComponentId
            ]), a.push(r.DeadPromise?.Promise));
        await Promise.all(a)
    }
    static async eW_(e) {
        e && (e = UiModel_1.UiModel.NormalStack.Peek()) && e.IsHideOrHiding && (Log_1.Log.CheckInfo() && Log_1.Log
            .Info("UiCore", 10, "[UIManager.ClearAsync] ResumeNormalViewInClear", ["ViewName", e.Info?.Name]),
            await UiManager.bCr.get(UiLayerType_1.ELayerType.Normal)
            .ShowViewByPlot())
    }
    static tW_() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "[UIManager.ClearAsync] ClearUiCameraAnimation");
        try {
            UiCameraAnimationManager_1.UiCameraAnimationManager.ClearDisplay()
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Game", 3,
                "[Game.LeaveLevel] 调用UiCameraAnimationManager.ResetUiCameraAnimationManager异常。", e, ["error", e
                    .message
                ]) : Log_1.Log.CheckError() && Log_1.Log.Error("Game", 3,
                "[Game.LeaveLevel] 调用UiCameraAnimationManager.ResetUiCameraAnimationManager异常。", ["error", e])
        }
    }
    static async ClearAsync(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "[UIManager.ClearAsync] 清理UIManager 开始"), await this
            .J$_(e), await this.Z$_(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnUiManagerClearAsync), UiActorPool_1.UiActorPool.ClearPool(), UiSceneManager_1.UiSceneManager
            .Clear(), this.tW_(), UiManager.eW_(e), UiManager.IsClear = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "UiCore", 16, "[UIManager.ClearAsync] 清理UIManager 完成")
    }
    static Tick(e) {
        UiManager.fbo.Start();
        var i = e * (Time_1.Time.InverseSelfCenteredTimeDilation ?? 1);
        for (const a of this.jCr) a.Tick(i);
        UiActorPool_1.UiActorPool.Tick(i), UiManager.fbo.Stop()
    }
    static AfterTick(e) {
        for (const i of this.jCr) i.AfterTick(e)
    }
    static iVe(e, i = !1, a = void 0) {
        if (GlobalData_1.GlobalData.IsSceneClearing && !UiConfig_1.UiConfig.CanOpenWhileClearSceneViewNameSet.has(
            e)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16, "[CanOpenView] 退出场景清理时不允许打开UI界面", [
            "ViewName", e
        ]), !1;
        if (UiManager.QCr) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16,
            "[CanOpenView] 无缝加载期间不允许打开UI界面", ["ViewName", e]), !1;
        var r = UiConfig_1.UiConfig.TryGetViewInfo(e);
        if (!r) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16, "[CanOpenView] 界面配置不存在", ["ViewName",
            e]), !1;
        var n = 0 < (r.Type & UiLayerType_1.MULTIPLE_VIEW_TYPE);
        if (!n && !i && UiManager.IsViewOpen(e)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16,
            "[CanOpenView] 界面重复打开", ["ViewName", e]), !1;
        if (r.ScenePointTag) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16,
            "[CanOpenView] ScenePointTag不允许配置", ["ViewName", e]), !1;
        if (0 < r.BeObstructView.length)
            for (const o of r.BeObstructView)
                if (UiManager.IsViewShow(o)) return Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16,
                    "[CanOpenView] 检测到表格配置了界面互斥", ["ViewName", e], ["ViewOpenCheck", o]), !1;
        if (0 !== r.FunctionCondition && !ModelManager_1.ModelManager.FunctionModel.IsOpen(r.FunctionCondition))
            return (n = ModelManager_1.ModelManager.FunctionModel.GetFunctionHitTextId(r.FunctionCondition)) && 0 <
                n.length ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(n) :
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("ErrorCode_200440_Text"), !1;
        return UiManager.XCr(e, !1, a) ? !!UiManager.XCr(e, !0, a) || (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "UiCore", 16, "[CanOpenView] 外部注册的全局界面OpenView检查函数不通过", ["viewName", e]), !1) : (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("UiCore", 16, "[CanOpenView] 外部注册的单个界面OpenView检查函数不通过", ["viewName",
                e
            ]), !1)
    }
    static AddOpenViewCheckFunction(e, i, a) {
        let r = UiManager.$Cr.get(e);
        r || (r = new Map, UiManager.$Cr.set(e, r)), r.set(i, a)
    }
    static RemoveOpenViewCheckFunction(e, i) {
        var a = UiManager.$Cr.get(e);
        a && (a.delete(i), 0 === a.size) && UiManager.$Cr.delete(e)
    }
    static XCr(e, i = !1, a = void 0) {
        i = UiManager.$Cr.get(i ? "All" : e);
        if (i && 0 < i.size)
            for (var [r, n] of i)
                if (!r(e, a)) return Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "外部注册的OpenView检查函数不通过", [
                    "viewName", e
                ], ["reason", n]), !1;
        return !0
    }
    static GetViewByName(e) {
        return UiManager.GCr(e)
    }
    static GetView(e) {
        return this.qCr.get(e)
    }
    static WCr(e) {
        UiManager.qCr.set(e.GetViewId(), e);
        var i = e.Info.Name;
        let a = UiManager.Ncr.get(i);
        a || (a = new Set, UiManager.Ncr.set(i, a)), a.add(e)
    }
    static RemoveView(e) {
        var i, a = UiManager.qCr.get(e);
        a && (UiManager.qCr.delete(e), e = a.Info.Name, i = UiManager.Ncr.get(e)) && (i.delete(a), i.size ||
            UiManager.Ncr.delete(e))
    }
    static RefreshByPureModeChanged() {
        var e = UiManager.bCr.get(UiLayerType_1.ELayerType.Float);
        e && e.RefreshByPureModeChanged()
    }
    static GmClearFloatContainer() {
        UiManager.bCr.get(UiLayerType_1.ELayerType.Float)
            .ClearContainer()
    }
    static async PauseNormalContainer(e, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "[OpenView]指定Plot层级打开界面,暂停Normal层级的表现");
        var a = UiManager.bCr.get(UiLayerType_1.ELayerType.Normal),
            e = (await a.WaitSwitchToPlotPending(), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
                "[OpenView]指定Plot层级创建界面"), await e(), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
                "[OpenView]指定pop,normal层级隐藏界面"), UiManager.bCr.get(UiLayerType_1.ELayerType.Pop));
        await Promise.all([e.HideView(), a.HideViewByPlot()]), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10,
                "[OpenView]指定Plot层级显示界面"), UiTimeDilation_1.UiTimeDilation.TemporarySaveData(), await i(),
            UiCameraAnimationController_1.UiCameraAnimationController.ExitUiCameraMode(), UiLayer_1.UiLayer
            .SetLayerActive(UiLayerType_1.ELayerType.Normal, !1)
    }
    static async ResumeNormalContainer(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "[CloseView]指定Plot层级关闭界面,恢复Normal层级的表现"),
            UiTimeDilation_1.UiTimeDilation.RestoreSaveData(), UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1
                .ELayerType.Normal, !0);
        var i = UiManager.bCr.get(UiLayerType_1.ELayerType.Normal);
        UiCameraAnimationController_1.UiCameraAnimationController.EnterUiCameraMode(), await i.ShowViewByPlot(e),
            UiManager.bCr.get(UiLayerType_1.ELayerType.Pop)
            .ShowView()
    }
    static ResumeNormalContainerInClear() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "[UIManager.ClearAsync]ResumeNormalContainerInClear"),
            UiTimeDilation_1.UiTimeDilation.RestoreSaveData(), UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1
                .ELayerType.Normal, !0), UiManager.bCr.get(UiLayerType_1.ELayerType.Normal)
            .TryUnlock()
    }
    static CheckIfCanShowPlotView() {
        var e = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal);
        return !!e && (e = e.Info.Name, UiModel_1.UiModel.CanShowPlotViewWhiteList.has(e)) && this.IsViewShow(e)
    }
    static IsNormalContainerEmpty() {
        return UiManager.bCr.get(UiLayerType_1.ELayerType.Normal)
            .IsViewPendingListEmpty()
    }
}
exports.UiManager = UiManager, (_a = UiManager)
    .Ife = 0, UiManager.IsClear = !1, UiManager.bCr = new Map, UiManager.$Cr = new Map, UiManager.fbo = Stats_1.Stat
    .Create("UiManger"), UiManager.qCr = new Map, UiManager.Ncr = new Map, UiManager.jCr = new Set, UiManager.NCr =
    new Map, UiManager.VUp = void 0, UiManager.CsNotifyOpenTsView = e => {
        UiManager.pF_(e, void 0, void 0, void 0, !1)
    }, UiManager.sEm = e => {
        UiManager.PreOpenViewAsync(e, !1)
    }, UiManager.CsNotifyCloseTsView = (e, i, a) => {
        a ? (a = _a.GetView(i)) ? _a.CloseViewImplementAsync(a, !1) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "UiCore", 16, "[CsNotifyCloseTsView]关闭界面失败, 界面不存在", ["viewId", i]) : UiManager.CloseView(e, void 0, !1)
    }, UiManager.CsNotifyHideTsView = (e, i) => {
        i = _a.GetView(i);
        i && (i.IsCreateOrCreating || i.IsShowOrShowing || i.IsStartOrStarting) && i.HideAsync()
    }, UiManager.CsNotifyResetToView = e => {
        UiManager.NormalResetToView(e, void 0, !1)
    }, UiManager.CloseAndOpenRedirectToTs = (e, i) => {
        UiManager.CloseAndOpenView(e, i, void 0, void 0, !1)
    }, UiManager.aEm = (e, i) => {
        i = _a.GetView(i);
        i && i.CsUiLife && (i.CsUiLife.OnCreateAsyncPromise || (i.CsUiLife.OnCreateAsyncPromise = new CustomPromise_1
            .CustomPromise), i.CsUiLife.OnCreateAsyncPromise.SetResult())
    }, UiManager.hEm = (e, i) => {
        i = _a.GetView(i);
        i && i.CsUiLife && (i.CsUiLife.OnBeforeStartAsyncPromise || (i.CsUiLife.OnBeforeStartAsyncPromise =
            new CustomPromise_1.CustomPromise), i.CsUiLife.OnBeforeStartAsyncPromise.SetResult())
    }, UiManager.lEm = (e, i) => {
        i = _a.GetView(i);
        i && i.CsUiLife && (i.CsUiLife.OnBeforeHideAsyncPromise || (i.CsUiLife.OnBeforeHideAsyncPromise =
            new CustomPromise_1.CustomPromise), i.CsUiLife.OnBeforeHideAsyncPromise.SetResult())
    }, UiManager._Em = (e, i) => {
        i = _a.GetView(i);
        i && i.CsUiLife && (i.CsUiLife.OnPlayingStartSequenceAsyncPromise || (i.CsUiLife
                .OnPlayingStartSequenceAsyncPromise = new CustomPromise_1.CustomPromise), i.CsUiLife
            .OnPlayingStartSequenceAsyncPromise.SetResult())
    }, UiManager.uEm = (e, i) => {
        i = _a.GetView(i);
        i && i.CsUiLife && (i.CsUiLife.OnPlayingCloseSequenceAsyncPromise || (i.CsUiLife
                .OnPlayingCloseSequenceAsyncPromise = new CustomPromise_1.CustomPromise), i.CsUiLife
            .OnPlayingCloseSequenceAsyncPromise.SetResult())
    }, UiManager.cEm = (e, i) => {
        i = _a.GetView(i);
        i && i.CsUiLife && (i.CsUiLife.OnBeforeShowAsyncImplementImplementPromise || (i.CsUiLife
                .OnBeforeShowAsyncImplementImplementPromise = new CustomPromise_1.CustomPromise), i.CsUiLife
            .OnBeforeShowAsyncImplementImplementPromise.SetResult())
    }, UiManager.dEm = (e, i, a) => {
        _a.pF_(e, void 0, void 0, void 0, !0, i, a)
    }, UiManager.OUp = () => {
        UiManager.NUp()
    }, UiManager.FUp = () => {
        UiManager.NUp()
    }, UiManager.FCr = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "退出队列状态,重置回到主界面"), UiManager.KCr()
    }, UiManager.VCr = () => {
        UiModel_1.UiModel.IsInMainView = !0, UiManager.bCr.get(UiLayerType_1.ELayerType.Float)
            .ShowFloatTips(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowFloatTips)
    }, UiManager.HCr = () => {
        UiModel_1.UiModel.IsInMainView = !1, UiManager.bCr.get(UiLayerType_1.ELayerType.Float)
            .HideFloatTips()
    }, UiManager.QCr = !1;
//# sourceMappingURL=UiManager.js.map
