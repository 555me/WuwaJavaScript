"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelLoadingController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    LevelGeneralContextUtil_1 = require("../../LevelGamePlay/LevelGeneralContextUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    GameAudioController_1 = require("../Audio/GameAudioController"),
    BlackScreenFadeController_1 = require("../BlackScreen/BlackScreenFadeController"),
    LoadingController_1 = require("../Loading/LoadingController"),
    PlotModel_1 = require("../Plot/PlotModel"),
    VideoLauncher_1 = require("../Video/VideoLauncher"),
    WorldMapController_1 = require("../WorldMap/WorldMapController"),
    CameraFadeLoading_1 = require("./CameraFadeLoading");
class PendingProcess {
    constructor(e) {
        this.ProcessType = e, this.ProcessId = 0, this.ProcessId = ++PendingProcess.Id
    }
}
PendingProcess.Id = 0;
class OpenLoadingProcess extends PendingProcess {
    constructor(e, o, r, a, ...n) {
        super(0), this.Reason = 0, this.Perform = void 0, this.Callback = void 0, this.Context = void 0, this
            .Params = void 0, this.Reason = e, this.Perform = o, this.Callback = r, this.Context = a, this.Params =
            n
    }
}
class CloseLoadingProcess extends PendingProcess {
    constructor(e, o, r, a) {
        super(1), this.Reason = 0, this.Callback = void 0, this.Duration = 0, this.Context = void 0, this.Reason =
            e, this.Callback = o, this.Duration = r ?? 1, this.Context = a
    }
}
class LevelLoadingController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return LevelLoadingController.CameraFade = new CameraFadeLoading_1.CameraFadeLoading,
                LevelLoadingController.UYt = [], Net_1.Net.Register(28500, this.fyu), !0
        }
        static OnClear() {
            return LevelLoadingController.CameraFade = void 0, LevelLoadingController.UYt = void 0, Net_1.Net
                .UnRegister(28500), !0
        }
        static OnTick(e) {
            if (LevelLoadingController.UYt && 0 !== LevelLoadingController.UYt.length && !LevelLoadingController
                .QZe) switch (LevelLoadingController.QZe = LevelLoadingController.UYt[0], LevelLoadingController.QZe
                .ProcessType) {
                case 0:
                    LevelLoadingController.hpi(LevelLoadingController.QZe.Reason, LevelLoadingController.QZe
                            .Perform, LevelLoadingController.QZe.Context, ...LevelLoadingController.QZe.Params)
                        .finally(LevelLoadingController.QZe.Callback);
                    break;
                case 1:
                    LevelLoadingController.lpi(LevelLoadingController.QZe.Reason, LevelLoadingController.QZe
                            .Duration, LevelLoadingController.QZe.Context)
                        .finally(LevelLoadingController.QZe.Callback)
            }
        }
        static OpenLoading(e, o, r, a, ...n) {
            LevelLoadingController.UYt.push(new OpenLoadingProcess(e, o, () => {
                LevelLoadingController.HDe(), a?.()
            }, r, ...n))
        }
        static CloseLoading(e, o, r, a) {
            LevelLoadingController.UYt.push(new CloseLoadingProcess(e, () => {
                LevelLoadingController.HDe(), r?.()
            }, a, o))
        }
        static async WaitOpenLoading(e, o, r, ...a) {
            const n = new CustomPromise_1.CustomPromise;
            LevelLoadingController.UYt.push(new OpenLoadingProcess(e, o, () => {
                LevelLoadingController.HDe(), n.SetResult()
            }, r, ...a)), await n.Promise
        }
        static async WaitCloseLoading(e, o, r) {
            const a = new CustomPromise_1.CustomPromise;
            LevelLoadingController.UYt.push(new CloseLoadingProcess(e, () => {
                LevelLoadingController.HDe(), a.SetResult()
            }, r, o)), await a.Promise
        }
        static async hpi(e, o, r, ...a) {
            var n = ModelManager_1.ModelManager.LevelLoadingModel;
            if (void 0 !== n.GetPerformByReason(e)) 3 === o && UE.KuroStaticLibrary.IsLowMemoryDevice() && (
                ControllerHolder_1.ControllerHolder.WorldController.ManuallyGarbageCollection(4), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Loading", 7,
                    "LevelLoading:ForceGarbageCollection in LowMemoryDevice"), ControllerHolder_1
                .ControllerHolder.WorldController.ForceGarbageCollection(!0));
            else {
                if (n.SetLoadingState(!0), n.AddLoadingReason(e, o), 15 === e && (this.Xpl = !0, EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.RogueLevelLoadingLockTimeDilation)), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:打开流程开始", ["perform", o]),
                    GameAudioController_1.GameAudioController.UpdateLoadingType(o), LevelLoadingController
                    .CheckIsOpen(o)) switch (o) {
                    case 3:
                        var i = a;
                        !0 === i[5] && BlackScreenFadeController_1.BlackScreenFadeController.ChangeColorByForce(
                            i[1]);
                        break;
                    case 6:
                        i = a[0].FlowParams.KeepTime;
                        void 0 !== i && await TimerSystem_1.GameplayTimerSystem.Wait(i * TimeUtil_1.TimeUtil
                            .InverseMillisecond)
                } else switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 45, "LevelLoading:打开流程准备开启黑幕",
                        ["perform", o]), o) {
                    case 1:
                        await this.upi();
                        break;
                    case 2:
                        await this.cpi();
                        break;
                    case 3:
                        var t = a;
                        BlackScreenFadeController_1.BlackScreenFadeController.SetNowReason(e), await this
                            .mpi(...t), ControllerHolder_1.ControllerHolder.QuestNewController
                            .RequestSetFocusModeDeterCondition(!1);
                        break;
                    case 0:
                        await this.Cpi(...a);
                        break;
                    case 5:
                        await this.yq1(...a);
                        break;
                    case 6:
                        await this.Y2d(...a)
                }
                LevelLoadingController.AIp(!0, r), ControllerHolder_1.ControllerHolder.WorldController
                    .ManuallyGarbageCollection(4), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18,
                        "LevelLoading:打开流程结束", ["perfrom", o])
            }
            return !0
        }
        static async upi() {
            const e = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.OpenLoadingView(void 0, () => {
                e.SetResult(!0), WorldMapController_1.WorldMapController.CloseWorldMap()
            }), await e.Promise
        }
        static async cpi() {
            const e = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.OpenFadeLoadingView(() => {
                e.SetResult(!0), WorldMapController_1.WorldMapController.CloseWorldMap()
            }), await e.Promise
        }
        static async mpi(e, o, r, a, n, i) {
            const t = new CustomPromise_1.CustomPromise;
            this.CameraFade.EnterInterlude(e, r, a, n, o, () => {
                t.SetResult(!0)
            }), await t.Promise
        }
        static async Cpi(e) {
            const o = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.OpenVideoCenterView(() => {
                o.SetResult(!0), WorldMapController_1.WorldMapController.CloseWorldMap()
            }, e), await o.Promise
        }
        static async yq1(e, o, r = !1) {
            var a = new CustomPromise_1.CustomPromise;
            await VideoLauncher_1.VideoLauncher.ShowVideoCgAsync(e, () => {
                o()
            }, {
                InPlot: r
            }), a.SetResult(!0), await a.Promise
        }
        static async Y2d(e) {
            const o = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.OpenSpecialTransitionView(e.ViewParams, () => {
                o.SetResult(!0), WorldMapController_1.WorldMapController.CloseWorldMap()
            }), await o.Promise
        }
        static CheckIsOpen(e) {
            let o = !1;
            switch (e) {
                case 1:
                    o = ModelManager_1.ModelManager.LoadingModel.IsLoadingView;
                    break;
                case 2:
                    o = UiManager_1.UiManager.IsViewOpen("FadeLoadingView");
                    break;
                case 3:
                    o = this.CameraFade.IsInFade();
                    break;
                case 0:
                    o = UiManager_1.UiManager.IsViewOpen("PlotTransitionView");
                    break;
                case 5:
                    o = UiManager_1.UiManager.IsViewOpen("VideoView");
                    break;
                case 6:
                    o = UiManager_1.UiManager.IsViewOpen("SpecialTransitionView")
            }
            return o
        }
        static async lpi(e, o, r) {
            var a = ModelManager_1.ModelManager.LevelLoadingModel,
                n = a.GetPerformByReason(e);
            a.RemoveLoadingReason(e), a.CheckLoadingPerformExist(n) || (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Loading", 18, "LevelLoading:关闭流程开始"), await LevelLoadingController.gpi(n, o, r), a
                .CheckLoadingPerformsEmpty() && (a.SetLoadingState(!1), this.Xpl && (this.Xpl = !1,
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .RogueLevelLoadingUnlockTimeDilation)), GameAudioController_1.GameAudioController
                    .UpdateLoadingType(void 0)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18,
                    "LevelLoading:关闭流程结束"))
        }
        static async gpi(e, o, r) {
            if (LevelLoadingController.CheckIsOpen(e)) {
                switch (e) {
                    case 1:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:关闭Loading界面(开始)"),
                            await this.fpi(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18,
                                "LevelLoading:关闭Loading界面(完成)");
                        break;
                    case 2:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:关闭黑幕Loading(开始)"),
                            await this.ppi(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18,
                                "LevelLoading:关闭黑幕Loading(完成)");
                        break;
                    case 3:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:相机淡出(开始)"), await this
                            .vpi(o), ControllerHolder_1.ControllerHolder.QuestNewController
                            .RequestSetFocusModeDeterCondition(!0), BlackScreenFadeController_1
                            .BlackScreenFadeController.SetNowReason(25), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "Loading", 18, "LevelLoading:相机淡出(完成)");
                        break;
                    case 0:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:关闭黑底白字Loading(开始)"),
                            await this.Mpi(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18,
                                "LevelLoading:关闭黑底白字Loading(完成)");
                        break;
                    case 5:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:关闭CG(开始)"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("Loading", 18, "LevelLoading:关闭CG(完成)");
                        break;
                    case 6:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87,
                                "LevelLoading:关闭SpecialTransition(开始)"), await this.z2d(), Log_1.Log.CheckInfo() &&
                            Log_1.Log.Info("Loading", 87, "LevelLoading:关闭SpecialTransition(完成)")
                }
                LevelLoadingController.AIp(!1, r)
            }
        }
        static async fpi() {
            await LoadingController_1.LoadingController.CloseLoadingView()
        }
        static async ppi() {
            const e = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.CloseFadeLoadingView(() => {
                e.SetResult(!0)
            }), await e.Promise
        }
        static async vpi(e) {
            const o = new CustomPromise_1.CustomPromise;
            this.CameraFade.ExitInterlude(e, () => {
                o.SetResult(!0)
            }), await o.Promise
        }
        static async Mpi() {
            const e = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.CloseVideoCenterView(() => {
                e.SetResult(!0)
            }), await e.Promise
        }
        static async z2d() {
            const e = new CustomPromise_1.CustomPromise;
            LoadingController_1.LoadingController.CloseSpecialTransitionView(() => {
                e.SetResult(!0)
            }), await e.Promise
        }
        static CloseAllBlackScreenLoading() {
            LevelLoadingController.CloseLoading(0), LevelLoadingController.CloseLoading(2), LevelLoadingController
                .CloseLoading(8), ModelManager_1.ModelManager.LevelLoadingModel.FinishCameraShowPromise()
        }
        static AIp(e, o) {
            var r;
            o ? (r = Protocol_1.Aki.Protocol._jg.create({
                Sps: e,
                IWn: Protocol_1.Aki.Protocol.cjg.Proto_ClientAuto,
                ujg: o
            }), Net_1.Net.Send(18720, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 74,
                "推送客户端黑幕状态", ["isOpen", e], ["reason", o])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "BlackScreen", 74, "没有添加上下文信息的黑幕操作, 可能是服务端下发的黑幕, 或不为CameraFade类型", ["isOpen", e])
        }
    }(exports.LevelLoadingController = LevelLoadingController)
    .IsTickEvenPausedInternal = !0, LevelLoadingController.CameraFade = void 0, LevelLoadingController.UYt = void 0,
    LevelLoadingController.QZe = void 0, LevelLoadingController.Xpl = !1, LevelLoadingController.fyu = e => {
        const o = e.W5n,
            r = e.w5n,
            a = e.h5n;
        var n = e.C6n,
            e = e.cvs,
            i = LevelGeneralContextUtil_1.LevelGeneralContextUtil.CreateByServerContext(e);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 45, "[黑幕]Proto_ActionOperationScreenNotify 服务端下发黑幕操作", [
            "playerId:", o
        ], ["incId:", r], ["type:", a], ["inParam:", n]);

        function t() {
            var e = Protocol_1.Aki.Protocol.Dpu.create({
                W5n: o,
                w5n: r,
                h5n: a
            });
            Net_1.Net.Call(21699, e, e => {
                e && e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "BlackScreen", 45, "[黑幕]Proto_ActionOperationScreenSuccessRequest 超时", ["playerId:", o],
                    ["incId:", r], ["type:", 0 === a ? "关闭" : "开启"], ["response!.Proto_Code:", e.Cvs])
            })
        }
        if (ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) t();
        else switch (a) {
            case Protocol_1.Aki.Protocol.lyu.Proto_Close:
                var l = JSON.parse(n);
                if (ModelManager_1.ModelManager.PlotModel.IsFadeIn = !1, !l) return Log_1.Log.CheckError() && Log_1
                    .Log.Error("BlackScreen", 45, "[黑幕]Params 为空"), Global_1.Global.CharacterCameraManager
                    .FadeAmount = 0, void ControllerHolder_1.ControllerHolder.LevelLoadingController
                    .CloseLoading(0, void 0, () => {
                        t(), ModelManager_1.ModelManager.LoadingModel.ScreenEffect = 0, ModelManager_1
                            .ModelManager.PlotModel.LastPlotAspect = PlotModel_1.INVALID_NUM, ModelManager_1
                            .ModelManager.PlotModel.LastPlotColor = PlotModel_1.INVALID_NUM
                    }, 1);
                1 === ModelManager_1.ModelManager.PlotModel.BlackScreenType ? EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.PlotViewBgFadeBlackScreen, !1, () => {
                        t()
                    }) : (Global_1.Global.CharacterCameraManager.FadeAmount = 0, ControllerHolder_1
                    .ControllerHolder.LevelLoadingController.CloseLoading(0, void 0, () => {
                        t(), ModelManager_1.ModelManager.LoadingModel.ScreenEffect = 0, ModelManager_1
                            .ModelManager.PlotModel.LastPlotAspect = PlotModel_1.INVALID_NUM, ModelManager_1
                            .ModelManager.PlotModel.LastPlotColor = PlotModel_1.INVALID_NUM
                    }, l.Ease?.Duration), l = {
                        Name: "ActionBlackScreenFadeOut"
                    }, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemGuaranteeAction,
                        "LevelEventFadeInScreen", i, l));
                break;
            case Protocol_1.Aki.Protocol.lyu.V2_: {
                var d, l = JSON.parse(n);
                if (ModelManager_1.ModelManager.LoadingModel.ScreenEffect = 1, ModelManager_1.ModelManager.PlotModel
                    .IsFadeIn = !0, !l) return Log_1.Log.CheckError() && Log_1.Log.Error("BlackScreen", 45,
                        "[黑幕]Params 为空"), void ControllerHolder_1.ControllerHolder.LevelLoadingController
                    .OpenLoading(0, 3, void 0, () => {
                        t()
                    }, 1, IAction_1.EFadeInScreenShowType.Black, !0, !0);
                let e = void 0;
                !l.KeepFadeAfterTreeEnd && i && 6 === i.Type && (d = i) && d.BtType === Protocol_1.Aki.Protocol.hps
                    .Proto_BtTypeLevelPlay && (e = d.TreeConfigId, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                        "BlackScreen", 45, "玩法内开启黑幕：", ["treeId", d.TreeConfigId]), ModelManager_1.ModelManager
                    .CameraModel?.MainModel.FightCamera?.LogicComponent?.ExitCameraHook(!1), l.TypeOverride ? (
                        ModelManager_1.ModelManager.PlotModel.BlackScreenType = 1, EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.PlotViewBgFadeBlackScreen, !0, () => {
                                t()
                            })) : (ModelManager_1.ModelManager.PlotModel.BlackScreenType = 0, l.ScreenType ===
                        IAction_1.EFadeInScreenShowType.White ? ModelManager_1.ModelManager.LoadingModel
                        .ScreenEffect = 2 : (IAction_1.EFadeInScreenShowType.Black, ModelManager_1.ModelManager
                            .LoadingModel.ScreenEffect = 1), l.FadeBackground ? ControllerHolder_1.ControllerHolder
                        .SpecialTransitionController.OpenSpecialTransitionLoadingByFadeScreen(l.FadeBackground, l
                            .Ease?.Duration, t) : ControllerHolder_1.ControllerHolder.LevelLoadingController
                        .OpenLoading(0, 3, void 0, () => {
                            t()
                        }, l.Ease?.Duration, l.ScreenType, !0, !0, e)), l.KeepFadeAfterTreeEnd && 13 !== i?.Type ? (
                        d = {
                            Name: "ActionBlackScreenFadeOut",
                            Params: {
                                KeepFadeAfterTreeRollBack: l.KeepFadeAfterTreeRollBack
                            }
                        }, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemGuaranteeAction,
                            "LevelEventFadeInScreen", i, d)) : (d = {
                        Name: "ActionBlackScreenFadeOut",
                        Params: {
                            KeepFadeAfterTreeRollBack: l.KeepFadeAfterTreeRollBack
                        }
                    }, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction,
                        "LevelEventFadeInScreen", i, d));
                break
            }
        }
    }, LevelLoadingController.HDe = () => {
        LevelLoadingController.UYt.shift(), LevelLoadingController.QZe = void 0
    };
//# sourceMappingURL=LevelLoadingController.js.map
