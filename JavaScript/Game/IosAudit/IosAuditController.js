"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.IosAuditController = exports.LOG_STREAMING_STUCK_INTERVAL = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../Core/Common/CustomPromise"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    Stats_1 = require("../../Core/Common/Stats"),
    Time_1 = require("../../Core/Common/Time"),
    Queue_1 = require("../../Core/Container/Queue"),
    CommonDefine_1 = require("../../Core/Define/CommonDefine"),
    AreaMpcById_1 = require("../../Core/Define/ConfigQuery/AreaMpcById"),
    DataLayerConfigById_1 = require("../../Core/Define/ConfigQuery/DataLayerConfigById"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    EffectEnvironment_1 = require("../../Core/Effect/EffectEnvironment"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Net_1 = require("../../Core/Net/Net"),
    LoadModeManager_1 = require("../../Core/Performance/LoadMode/LoadModeManager"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    BaseConfigController_1 = require("../../Launcher/BaseConfig/BaseConfigController"),
    CloudGameManagerLauncher_1 = require("../../Launcher/Platform/CloudGameManagerLauncher"),
    IAction_1 = require("../../UniverseEditor/Interface/IAction"),
    CameraController_1 = require("../Camera/CameraController"),
    EventCSharpBridge_1 = require("../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    GameSettingsDeviceRender_1 = require("../GameSettings/GameSettingsDeviceRender"),
    Global_1 = require("../Global"),
    GlobalData_1 = require("../GlobalData"),
    LevelEventLockInputState_1 = require("../LevelGamePlay/LevelEventLockInputState"),
    SimpleLevelSequenceActor_1 = require("../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    BattleUiControl_1 = require("../Module/BattleUi/BattleUiControl"),
    BlackScreenController_1 = require("../Module/BlackScreen/BlackScreenController"),
    LevelSequencePlayer_1 = require("../Module/Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../Module/ConfirmBox/ConfirmBoxDefine"),
    LevelLoadingController_1 = require("../Module/LevelLoading/LevelLoadingController"),
    LoadingController_1 = require("../Module/Loading/LoadingController"),
    LogReportController_1 = require("../Module/LogReport/LogReportController"),
    LogReportDefine_1 = require("../Module/LogReport/LogReportDefine"),
    MovementLockController_1 = require("../Module/MovementLock/MovementLockController"),
    SeamlessTravelController_1 = require("../Module/SeamlessTravel/SeamlessTravelController"),
    TeleportMisc_1 = require("../Module/Teleport/TeleportMisc"),
    TeleportTransitionHelper_1 = require("../Module/Teleport/TeleportTransitionHelper"),
    RoleAudioController_1 = require("../NewWorld/Character/Role/RoleAudioController"),
    RefCompDefine_1 = require("../NewWorld/SceneItem/RefCompController/RefCompDefine"),
    DataLayerTransitionTask_1 = require("../NewWorld/TriggerItems/DataLayerTransitionTask"),
    PerfSightController_1 = require("../PerfSight/PerfSightController"),
    RenderModuleController_1 = require("../Render/Manager/RenderModuleController"),
    InputDistributeController_1 = require("../Ui/InputDistribute/InputDistributeController"),
    LguiEventSystemManager_1 = require("../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiManager_1 = require("../Ui/UiManager"),
    GameModeController_1 = require("../World/Controller/GameModeController"),
    PreloadControllerNew_1 = require("../World/Controller/PreloadControllerNew"),
    WorldController_1 = require("../World/Controller/WorldController"),
    ELoadingPhase_1 = require("../World/Define/ELoadingPhase"),
    GameModePromise_1 = require("../World/Define/GameModePromise"),
    WorldDefine_1 = require("../World/Define/WorldDefine"),
    GameModeModel_1 = require("../World/Model/GameModeModel"),
    AsyncTask_1 = require("../World/Task/AsyncTask"),
    LoadGroup_1 = require("../World/Task/LoadGroup"),
    TaskSystem_1 = require("../World/Task/TaskSystem"),
    WorldGlobal_1 = require("../World/WorldGlobal"),
    ONE_SECOND = 1e3,
    GAME_MODE_CTRL_THINKING_INDEX = 21,
    SANWANGFENG_INSTANCEID = 1550,
    RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE = 1e4,
    cellProgress = (exports.LOG_STREAMING_STUCK_INTERVAL = 6e4, (0, puerts_1.$ref)(0));
class IosAuditController extends ControllerBase_1.ControllerBase {
        static Start(e) {
            IosAuditController.StartAsync(e)
                .finally(void 0)
        }
        static async StartAsync(e) {
            this.Mfe = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance),
                await IosAuditController.Load(e)
        }
        static async BXC() {
            var e;
            this.IsWorldDoneBlockersExecuted = !0, 0 !== this.xXC.length && (e = [...this.xXC], this.xXC.length = 0,
                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 31, `开始执行 WorldDone 阻塞器，共 ${e.length} 个`),
                e = e.map(async (e, o) => {
                    const {
                        Blocker: t,
                        Timeout: r
                    } = e;
                    var e = void 0,
                        a = t()
                        .catch(e => {
                            Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 31,
                                `WorldDone 阻塞器 [${o}] 执行失败`, e)
                        });
                    let i = void 0;
                    var l = new Promise(e => {
                            i = e
                        }),
                        e = TimerSystem_1.TimerSystem.Delay(() => {
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("IosAudit", 31,
                                `WorldDone 阻塞器 [${o}] 执行超时 (${r}ms)，强制继续`), i && i()
                        }, r);
                    await Promise.race([a, l]), e && TimerSystem_1.TimerSystem.Remove(e)
                }), await Promise.all(e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("IosAudit", 31,
                "所有 WorldDone 阻塞器执行完毕")
        }
        static OnLeaveLevel() {
            return this.Mfe?.Clear(), this.$vn?.Clear(), this.Mfe = void 0, !(this.$vn = void 0)
        }
        static lHm(e) {
            UE.KuroStaticLibrary.IsLowMemoryDevice() && (e ? (this._Hm = !0, this.uHm = UE.KismetSystemLibrary
                    .GetConsoleVariableIntValue("sg.KuroRenderQuality"), 1 < this.uHm && UE.KismetSystemLibrary
                    .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "sg.KuroRenderQuality 1"),
                    GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsTargetBaseProfile("IPad", !1) || UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.Streaming.RuntimeLODBiasDeviceMappingIndices 274432"), UE.KismetSystemLibrary
                    .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.DepthOfFieldQuality 0"), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "r.ScreenSizeCullRatioFactor 85.0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.StaticMeshLODDistanceScale 2.5")) : this._Hm && (this
                    ._Hm = !1, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "sg.KuroRenderQuality " + this.uHm), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                        GlobalData_1.GlobalData.World, "r.Streaming.RuntimeLODBiasDeviceMappingIndices 274960")
                    ))
        }
        static async PreloadIosAudit() {
            const e = UE.BlueprintPathsLibrary.ProjectContentDir() +
            "Aki/Config/Json/IosAudit/IosAuditSetting.json";
            Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "[IosAudit] 加载场景:预加载IosAudit (开始)", ["Path", e]);
            var o = (0, puerts_1.$ref)(""),
                o = (UE.KuroStaticLibrary.LoadFileToString(o, e), (0, puerts_1.$unref)(o)),
                o = JSON.parse(o);
            const r = new CustomPromise_1.CustomPromise;
            let a = o.AssetsToInclude.length,
                i = 0;
            for (const e of o.AssetsToInclude) this.xpr(e, 101, (e, o, t) => {
                --a, e || ++i, 0 === a && r.SetResult(0 === i)
            });
            var t = await r.Promise;
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "[IosAudit] 加载场景:预加载IosAudit (结束)", ["数量",
                o.AssetsToInclude.length
            ], ["Result", t]), t
        }
        static async Load(i) {
            this.IsWorldDoneBlockersExecuted = !1;
            const l = ModelManager_1.ModelManager.GameModeModel;
            var e = l.Mode;
            const n = l.InstanceDungeon,
                _ = l.MapConfig;
            if (l.RenderAssetDone = !1, l.EndDataLayerChange(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit",
                    3, "加载场景:开始", ["SceneMode", e], ["副本Id", n.Id], ["地图", _.MapId], ["MapPath", _.MapPath], [
                        "出生点位置", l.BornLocation
                    ], ["出生点旋转", l.BornRotator], ["LoadingPhase", l.LoadingPhase]), l.BornLocation)
                if (l.BornRotator) {
                    this.lHm(n.Id === SANWANGFENG_INSTANCEID), this.m6("IosAuditController.Load: Start"), l
                        .LoadWorldProfiler.Restart(), l.CreatePromise(), l.SkipChangeSceneModeWait();
                    const d = ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel;
                    e = new AsyncTask_1.AsyncTask("IosAuditController.Load", async () => {
                        if (ModelManager_1.ModelManager.GameModeModel.OpenLoadingProfiler.Restart(), l
                            .LoadingPhase = 3, PerfSightController_1.PerfSightController
                            .StartPersistentOrDungeon(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load"),
                            cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.OpenLoading"),
                            LoadingController_1.LoadingController.SetProgress(0, void 0, 1, !0),
                            WorldController_1.WorldController.StartWorldOriginInLoadingMode(
                            "JoinScene"), this.m6("IosAuditController.Load:OpenLoading Start"),
                            await IosAuditController.OpenLoading(), ControllerHolder_1.ControllerHolder
                            .BlackScreenController.RemoveBlackScreen("None", "LoginFinish"), this.m6(
                                "IosAuditController.Load:OpenLoading End"), l.LoadingPhase = 4, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.OpenLoading"), ModelManager_1
                            .ModelManager.GameModeModel.OpenLoadingProfiler.Stop(), MathUtils_1
                            .MathUtils.CommonTempVector.DeepCopy(l.BornLocation), TeleportMisc_1
                            .TeleportMisc.BackToGameIfTargetPositionInvalid(MathUtils_1.MathUtils
                                .CommonTempVector, "IosAuditController.Load")) return !1;
                        {
                            l.OpenLevelProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                    "Load.OpenLevel"), l.LoadingPhase = 5, EventSystem_1.EventSystem
                                .Emit(EventDefine_1.EEventName.BeforeLoadMap), this.m6(
                                    "IosAuditController.Load:SetLoadModeInLoading Start"),
                                LoadModeManager_1.LoadModeManager.SetLoadModeByReason("Loading",
                                    "GameModeControllerLoad"), this.m6(
                                    "IosAuditController.Load:SetLoadModeInLoading End"), UE.Actor
                                .SetKuroNetMode(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit",
                                    10, "加载场景:暂停网络消息处理并缓存"), Net_1.Net.PauseAllNotifyCallback(),
                                UiManager_1.UiManager.LockOpen(), UE.LGUIManagerActor
                                .ForceClearBatchDestroyUIBaseActors(), Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("IosAudit", 3, "加载场景:加载地图(开始)"), ModelManager_1.ModelManager
                                .GameModeModel.AddLoadMapHandle("IosAuditController.Load"), this.m6(
                                    "IosAuditController.Load:OpenLevel Start");
                            let e = !0;
                            ModelManager_1.ModelManager.GameModeModel.IsSilentLogin && (GlobalData_1
                                    .GlobalData.IsRunWithEditorStartConfig() ? (WorldGlobal_1
                                        .WorldGlobal.OpenLevel(_.MapPath), e = !1) : (l
                                        .IsSilentLogin = !1, o = (UE.EditorLevelLibrary
                                        .GetEditorWorld() ?? UE.EditorLevelLibrary.GetGameWorld())
                                        ?.GetName(), !ModelManager_1.ModelManager.LoginModel
                                        .IsNewAccount && o !== _.MapPath.split("/")
                                        .at(-1) || (e = !1, IosAuditController.InitAllPlayerStarts(), l
                                            .OpenLevelPromise.SetResult(!0), l.BeginLoadMapPromise
                                            .SetResult(!0)))), e && (d && SeamlessTravelController_1
                                    .SeamlessTravelController.PreOpenLevel(), WorldGlobal_1.WorldGlobal
                                    .OpenLevel(_.MapPath), d) && await SeamlessTravelController_1
                                .SeamlessTravelController.PostOpenLevel(), ModelManager_1.ModelManager
                                .GameModeModel.ClearLoadMapControllerData(), ModelManager_1.ModelManager
                                .SeamlessTravelModel?.IsSeamlessTravel ? TimerSystem_1.TimerSystem.Next(
                                    () => {
                                        ControllerHolder_1.ControllerHolder.WorldController
                                            .ManuallyGarbageCollection(3), ControllerHolder_1
                                            .ControllerHolder.WorldController.ForceGarbageCollection(!1)
                                    }) : (ControllerHolder_1.ControllerHolder.WorldController
                                    .ManuallyGarbageCollection(3), ControllerHolder_1.ControllerHolder
                                    .WorldController.ForceGarbageCollection(!1)), await l
                                .BeginLoadMapPromise.Promise, d && (Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("SeamlessTravel", 50, "[无缝加载]等待进入目标场景(开始)"),
                                    await ModelManager_1.ModelManager.SeamlessTravelModel
                                    .EnterDestinationMapPromise.Promise, Log_1.Log.CheckInfo()) && Log_1
                                .Log.Info("SeamlessTravel", 50, "[无缝加载]等待进入目标场景(完成)"), ActorSystem_1
                                .ActorSystem.State = 1, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                    "IosAudit", 3, "加载场景:加载地图，BeginLoadMap完成"), await l.OpenLevelPromise
                                .Promise, d && SeamlessTravelController_1.SeamlessTravelController
                                .PostLoadedLevel(), this.m6("IosAuditController.Load:OpenLevel End"),
                                UiManager_1.UiManager.UnLockOpen(), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("IosAudit", 10, "加载场景:恢复网络消息处理"), Net_1.Net
                                .ResumeAllNotifyCallback(), LevelSequencePlayer_1.LevelSequencePlayer
                                .SetBanned(!1), LguiEventSystemManager_1.LguiEventSystemManager
                                .RefreshCurrentInputModule(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                    "IosAudit", 3, "加载场景:加载地图(完成)"), LoadingController_1
                                .LoadingController.SetProgress(ELoadingPhase_1.OPENLEVEL_END_PROGRESS),
                                l.LoadingPhase = 6, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit",
                                    3, "加载场景:等待AfterJoinSceneNotify(开始)"), await l
                                .AfterJoinSceneNotifyPromise.Promise, Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("IosAudit", 3, "加载场景:等待AfterJoinSceneNotify(完成)"), cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load.OpenLevel"), l.OpenLevelProfiler
                                .Stop()
                        } {
                            l.PreloadProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                    "Load.Preload"), l.LoadingPhase = 7, Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("IosAudit", 3, "加载场景:预加载(开始)"), this.m6(
                                    "IosAuditController.Load:Preload Start");
                            var o = new LoadGroup_1.LoadGroup("Preload阶段");
                            const a = ELoadingPhase_1.PRELOAD_END_PROGRESS - ELoadingPhase_1
                                .OPENLEVEL_END_PROGRESS;
                            o.Add("应用MPC", () => (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                            "加载场景:应用MPC(开始)"), this.m6(
                                            "IosAuditController.Load:ApplyMaterialParameterCollection Start"
                                            ), l.PreloadApplyMaterialParameterCollectionProfiler
                                        .Restart(), this.ApplyMaterialParameterCollection(i.BRs), !0),
                                    async () => l.ApplyMaterialParameterCollectionPromise.Promise, e =>
                                        (e && LoadingController_1.LoadingController.AddProgress(.2 * a,
                                                ELoadingPhase_1.PRELOAD_END_PROGRESS), l
                                            .PreloadApplyMaterialParameterCollectionProfiler.Stop(),
                                            this.m6(
                                                "IosAuditController.Load:ApplyMaterialParameterCollection End"
                                                ), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit",
                                                3, "加载场景:应用MPC(完成)"), !0)), o.Add("预加载Common、Entity资源",
                                    () => (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                            "加载场景:预加载公共资源、实体资源(开始)"), this.m6(
                                            "IosAuditController.Load:CommonAndEntityAsset Start"), l
                                        .PreloadCommonAndEntityProfiler.Restart(), this.CheckPreload(
                                        () => {
                                                ModelManager_1.ModelManager.WorldModel.SetMapDone(!0),
                                                    ModelManager_1.ModelManager.GameModeModel
                                                    .RemoveLoadMapHandle("IosAuditController.Load"),
                                                    EventSystem_1.EventSystem.Emit(EventDefine_1
                                                        .EEventName.AfterLoadMap), EventCSharpBridge_1
                                                    .EventCSharpBridge.Emit(EventDefine_1.EEventName
                                                        .TsAfterLoadMap)
                                            }), !0), async () => l.PreloadPromise.Promise, e => (e &&
                                        LoadingController_1.LoadingController.AddProgress(.6 * a,
                                            ELoadingPhase_1.PRELOAD_END_PROGRESS), l
                                        .PreloadCommonAndEntityProfiler.Stop(), this.m6(
                                            "IosAuditController.Load:CommonAndEntityAsset End"),
                                        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                            "加载场景:预加载公共资源、实体资源(完成)", ["结果", e]), !0)), o.Add(
                                    "LoadBattleView", () => (this.m6(
                                        "IosAuditController.Load:PreloadBattleViewFromLoading Start"
                                        ), !0), async () => {
                                        var e = ModelManager_1.ModelManager.SeamlessTravelModel
                                            ?.IsSeamlessTravel ?? !1;
                                        return BattleUiControl_1.BattleUiControl
                                            .PreloadBattleViewFromLoading(e)
                                    }, e => (e && LoadingController_1.LoadingController.AddProgress(
                                        .1 * a, ELoadingPhase_1.PRELOAD_END_PROGRESS), this.m6(
                                        "IosAuditController.Load:PreloadBattleViewFromLoading End"
                                        ), !0)), o.Add("Controller Preload", () => (this.m6(
                                        "IosAuditController.Load:Controller Preload Start"), l
                                    .PreloadControllerProfiler.Restart(), !0), async () => {
                                    var e = this.Manager.Preload();
                                    if (e.length) {
                                        var o = new Array;
                                        for (const r of e) {
                                            const a = r[0];
                                            var t = r[1];
                                            t.Promise.then(e => {
                                                e || Log_1.Log.CheckError() && Log_1.Log
                                                    .Error("IosAudit", 3,
                                                        "加载场景:执行Controller预加载失败", [
                                                            "Name", a
                                                        ])
                                            }), o.push(t.Promise)
                                        }
                                        await Promise.all(o)
                                    }
                                    return !0
                                }, e => (e && LoadingController_1.LoadingController.AddProgress(
                                        .1 * a, ELoadingPhase_1.PRELOAD_END_PROGRESS), l
                                    .PreloadControllerProfiler.Stop(), this.m6(
                                        "IosAuditController.Load:Controller Preload End"), !0)), await o
                                .Run(), this.m6("IosAuditController.Load:Preload End"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:预加载(完成)"),
                                LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1
                                    .PRELOAD_END_PROGRESS), l.LoadingPhase = 8, cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load.Preload"), l.PreloadProfiler
                                .Stop()
                        }
                        l.LoadDataLayerAndSubLevelProfiler.Restart(), cpp_1.FKuroPerfSightHelper
                            .BeginExtTag("Load.SetDataLayerAndLoadSubLevel"), l.LoadingPhase = 9, Log_1
                            .Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载DataLayer(开始)"),
                            this.m6("IosAuditController.Load:LoadDataLayer Start"), l
                            .LoadDataLayerProfiler.Restart(), this.LoadDataLayers(i), l
                            .LoadDataLayerProfiler.Stop(), this.m6(
                                "IosAuditController.Load:LoadDataLayer End"), Log_1.Log.CheckInfo() &&
                            Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载DataLayer(结束)"), this
                            .UpdateStreamingQualityLevel(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "IosAudit", 3, "加载场景:检测加载子关卡(开始)"), this.m6(
                                "IosAuditController.Load:LoadSubLevel Start"), l.LoadSubLevelProfiler
                            .Start(), await ControllerHolder_1.ControllerHolder.SubLevelController
                            .CheckLoadSubLevels(i), l.LoadSubLevelProfiler.Stop(), this.m6(
                                "IosAuditController.Load:LoadSubLevel End"), Log_1.Log.CheckInfo() &&
                            Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载子关卡(结束)"), LoadingController_1
                            .LoadingController.SetProgress(ELoadingPhase_1
                                .SETDATALAYER_AND_LOADSUBLEVEL_END_PROGRESS), l.LoadingPhase = 10, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.SetDataLayerAndLoadSubLevel"), l
                            .LoadDataLayerAndSubLevelProfiler.Stop(), l
                            .CheckVoxelStreamingSourceProfiler.Restart(), this.InitStreamingSources(),
                            ControllerHolder_1.ControllerHolder.ResourceManagerController
                            .InitBlockDownloadState(), l.StartIndependentStreaming(), cpp_1
                            .FKuroPerfSightHelper.BeginExtTag("Load.CheckVoxelStreaming"), l
                            .LoadingPhase = 11, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                "加载场景:检测体素流送(开始)"), ControllerHolder_1.ControllerHolder.WorldController
                            .ManuallyClearStreamingPool(), this.AddOrRemoveRenderAssetsQueryViewInfo(l
                                .BornLocation, ResourceSystem_1.WAIT_RENDER_ASSET_DURATION), this.m6(
                                "IosAuditController.Load:CheckVoxelStreamingCompleted Start"),
                            await this.CheckVoxelStreamingCompleted(ELoadingPhase_1
                                .CHECK_VOXEL_STREAMING_END_PROGRESS - ELoadingPhase_1
                                .SETDATALAYER_AND_LOADSUBLEVEL_END_PROGRESS, ELoadingPhase_1
                                .CHECK_VOXEL_STREAMING_END_PROGRESS), this.m6(
                                "IosAuditController.Load:CheckVoxelStreamingCompleted End"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测体素流送(完成)"),
                            ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!
                                1), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1
                                .CHECK_VOXEL_STREAMING_END_PROGRESS), l.LoadingPhase = 12, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.CheckVoxelStreaming"), l
                            .CheckVoxelStreamingSourceProfiler.Stop(), l.PreAwakeEntityDuringLoad && (
                                this.m6("IosAuditController.Load:CreatePreAwakeEntity Start"),
                                await ControllerHolder_1.ControllerHolder.CreatureController
                                .PreAwakeEntitiesFromPending(Protocol_1.Aki.Protocol.Nks
                                    .Proto_SceneInit)), IosAuditController.RegisterDataLayerChange(), l
                            .CheckStreamingSourceProfiler.Restart(), cpp_1.FKuroPerfSightHelper
                            .BeginExtTag("Load.CheckStreaming"), l.LoadingPhase = 13, Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("IosAudit", 7, "加载场景:检测场景流送(开始)"), this.m6(
                                "IosAuditController.Load:CheckStreamingCompleted Start"), await this
                            .CheckStreamingCompleted(ELoadingPhase_1.CHECK_STREAMING_END_PROGRESS -
                                ELoadingPhase_1.CHECK_VOXEL_STREAMING_END_PROGRESS, ELoadingPhase_1
                                .CHECK_STREAMING_END_PROGRESS), this.m6(
                                "IosAuditController.Load:CheckStreamingCompleted End"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("IosAudit", 7, "加载场景:检测场景流送(完成)"),
                            ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!
                                1), ControllerHolder_1.ControllerHolder.WorldController
                            .ManuallyResetStreamingPool(), Info_1.Info.IsPlayInEditor && UE
                            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                                "kepm.wp.RecordActivateGridActor"), LoadingController_1
                            .LoadingController.SetProgress(ELoadingPhase_1
                            .CHECK_STREAMING_END_PROGRESS), l.LoadingPhase = 14, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.CheckStreaming"), l
                            .StopIndependentStreaming(), l.CheckStreamingSourceProfiler.Stop();
                        {
                            l.CreateEntitiesProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                    "Load.CreateEntity"), l.LoadingPhase = 15, CameraController_1
                                .CameraController.ReturnLockOnCameraMode(), this.m6(
                                    "IosAuditController.Load:CreateEntities Start"), ControllerHolder_1
                                .ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1
                                    .Aki.Protocol.Nks.Proto_SceneInit), d && ModelManager_1.ModelManager
                                .SeamlessTravelModel?.UseTreadmill && (Log_1.Log.CheckInfo() && Log_1
                                    .Log.Info("SeamlessTravel", 50, "[无缝加载]等待地板消失(开始)"),
                                    await ModelManager_1.ModelManager.SeamlessTravelModel
                                    .TransitionFloorUnloadedPromise.Promise, Log_1.Log.CheckInfo()) &&
                                Log_1.Log.Info("SeamlessTravel", 50, "[无缝加载]等待地板消失(完成)"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载编队(开始)"), this.m6(
                                    "IosAuditController.Load:LoadFormation Start"), await ModelManager_1
                                .ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, this.m6(
                                    "IosAuditController.Load:LoadFormation End"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载编队(完成)"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 17, "加载场景:等待场景战斗实体加载(开始)"),
                                await ModelManager_1.ModelManager.BulletModel.WaitSceneBulletOwnerInit()
                                ?.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 17,
                                    "加载场景:等待场景战斗实体加载(完成)"), l.CreateEntitiesProfiler.Stop(), this.m6(
                                    "IosAuditController.Load:CreateEntities End"), LoadingController_1
                                .LoadingController.SetProgress(ELoadingPhase_1
                                    .CREATE_ENTITY_END_PROGRESS), cpp_1.FKuroPerfSightHelper.EndExtTag(
                                    "Load.CreateEntity"), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                    "Load.CheckRenderAssets"), l.WaitRenderAssetsProfiler.Restart();
                            let e = !0;
                            (e = Info_1.Info.IsPlayInEditor ? UE.KuroEditorUtilityLibrary
                                .GetGConfigEditorSettings(
                                    "/Script/KuroEditorUtility.KuroEditorUtilitySetting",
                                    "WaitHLODResInLoading") : e) ? await this
                                .CheckRenderAssetsStreamingCompleted(l.BornLocation, "加载场景:"): (l
                                    .RenderAssetDone = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                        "World", 41,
                                        "加载场景:编辑器跳过等待Streaming阶段，加速进入场景。你可以在UGS勾选发布模式来恢复等待。", [
                                            "DoWaitStreamingCompleted", e
                                        ])), l.WaitRenderAssetsProfiler.Stop(), EventSystem_1
                                .EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:修正主控玩家地面位置(开始)"),
                                d ? (SeamlessTravelController_1.SeamlessTravelController
                                    .SetCurrentEntityAction(n), ModelManager_1.ModelManager
                                    .SeamlessTravelModel?.UseKeepKite && ModelManager_1.ModelManager
                                    .SeamlessTravelModel.SeamlessTravelKeepKite?.IsActive &&
                                    ModelManager_1.ModelManager.SeamlessTravelModel
                                    .SeamlessTravelKeepKite?.UpdateKeepKite()) : this.FixBornLocation(),
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                    "加载场景:修正主控玩家地面位置(完成)"), ControllerHolder_1.ControllerHolder
                                .RoleTriggerController.UpdateTransform(), l
                                .AttachStreamingSourcesToActor(ControllerHolder_1.ControllerHolder
                                    .RoleTriggerController.GetMyRoleTriggerOrUndefined()), l
                                .LoadingPhase = 16, cpp_1.FKuroPerfSightHelper.EndExtTag(
                                    "Load.CheckRenderAssets")
                        }
                        l.WorldDoneProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                "Load.WorldDone"), l.LoadingPhase = 17, l.WorldDone = !0, ModelManager_1
                            .ModelManager.CreatureModel.SetIsLoadingScene(!1), ControllerHolder_1
                            .ControllerHolder.InputController.SetMoveControlEnabled(!0, !0, !0, !0),
                            LevelEventLockInputState_1.LevelEventLockInputState.Unlock(),
                            InputDistributeController_1.InputDistributeController.RefreshInputTag(),
                            GlobalData_1.GlobalData.BpEventManager.WorldDoneNotify.Broadcast(), Log_1
                            .Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:派发WorldDone事件通知"),
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldDone),
                            EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                                .TsWorldDone), await this.BXC(), RoleAudioController_1
                            .RoleAudioController.SetUpdateAudioDynamicTrace(!0), l.PlayTravelMp4 || (
                                this.m6("IosAuditController.Load:OpenBattleViewFromLoading Start"), l
                                .OpenBattleViewProfiler.Restart(), ModelManager_1.ModelManager
                                .SeamlessTravelModel?.IsSeamlessTravel || await BattleUiControl_1
                                .BattleUiControl.OpenBattleViewFromLoading(), l.OpenBattleViewProfiler
                                .Stop(), this.m6(
                                    "IosAuditController.Load:OpenBattleViewFromLoading End")), d || (
                                CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
                                .ResetArmLengthAndRotation(Rotator_1.Rotator.ZeroRotator),
                                CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
                                .ResetInitialCameraRotation()), LoadingController_1.LoadingController
                            .SetProgress(ELoadingPhase_1.WORLD_DONE_END_PROGRESS), l.LoadingPhase = 18,
                            cpp_1.FKuroPerfSightHelper.EndExtTag("Load.WorldDone"), l.WorldDoneProfiler
                            .Stop();
                        {
                            ModelManager_1.ModelManager.GameModeModel.CloseLoadingProfiler.Restart(),
                                cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.CloseLoading"),
                                LoadModeManager_1.LoadModeManager.ResetLoadModeByReason(
                                    "GameModeControllerLoad"), ControllerHolder_1.ControllerHolder
                                .WorldController.ForceGarbageCollection(!1), l.LoadingPhase = 19,
                                ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel ? (
                                    await SeamlessTravelController_1.SeamlessTravelController
                                    .EndSeamlessTravel(), ModelManager_1.ModelManager.LoadingModel
                                    .SetIsLoading(!1)) : ModelManager_1.ModelManager.GameModeModel
                                .UseAsBlackScreen ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit",
                                        45, "加载场景:关闭纯黑幕界面(开始)"), await LoadingController_1
                                    .LoadingController.GameModeCloseLoading(),
                                    await LevelLoadingController_1.LevelLoadingController
                                    .WaitCloseLoading(7, "Loading"), ModelManager_1.ModelManager
                                    .GameModeModel.UseAsBlackScreen = !1, ModelManager_1.ModelManager
                                    .GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType
                                    .Black, ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1),
                                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 45,
                                        "加载场景:关闭纯黑幕界面(完成)")) : ModelManager_1.ModelManager.GameModeModel
                                .PlayTravelMp4 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                        "加载场景:等待CG结束(开始)"), await ModelManager_1.ModelManager
                                    .GameModeModel.VideoStartPromise.Promise, this.m6(
                                        "IosAuditController.Load:OpenBattleViewFromLoading Start"), l
                                    .CloseLoadingPhaseOpenBattleViewProfiler.Restart(), ModelManager_1
                                    .ModelManager.SeamlessTravelModel?.IsSeamlessTravel ||
                                    await BattleUiControl_1.BattleUiControl.OpenBattleViewFromLoading(),
                                    l.CloseLoadingPhaseOpenBattleViewProfiler.Stop(), this.m6(
                                        "IosAuditController.Load:OpenBattleViewFromLoading End"), this
                                    .m6("IosAuditController.Load:CloseLoading Start"),
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    this.m6("IosAuditController.Load:CloseLoading End"),
                                    IosAuditController.SetTravelMp4(!1, void 0), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:等待CG结束(完成)")) :
                                ModelManager_1.ModelManager.GameModeModel.UseShowCenterText ? (Log_1.Log
                                    .CheckInfo() && Log_1.Log.Info("IosAudit", 45, "加载场景:关闭黑幕白字界面(开始)"),
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    await LevelLoadingController_1.LevelLoadingController
                                    .WaitCloseLoading(7), ModelManager_1.ModelManager.GameModeModel
                                    .ShowCenterTextFlow = void 0, ModelManager_1.ModelManager
                                    .GameModeModel.UseShowCenterText = !1, ModelManager_1.ModelManager
                                    .LoadingModel.SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("IosAudit", 45, "加载场景:关闭黑幕白字界面(完成)")) : ModelManager_1
                                .ModelManager.GameModeModel.PlayFlowPb ? (Log_1.Log.CheckInfo() && Log_1
                                    .Log.Info("IosAudit", 74, "加载场景:关闭剧情过渡界面(开始)"), await ModelManager_1
                                    .ModelManager.GameModeModel.PlayFlowEndPromise.Promise,
                                    await TeleportTransitionHelper_1.TeleportTransitionHelper
                                    .WaitPlayFlowFadeOut(ModelManager_1.ModelManager.GameModeModel
                                        .PlayFlowPb), await LoadingController_1.LoadingController
                                    .GameModeCloseLoading(), ModelManager_1.ModelManager.GameModeModel
                                    .PlayFlowPb = void 0, ModelManager_1.ModelManager.LoadingModel
                                    .SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                        "IosAudit", 74, "加载场景:关闭剧情过渡界面(完成)")) : ModelManager_1
                                .ModelManager.GameModeModel.SpecialTransitionPb ? (Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 87, "加载场景:关闭特殊过渡界面(开始)"),
                                    await ControllerHolder_1.ControllerHolder
                                    .SpecialTransitionController.CloseSpecialTransitionLoading(),
                                    ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1),
                                    ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb =
                                    void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 87,
                                        "加载场景:关闭特殊过渡界面(完成)")) : (Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("IosAudit", 3, "加载场景:关闭Loading界面(开始)"), this.m6(
                                        "IosAuditController.Load:CloseLoading Start"),
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    this.m6("IosAuditController.Load:CloseLoading End"), Log_1.Log
                                    .CheckInfo() && Log_1.Log.Info("IosAudit", 3,
                                        "加载场景:关闭Loading界面(完成)")), l.LoadingPhase = 20, Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:通知服务端加载完成（开始）"),
                                this.m6("IosAuditController.Load:SceneLoadingFinishRequest Start"),
                                await ControllerHolder_1.ControllerHolder.CreatureController
                                .SceneLoadingFinishRequest(i.BKn), this.m6(
                                    "IosAuditController.Load:SceneLoadingFinishRequest End"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:通知服务端加载完成（完成）");
                            var o = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon
                                .MapConfigId,
                                t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id,
                                r = Vector_1.Vector.Create(l.BornLocation);
                            ControllerHolder_1.ControllerHolder.UnopenedAreaController
                                .OnCheckUnopenedArea(r, o, t) || (Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("IosAudit", 3, "加载场景:检测到处于未开放区域，请求传送"), r = Protocol_1.Aki
                                    .Protocol.ECs.create(), Net_1.Net.Call(16437, r, () => {})),
                                ModelManager_1.ModelManager.GameModeModel.MapConfig.IgnoreWorldOrigin ?
                                (WorldController_1.WorldController.SetEnableWorldOrigin(!0),
                                    WorldController_1.WorldController.EndWorldOriginInLoadingMode(
                                        "JoinScene", Vector_1.Vector.ZeroVector), WorldController_1
                                    .WorldController.SetEnableWorldOrigin(!1)) : (WorldController_1
                                    .WorldController.SetEnableWorldOrigin(!0), WorldController_1
                                    .WorldController.EndWorldOriginInLoadingMode("JoinScene",
                                        ModelManager_1.ModelManager.GameModeModel.RoleLocation)),
                                PerfSightController_1.PerfSightController.MarkLevelLoadCompleted(),
                                ControllerHolder_1.ControllerHolder.BlackScreenFadeController
                                .NeedGuarantee = !0, l.WorldDoneAndLoadingClosed = !0, l.LoadingPhase =
                                1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .WorldDoneAndCloseLoading), l.ResetPromise(), this.m6(
                                    "IosAuditController.Load: End"), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("IosAudit", 3, "加载场景:加载完成");
                            let e = "Unknown";
                            o = ModelManager_1.ModelManager.KuroSdkModel.GetBasicInfo(), t = (o && (e =
                                    o.ModelName), CloudGameManagerLauncher_1
                                .CloudGameManagerLauncher.IsPreLaunch && (Log_1.Log.CheckInfo() &&
                                    Log_1.Log.Info("IosAudit", 16, "CloudGame 进入游戏"), UE
                                    .KuroCloudGameWrapper.SendDataToPipeBinary("HotPatchEnterGame")
                                    ), ModelManager_1.ModelManager.GameModeModel
                                .CloseLoadingProfiler.Stop(), ModelManager_1.ModelManager
                                .GameModeModel.LoadWorldProfiler.Stop(), this.PrintLoadDetail(l
                                    .BornLocation ?? new UE.VectorDouble), {
                                    ...new LogReportDefine_1.PlayerCommonLogData,
                                    event_id: "3",
                                    i_inst_id: ModelManager_1.ModelManager.GameModeModel
                                        .InstanceDungeon.Id.toString(),
                                    i_cost_time: ModelManager_1.ModelManager.GameModeModel
                                        .LoadWorldProfiler.Time.toString(),
                                    s_device_type: e
                                });
                            LogReportController_1.LogReportController.LogReport(t), cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load.CloseLoading"), cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load")
                        }
                        return !(ModelManager_1.ModelManager.GameModeModel.ForceClientTravel = !1)
                    });
                    TaskSystem_1.TaskSystem.AddTask(e), await TaskSystem_1.TaskSystem.Run()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:出生点旋转无效");
            else Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:出生点坐标无效")
        }
        static m6(e) {
            e = Stats_1.Stat.CreateNoFlameGraph(e);
            e.Start(), e.Stop()
        }
        static RegisterDataLayerChange() {
            var e;
            ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && ((e = UE
                    .KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                        .DataLayerSubsystem.StaticClass())) ? (ModelManager_1.ModelManager.GameModeModel
                    .HasDataLayer(WorldDefine_1.SpecificVolumeDatalayer1.toString()) || RenderModuleController_1
                    .RenderModuleController.SetWorldPartitionDataLayerState(WorldDefine_1
                        .SpecificVolumeDatalayer1.toString(), !1), ModelManager_1.ModelManager.GameModeModel
                    .HasDataLayer(WorldDefine_1.SpecificVolumeDatalayer2.toString()) || RenderModuleController_1
                    .RenderModuleController.SetWorldPartitionDataLayerState(WorldDefine_1
                        .SpecificVolumeDatalayer2.toString(), !1), e.OnGlobalDataLayerActivationStateChanged
                    .Add(this.tJd), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 70, "注册DataLayer变化监听")
                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 70, "注册DataLayer变化监听失败", [
                    "DatalayerSubSystem", e
                ]))
        }
        static PrintWorldPartitionDebugInfo(e, o, t, r, a) {
            e ? (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .WorldPartitionSubsystem.StaticClass()) || Log_1.Log.CheckError() && Log_1.Log.Error(
                    "IosAudit", 70, "WorldPartitionSubsystem不存在"), e.LogStreamingStuckInfo2(o, t, r, a)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("IosAudit", 70, "WorldPartitionStreamingSourceComponent不存在")
        }
        static SwitchDataLayer(e, o, t, r, a, i, l) {
            IosAuditController.AwaitSwitchDataLayer(e, o, t, r, a, i, l)
        }
        static Fgg() {
            if (!IosAuditController.iEf.size) {
                let e = void 0;
                for (; !IosAuditController.eEf.Empty && !e;) e = IosAuditController.eEf.Pop();
                e && (IosAuditController.iEf.add(e), e.StartTask())
            }
        }
        static async AwaitSwitchDataLayer(e, o, t, r, a, i, l) {
            (ModelManager_1.ModelManager.TeleportModel?.IsTeleport || ModelManager_1.ModelManager.GameModeModel
                ?.Loading) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("IosAudit", 39,
                "切换DataLayer时正在传送/加载中，会被TaskSystem按序延后处理");
            var n = new AsyncTask_1.AsyncTask("SwitchDataLayer", async () => (await IosAuditController.Ngg(e, o, t,
                r, a, i, l), !0));
            TaskSystem_1.TaskSystem.AddTask(n), TaskSystem_1.TaskSystem.Run(), await n.Promise
        }
        static async Ngg(i, l, n, _, d, s, g) {
            if (ModelManager_1.ModelManager.AutoRunModel?.IsInLogicTreeGmMode()) Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("IosAudit", 39, "切换DataLayer:遇到不应执行切换DataLayer的情况，使用伪切换DataLayer替代"), this.CKs(i, l, n);
            else {
                if (!StringUtils_1.StringUtils.IsBlank(s) || !StringUtils_1.StringUtils.IsBlank(g))
                return new Promise((o, e) => {
                        var t = new DataLayerTransitionTask_1.DataLayersTransitionTask;
                        t.ToActivateDataLayerLabels = new Set;
                        for (const r of l) t.ToActivateDataLayerLabels.add(new UE.FName(r));
                        t.ToDeactivateDataLayerLabels = new Set;
                        for (const a of i) t.ToDeactivateDataLayerLabels.add(new UE.FName(a));
                        t.MatPathForActivating = s, t.MatPathForDeactivating = g, t.SeqMarkBeforeModifyMat =
                            d, t.SeqPath = _, t.ShouldWaitDataLayersActivateFinish = !0, t
                            .TaskFinishCallback = e => {
                                n?.(!0), IosAuditController.wfr(), this.ZMf(e), o(!0)
                            }, IosAuditController.eEf.Push(t), IosAuditController.Fgg()
                    });
                if (StringUtils_1.StringUtils.IsBlank(_)) await this.Rfr(i, l, n);
                else {
                    ModelManager_1.ModelManager.GameModeModel.CreateSwitchDataLayerWithSequencePromise(),
                        ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.LevelSequence, e => {
                            ModelManager_1.ModelManager.GameModeModel.LoadSwitchDataLayerSequencePromise
                                .SetResult(e)
                        });
                    var e = await ModelManager_1.ModelManager.GameModeModel.LoadSwitchDataLayerSequencePromise
                        .Promise;
                    if (!e?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                        "IosAuditController.SwitchDataLayer:找不到Sequence资源", ["sequencePath", _]), !1;
                    this.$vn ? this.$vn.SetSequenceData(e) : this.$vn = new SimpleLevelSequenceActor_1.default(e),
                        ModelManager_1.ModelManager.GameModeModel.RenderAssetDone = !1;
                    e = [];
                    this.$vn.AddOnStopCallback(() => {
                            ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerWithSequencePromise
                                ?.SetResult(!0)
                        }), this.$vn.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct), this.Rfr(
                            e, l, void 0, !1, !1), await ModelManager_1.ModelManager.GameModeModel
                        .SwitchDataLayerWithSequencePromise.Promise, await this.Rfr(i, e, n, !1, !1), TimerSystem_1
                        .TimerSystem.Delay(() => {
                            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                                "r.kuro.CustomCullFlag 0")
                        }, +CommonDefine_1.MILLIONSECOND_PER_SECOND);
                    const o = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                    if (o) {
                        const t = o.ActorLocationProxy;
                        this.CheckRenderAssetsStreamingCompleted(o.ActorLocation, "切换DataLayer", () => (o
                                .ActorLocationProxy.Subtraction(t, this.jRc), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("World", 79, "切换DataLayer:检测渲染资源流送是否提前结束", ["提前结束", this.jRc
                                .SizeSquared() > RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE
                                ], ["距离变动", this.jRc.Size()]), this.jRc.SizeSquared() >
                                RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE))
                            .then(() => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation)
                            })
                    }
                }
                IosAuditController.wfr()
            }
            return !0
        }
        static async Rfr(e, o, t, r = !0, a = !0) {
            var i = ModelManager_1.ModelManager.GameModeModel;
            if (i.DataLayerSwitching) Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 29, "当前正在切换DataLayer"),
                t?.(!1);
            else {
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "切换DataLayer:(开始)", ["卸载的DataLayer", e
                        ?.join()
                    ], ["加载的DataLayer", o?.join()]), i.BeginDataLayerChange(), ModelManager_1.ModelManager
                    .GameModeModel.AddLoadMapHandle("SwitchDataLayerInternal"), r && LoadModeManager_1
                    .LoadModeManager.SetLoadModeByReason("Loading", "SwitchDataLayer"), (e?.length || o?.length) &&
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelEnvChange, 1), e?.length) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "切换DataLayer:卸载DataLayer(开始)");
                    for (const n of e) IosAuditController.Ufr(n);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "切换DataLayer:卸载DataLayer(完成)")
                }
                if (o?.length) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "切换DataLayer:加载DataLayer(开始)");
                    for (const _ of o) IosAuditController.Afr(_);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "切换DataLayer:加载DataLayer(完成)")
                }
                a && (i.RenderAssetDone = !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29,
                    "切换DataLayer:检测场景流送(开始)"), this.m6(
                    "IosAuditController.SwitchDataLayer:CheckStreaming Start");
                const l = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                if (l) {
                    const d = l.ActorLocationProxy;
                    await this.Pfr(i.DataLayerChangeVoxelPromise, i.DataLayerChangeStreamingPromise, () => (l
                        .ActorLocationProxy.Subtraction(d, this.jRc), Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("World", 79, "切换DataLayer:检测场景流送是否提前结束", ["提前结束", this.jRc.SizeSquared() >
                            RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE
                        ], ["距离变动", this.jRc.Size()]), this.jRc.SizeSquared() >
                        RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE))
                }
                if (this.m6("IosAuditController.SwitchDataLayer:CheckStreaming End"), Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("IosAudit", 29, "切换DataLayer:检测场景流送(完成)"), r && LoadModeManager_1.LoadModeManager
                    .ResetLoadModeByReason("SwitchDataLayer"), ModelManager_1.ModelManager.GameModeModel
                    .RemoveLoadMapHandle("SwitchDataLayerInternal"), i.DataLayerSwitching) {
                    if (ControllerHolder_1.ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1
                            .Aki.Protocol.Nks.Proto_Normal), a && l) {
                        const s = l.ActorLocationProxy;
                        await this.CheckRenderAssetsStreamingCompleted(l.ActorLocation, "切换DataLayer", () => (l
                            .ActorLocationProxy.Subtraction(s, this.jRc), Log_1.Log.CheckInfo() && Log_1.Log
                            .Info("World", 79, "切换DataLayer:检测渲染资源流送是否提前结束", ["提前结束", this.jRc
                            .SizeSquared() > RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE
                            ], ["距离变动", this.jRc.Size()]), this.jRc.SizeSquared() >
                            RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE)), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.FixBornLocation)
                    }
                    i.EndDataLayerChange(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29,
                        "切换DataLayer:(完成)")
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "切换DataLayer:加载场景打断DataLayer切换");
                t?.(!0)
            }
        }
        static CKs(e, o, t) {
            ModelManager_1.ModelManager.GameModeModel.DataLayerSwitching ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "IosAudit", 29, "伪切换DataLayer: 当前正在切换DataLayer"), t?.(!1)) : (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("IosAudit", 29, "伪切换DataLayer:(开始)", ["卸载的DataLayer", e?.join()], ["加载的DataLayer", o
                    ?.join()
                ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 39, "伪切换DataLayer:更新缓存的DataLayer变更信息"),
                ModelManager_1.ModelManager.AutoRunModel?.UpdateCachedDataLayerInfo(o, e), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("IosAudit", 39, "伪切换DataLayer:通知服务器切换完成"), IosAuditController.wfr(),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 29, "伪切换DataLayer:(完成)"), t?.(!0))
        }
        static IsInInstance() {
            return ModelManager_1.ModelManager.GameModeModel.InstanceType >= Protocol_1.Aki.Protocol.i4s
                .Proto_NormalInstance
        }
        static CanLoadEntity() {
            var e = ModelManager_1.ModelManager.GameModeModel;
            return e.WorldDone && !e.IsTeleport && !e.ChangeModeState
        }
        static InitAllPlayerStarts() {
            var e = (0, puerts_1.$ref)(UE.NewArray(UE.Actor)),
                o = (UE.GameplayStatics.GetAllActorsOfClass(GlobalData_1.GlobalData.World, UE.PlayerStart
                    .StaticClass(), e), ModelManager_1.ModelManager.GameModeModel.ClearPlayerStart(), (0,
                    puerts_1.$unref)(e));
            if (0 < o.Num())
                for (let e = 0; e < o.Num(); ++e) ModelManager_1.ModelManager.GameModeModel.AddPlayerStart(o.Get(e))
        }
        static PrintLoadDetail(e) {
            var o, t, r, a, i = ModelManager_1.ModelManager.GameModeModel.LoadWorldProfiler,
                l = (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "加载详情", ["MapPath", ModelManager_1
                    .ModelManager.GameModeModel.MapPath
                ], ["耗时", i.ToString()]), ModelManager_1.ModelManager.PreloadModel.ResourcesLoadTime);
            if (l.sort((e, o) => o[1] - e[1]), UE.KuroStaticLibrary.IsWithEditor() && (i = UE.KuroStaticLibrary
                    .GetPIEStartTimeInSeconds(), a = UE.KuroStaticLibrary.GetPlatformTimeInSeconds(), o = (r = (e,
                        o) => {
                        var t, r = e.indexOf(o);
                        return -1 !== r ? (t = e.indexOf(" ", r + o.length), e.substring(r + o.length, -1 ===
                            t ? e.length : t)) : ""
                    })(t = UE.KismetSystemLibrary.GetCommandLine(), "-KuroPipelineTag="), t = (r = r(t,
                            "-KuroTsSilentLoginTestFile=")
                        .replace(/\//g, "\\")
                        .split("\\"))[r.length - 1], r = {
                        Version: BaseConfigController_1.BaseConfigController.GetVersionString(),
                        LoadingTime: a - i,
                        MapPath: ModelManager_1.ModelManager.GameModeModel.MapPath,
                        BornLocation: e.ToString(),
                        TestName: t,
                        PipelineTag: o
                    }, a = JSON.stringify(r), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 76,
                        "UE_TraceProfile_Event", ["value", a]), cpp_1.FThinkingAnalyticsForPuerts.Track(
                        "UE_TraceProfile_Event", a, GAME_MODE_CTRL_THINKING_INDEX) ? TimerSystem_1.TimerSystem.Next(
                        () => {
                            cpp_1.FThinkingAnalyticsForPuerts.Flush(GAME_MODE_CTRL_THINKING_INDEX)
                        }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("IosAudit", 76, "TraceProfile report fail")),
                ModelManager_1.ModelManager.PreloadModel.LoadAssetOneByOneState) {
                for (let o = 0; o < GameModeController_1.TOP_CONSUMING_COUNT && !(o >= l.length); ++o) {
                    var n = l[o];
                    let e = "";
                    var _ = n[1];
                    e = _ < ONE_SECOND ? _ + " ms" : _ / ONE_SECOND + " s", Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "World", 3, "资源耗时Top20", ["耗时", e], ["资源路径", n[0]])
                }
                ModelManager_1.ModelManager.PreloadModel.ClearResourcesLoadTime()
            }
        }
        static SetTimeDilation(e, t = 0) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 54, "时停:调用假时停", ["timeDilation", e], [
                "timeDilationType", t
            ]);
            var r = ModelManager_1.ModelManager.GameModeModel.TimeDilationMap;
            if (1 === e ? r.delete(t) : r.set(t, e), ModelManager_1.ModelManager.GameModeModel
                .ForceDisableGamePaused) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 45,
                "时停:由于在传送过程中，不执行假时停，只保存", ["timeDilation", e], ["timeDilationType", t]);
            else {
                let e = 1,
                    o = 1;
                for (var [a, i] of r) e *= i, 0 == (a & GameModeModel_1.PAUSE_TYPE) && (o *= i);
                e < MathUtils_1.MathUtils.SmallNumber && (e = 0), o < MathUtils_1.MathUtils.SmallNumber && (o = 0),
                    0 == (t & GameModeModel_1.PAUSE_TYPE) && (Time_1.Time.OriginTimeDilation = o), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("IosAudit", 54, "时停:假时停计算后的值", ["finalDilation", e], [
                        "finalDilationWithoutPause", o
                    ], ["Time.OriginTimeDilation", Time_1.Time.OriginTimeDilation]), TickSystem_1.TickSystem
                    .IsSetPaused && !TickSystem_1.TickSystem.IsPaused ? ModelManager_1.ModelManager.GameModeModel
                    .SetCacheTimeDilationValue(e) : this.hTm(e)
            }
        }
        static hTm(e) {
            ModelManager_1.ModelManager.GameModeModel.ClearCacheTimeDilationValue(), Time_1.Time.SetTimeDilation(e),
                ControllerHolder_1.ControllerHolder.TimeOfDayController.ChangeTimeScale(e), ControllerHolder_1
                .ControllerHolder.CharacterController.SetTimeDilation(e), ControllerHolder_1.ControllerHolder
                .FormationDataController.SetTimeDilation(e), ControllerHolder_1.ControllerHolder.BulletController
                .SetTimeDilation(e), CameraController_1.CameraController.SetTimeDilation(e), ControllerHolder_1
                .ControllerHolder.ComponentForceTickController.SetTimeDilation(e), EffectEnvironment_1
                .EffectEnvironment.GlobalTimeScale = e;
            var o = Protocol_1.Aki.Protocol.GCs.create();
            o.dKn = e, Net_1.Net.Send(16566, o), 0 === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .PauseGame, 1), 1 === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PauseGame,
                0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TriggerUiTimeDilation)
        }
        static FixBornLocation(e = void 0) {
            var o;
            Global_1.Global.BaseCharacter && !(Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity
                    .GetComponent(247))
                ?.IsOnVehicle && (e ? Global_1.Global.BaseCharacter.CharacterActorComponent
                    .TeleportAndFindStandLocation(e) : Global_1.Global.BaseCharacter.CharacterActorComponent
                    .FixBornLocation("主控玩家.修正地面", !0), Global_1.Global.BaseCharacter.KuroSetMovementMode({
                        Mode: 1,
                        Context: "[IosAuditController.FixBornLocation]"
                    }), (o = (e = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity)
                        .GetComponent(191)) && o.MainAnimInstance?.SyncAnimStates(void 0), e.GetComponent(192)
                    ?.StopAllAddMove(), e.GetComponent(189)
                    ?.ResetCharState())
        }
        static LoadDataLayers(e) {
            let o = UE.KuroStaticLibrary.IsLowMemoryDevice();
            var t, r;
            if (2 === Info_1.Info.PlatformType && (r = (t = GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .PhysicalGBRam) <= 6, o = o || r, Log_1.Log.CheckInfo()) && Log_1.Log.Info("IosAudit", 94,
                    "判断Android低内存", ["PhysicalMemory", r], ["totalMemoryGB", t]), RenderModuleController_1
                .RenderModuleController.SetWorldPartitionDataLayerState("DatalayerRuntime_HideInLowMemDevice", !o),
                e?.bRs) {
                var a = [...ModelManager_1.ModelManager.GameModeModel.GetAllDataLayers()];
                for (const n of e.bRs) {
                    var i, l = DataLayerConfigById_1.configDataLayerConfigById.GetConfig(n);
                    l ? (l = l.DataLayer, ModelManager_1.ModelManager.GameModeModel.HasDataLayer(l) ? 0 <= (i = a
                            .indexOf(l)) && a.splice(i, 1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "IosAudit", 3, "加载场景:加载DataLayer", ["DataLayer", l]), IosAuditController.Afr(l))) :
                        Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:加载DataLayer失败,不存在的配置Id", [
                            "DataLayerId:", n
                        ])
                }
                for (const _ of a) IosAuditController.Ufr(_)
            }
        }
        static Afr(e) {
            ModelManager_1.ModelManager.GameModeModel.AddDataLayer(e), RenderModuleController_1
                .RenderModuleController.SetWorldPartitionDataLayerState(e, !0)
        }
        static Ufr(e) {
            ModelManager_1.ModelManager.GameModeModel.RemoveDataLayer(e), RenderModuleController_1
                .RenderModuleController.SetWorldPartitionDataLayerState(e, !1)
        }
        static wfr() {
            var e = Protocol_1.Aki.Protocol.lms.create();
            e.r6n = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id, Net_1.Net.Call(22065, e, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21430)
            })
        }
        static ApplyMaterialParameterCollection(e) {
            ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.clear();
            for (const t of Object.keys(e)) {
                var o = e[t],
                    o = AreaMpcById_1.configAreaMpcById.GetConfig(o)
                    .MpcData;
                o && "None" !== o && "Empty" !== o ? ModelManager_1.ModelManager.GameModeModel
                    .MaterialParameterCollectionMap.set(o, !1) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "IosAudit", 29, "加载场景: 未配置对应区域的MPCData", ["AreaId", t], ["MpcData", o])
            }
            if (0 === ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.size) ModelManager_1
                .ModelManager.GameModeModel.ApplyMaterialParameterCollectionPromise.SetResult(!0);
            else
                for (const r of ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.keys())
                    ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.ItemMaterialControllerMPCData_C, e => {
                        e?.IsValid() ? ModelManager_1.ModelManager.RenderModuleModel
                            .UpdateItemMaterialParameterCollection(e) : Log_1.Log.CheckError() && Log_1.Log
                            .Error("IosAudit", 29, "加载场景: MPCData无效"), ModelManager_1.ModelManager.GameModeModel
                            .MaterialParameterCollectionMap.set(r, !0), IosAuditController.Bfr()
                    })
        }
        static Bfr() {
            let e = !0;
            for (const o of ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.values()) e =
                o && e;
            e && ModelManager_1.ModelManager.GameModeModel.ApplyMaterialParameterCollectionPromise.SetResult(!0)
        }
        static async SwitchStreamingSource(e, o, t, r) {
            if (e)
                if (ModelManager_1.ModelManager.GameModeModel?.AttachStreamingSourcesToActor(e)) {
                    if (o) try {
                        t && MovementLockController_1.MovementLockController.Lock(1);
                        var a = new CustomPromise_1.CustomPromise,
                            i = new CustomPromise_1.CustomPromise;
                        await this.Pfr(a, i), t && MovementLockController_1.MovementLockController.Unlock()
                    } catch (e) {
                        e instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("IosAudit", 61,
                                "SwitchStreamingSource：等待流送源流送，发生异常", e), t && MovementLockController_1
                            .MovementLockController.Unlock()
                    }
                    r && MovementLockController_1.MovementLockController.Lock(r)
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 61,
                    "SwitchStreamingSource：AttachStreamingSourcesToActor异常");
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 61, "SwitchStreamingSource：Actor为空")
        }
        static async Pfr(e, o, t) {
            var r, a = ModelManager_1.ModelManager.GameModeModel;
            TimerSystem_1.TimerSystem.Has(a.CheckStreamingCompletedTimerId) ? Log_1.Log.CheckError() && Log_1.Log
                .Error("IosAudit", 29, "[CheckWorldPartitionStreamingCompleted] 重复检查场景流送", ["地图Id", a.MapConfig
                    .MapId
                ], ["副本Id", a.InstanceDungeon.Id]) : a.UseWorldPartition && (r = ModelManager_1.ModelManager
                    .GameModeModel.VoxelStreamingSource.GetComponentByClass(UE
                        .WorldPartitionStreamingSourceComponent.StaticClass()), a.CheckStreamingCompletedTimerId =
                    this.ZQs(r, e, void 0, void 0, !1, t), await e.Promise, TimerSystem_1.TimerSystem.Remove(a
                        .CheckStreamingCompletedTimerId), r = ModelManager_1.ModelManager.GameModeModel
                    .StreamingSource.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()), a
                    .CheckStreamingCompletedTimerId = this.ZQs(r, o, void 0, void 0, !1, t), await o.Promise,
                    TimerSystem_1.TimerSystem.Remove(a.CheckStreamingCompletedTimerId), a
                    .CheckStreamingCompletedTimerId = void 0)
        }
        static ZQs(r, a, i, l, n = !1, _) {
            var e = r.TargetGrids;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "[CheckTargetStreamingCompleted] 检测参数", [
                "dataLayers", void 0 !== i && 0 < i.Num() ? i.Get(0)
                .toString() : void 0
            ], ["targetGrids", void 0 !== e && 0 < e.Num() ? e.Get(0)
                .toString() : void 0
            ]);
            let d = !1,
                s = 0;
            const g = TimerSystem_1.TimerSystem.Forever(() => {
                function e(e = !1) {
                    (s += ResourceSystem_1.CHECK_STREAMING_INTERVAL) >= exports
                        .LOG_STREAMING_STUCK_INTERVAL && (IosAuditController.PrintWorldPartitionDebugInfo(r,
                            i, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, e), s = 0)
                }
                if (_?.()) Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "检查加载场景提前结束");
                else {
                    if (!d) {
                        var o, t = r.IsStreamingCompletedForLayers2(i, !1, ResourceSystem_1
                            .STREAMING_SOURCE_RADIUS, !0, cellProgress, !1);
                        if (l && (o = (0, puerts_1.$unref)(cellProgress), l(o)), !t) return void e(d);
                        (d = n) && Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 60,
                            "加载场景:检测场景物理体(开始)")
                    }
                    if (d) {
                        if (!r.IsStreamingCompletedForLayers2(i, !1, ResourceSystem_1
                                .STREAMING_SOURCE_RADIUS, !1, cellProgress, !0)) return void e(d);
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 60, "加载场景:检测场景物理体(结束)")
                    }
                }
                TimerSystem_1.TimerSystem.Remove(g), a.SetResult(!0)
            }, ResourceSystem_1.CHECK_STREAMING_INTERVAL);
            return g
        }
        static InitStreamingSources() {
            var e = ModelManager_1.ModelManager.GameModeModel;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition && e.BornLocation && e.InitStreamingSources()
        }
        static async CheckVoxelStreamingCompleted(o, t) {
            var e, r, a = ModelManager_1.ModelManager.GameModeModel;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition ? (a.UseWorldPartition = !0, (e = a.BornLocation) ? (Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("World", 3, "[SoloGameMode.CheckVoxelStreamingCompleted] 玩家出生点。", [
                            "Location", e
                        ]), (e = ModelManager_1.ModelManager.GameModeModel.VoxelStreamingSource.GetComponentByClass(
                            UE.WorldPartitionStreamingSourceComponent.StaticClass()))
                        .EnableStreamingSource(), r = a.VoxelStreamingCompleted, a.CheckStreamingCompletedTimerId =
                        this.ZQs(e, r, void 0, e => {
                            LoadingController_1.LoadingController.AddProgress(Math.min(e * o, o), t)
                        }), await r.Promise, a.CheckStreamingCompletedTimerId = void 0) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("IosAudit", 3, "[SoloGameMode.CheckVoxelStreamingCompleted] 无法找到出生点。", ["地图Id",
                        a.MapConfig.MapId
                    ], ["副本Id", a.InstanceDungeon.Id])) : (a.UseWorldPartition = !1, a.VoxelStreamingCompleted
                    .SetResult(!0), LoadingController_1.LoadingController.AddProgress(o, t))
        }
        static AppendAllBaseDatalayers(e) {
            for (const o of WorldDefine_1.allBaseDataLayers) e.Add(o)
        }
        static async CheckStreamingCompleted(t, r) {
            var e = ModelManager_1.ModelManager.GameModeModel;
            if (ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo?.ResetInfo(), e.UseWorldPartition) {
                var a = e.BornLocation;
                if (a) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 7,
                        "[SoloGameMode.CheckStreamingCompleted] 玩家出生点。", ["Location", a]);
                    var i = ModelManager_1.ModelManager.GameModeModel.StreamingSource.GetComponentByClass(UE
                            .WorldPartitionStreamingSourceComponent.StaticClass()),
                        l = (i.EnableStreamingSource(), UE.NewArray(UE.BuiltinName));
                    let o = ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(a, !0, !0);
                    if (o) l.Add(o);
                    else {
                        let e = !0;
                        if (Info_1.Info.IsPlayInEditor && (e = UE.KuroEditorUtilityLibrary.GetGConfigEditorSettings(
                                "/Script/KuroEditorUtility.KuroEditorUtilitySetting", "WaitHLODResInLoading")),
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 41, "Wait HLOD data layers in loading",
                                ["DoWaitHLODDataLayers", e]), e)
                            for (const n of WorldDefine_1.dataLayerRuntimeHLOD)(o = FNameUtil_1.FNameUtil
                                .GetDynamicFName(n)) && l.Add(o)
                    }
                    this.AppendAllBaseDatalayers(l);
                    a = e.StreamingCompleted;
                    e.CheckStreamingCompletedTimerId = this.ZQs(i, a, l, e => {
                        LoadingController_1.LoadingController.AddProgress(Math.min(e * t, t), r)
                    }, !0), await a.Promise, e.CheckStreamingCompletedTimerId = void 0
                } else Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3,
                    "[SoloGameMode.CheckStreamingCompleted] 无法找到出生点。", ["地图Id", e.MapConfig.MapId], ["副本Id", e
                        .InstanceDungeon.Id
                    ])
            } else LoadingController_1.LoadingController.AddProgress(t, r), e.StreamingCompleted.SetResult(!0)
        }
        static AddOrRemoveRenderAssetsQueryViewInfo(e, o) {
            var t;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition && (e ? (t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(
                        GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass()))
                    ?.IsValid() && t.D_AddOrRemoveRenderAssetsQueryViewInfo(e, o) : Log_1.Log.CheckError() && Log_1
                    .Log.Error("World", 3, "viewOrigin参数无效", ["坐标", e]))
        }
        static Kta(e, o, t) {
            var r = ModelManager_1.ModelManager.GameModeModel;
            r.CheckRenderAssetsStreamingCompletedTimerId?.Valid() && (TimerSystem_1.TimerSystem.Remove(r
                        .CheckRenderAssetsStreamingCompletedTimerId), r.CheckRenderAssetsStreamingCompletedTimerId =
                    void 0, e = e || UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData
                        .World, UE.WorldPartitionSubsystem.StaticClass()), o = o || new UE
                    .WorldPartitionStreamingQuerySource, e.IsRenderAssetsStreamingCompleted(o, !1, !1, !0), t) &&
                Log_1.Log.CheckError() && Log_1.Log.Error("World", 60, "检查渲染资源(异常结束)", ["是否超时:", !1])
        }
        static async CheckRenderAssetsStreamingCompleted(o, t, r) {
            const a = ModelManager_1.ModelManager.GameModeModel;
            if (!GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition) return a.RenderAssetDone = !0;
            if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "viewOrigin参数无效", ["Reason", t], [
                "坐标", o
            ]), !1;
            const i = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .WorldPartitionSubsystem.StaticClass()),
                l = (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "检查渲染资源(开始)", ["Reason", t], ["坐标", o]),
                    new UE.WorldPartitionStreamingQuerySource(o.op_ToVector(), ResourceSystem_1
                        .RENDER_ASSETS_RADIUS, !1, !1, void 0, !1, !0, void 0)),
                n = (this.Kta(i, l, !0), a.CheckRenderAssetsTimeoutId?.Valid() && (TimerSystem_1.TimerSystem.Remove(
                        a.CheckRenderAssetsTimeoutId), a.CheckRenderAssetsTimeoutId = void 0), new GameModePromise_1
                    .GameModePromise);
            let _ = !1;
            return GlobalData_1.GlobalData.IsPlayInEditor || (a.CheckRenderAssetsTimeoutId = TimerSystem_1
                    .TimerSystem.Delay(() => {
                            Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "检查渲染资源(完成)", ["Reason", t], [
                                    "是否超时:", !0
                                ], ["坐标", o], ["画质", GameSettingsDeviceRender_1.GameSettingsDeviceRender
                                    .GameQualitySettingLevel
                                ], ["相机位置", CameraController_1.CameraController.MainModel.CameraLocation
                                    .ToString()
                                ], ["相机旋转", CameraController_1.CameraController.MainModel.CameraRotator
                                    .ToString()
                                ]), this.Kta(i, l), a.RenderAssetDone = !0, n.SetResult(!0), this
                                .AddOrRemoveRenderAssetsQueryViewInfo(o, 0)
                        }, ResourceSystem_1.RENDER_ASSETS_TIMEOUT, void 0,
                        "IosAuditController.CheckRenderAssetsStreamingCompleted", !1)), a
                .CheckRenderAssetsStreamingCompletedTimerId = TimerSystem_1.TimerSystem.Forever(() => {
                    if (r?.()) Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "检查渲染资源提前结束");
                    else {
                        var e = i.IsRenderAssetsStreamingCompleted(l, _, !1, !1);
                        if (_ = !0, !e) return
                    }
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "检查渲染资源(完成)", ["Reason", t], ["是否超时:", !
                            1
                        ]), a.CheckRenderAssetsTimeoutId?.Valid() && (TimerSystem_1.TimerSystem.Remove(a
                            .CheckRenderAssetsTimeoutId), a.CheckRenderAssetsTimeoutId = void 0), TimerSystem_1
                        .TimerSystem.Remove(a.CheckRenderAssetsStreamingCompletedTimerId), a
                        .CheckRenderAssetsStreamingCompletedTimerId = void 0, a.RenderAssetDone = !0, n
                        .SetResult(!0), this.AddOrRemoveRenderAssetsQueryViewInfo(o, 0)
                }, ResourceSystem_1.CHECK_RENDERASSETS_INTERVAL), n.Promise
        }
        static CheckPreload(o, t) {
            PreloadControllerNew_1.PreloadControllerNew.DoPreload(e => {
                    o?.(e)
                })
                .then(e => {
                    ModelManager_1.ModelManager.GameModeModel.PreloadPromise.SetResult(e), t?.(e)
                })
        }
        static async OpenLoading() {
            var e = new GameModePromise_1.GameModePromise,
                o = ModelManager_1.ModelManager.GameModeModel;
            if (o)
                if (ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel) ModelManager_1.ModelManager
                    .LoadingModel.SetIsLoading(!0), e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0);
                else if (ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4) Log_1.Log.CheckInfo() && Log_1.Log
                .Info("IosAudit", 45, "加载场景:播放CG(开始)"), await LevelLoadingController_1.LevelLoadingController
                .WaitOpenLoading(18, 5, void 0, ModelManager_1.ModelManager.GameModeModel.TravelMp4Path, () => {
                    var e = Protocol_1.Aki.Protocol.D$_.create();
                    e.x$_ = ModelManager_1.ModelManager.GameModeModel.TravelMp4Path ?? "", Net_1.Net.Call(17997,
                        e, e => {
                            e && e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("Teleport", 45, "播放CG完成请求失败", ["ErrorCode", e.Cvs]),
                                ModelManager_1.ModelManager.GameModeModel.VideoStartPromise.SetResult(!0)
                        })
                }, !1), o.OpenLoadingEnd.SetResult(!0), BlackScreenController_1.BlackScreenController
                .RemoveBlackScreen("None", "LeaveScene"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 45,
                    "加载场景:播放CG(完成)"), e.SetResult(!0);
            else {
                if (ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen) Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("IosAudit", 45, "加载场景:打开纯黑幕界面(开始)"), ModelManager_1.ModelManager.LoadingModel
                    .SetIsLoading(!0), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3,
                        "Loading", 1, ModelManager_1.ModelManager.GameModeModel.BlackScreenColor, !1, !1, void 0, !0
                        ), BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"),
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 45, "加载场景:打开纯黑幕界面(完成)");
                else if (ModelManager_1.ModelManager.GameModeModel.UseShowCenterText) Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("IosAudit", 45, "加载场景:打开黑幕白字界面(开始)"), ModelManager_1.ModelManager.LoadingModel
                    .SetIsLoading(!0), await TeleportTransitionHelper_1.TeleportTransitionHelper
                    .PlayTransitionCenterText(ModelManager_1.ModelManager.GameModeModel.ShowCenterTextFlow),
                    BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("IosAudit", 45, "加载场景:打开黑幕白字界面(完成)");
                else {
                    var t = ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb;
                    if (t) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 87, "加载场景:打开特殊过渡界面(开始)"),
                        await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionSpecial(t,
                            "IosAuditProcedure"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 87,
                            "加载场景:打开特殊过渡界面(完成)"), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0);
                    else {
                        t = ModelManager_1.ModelManager.GameModeModel.PlayFlowPb;
                        if (t) {
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 74, "加载场景:打开剧情过渡界面(开始)"),
                                ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0);
                            const r = ModelManager_1.ModelManager.GameModeModel.PlayFlowEndPromise;
                            await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionWithPlayFlow(t,
                                () => {
                                    r?.SetResult(!0)
                                }), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 74, "加载场景:打开剧情过渡界面(完成)")
                        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:打开Loading界面(开始)"),
                            await LoadingController_1.LoadingController.GameModeOpenLoading(), Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:打开Loading界面(完成)")
                    }
                }
                e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0)
            } else e.SetResult(!0);
            return e.Promise
        }
        static SetTravelMp4(e, o) {
            e && !o || (ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = e, ModelManager_1.ModelManager
                .GameModeModel.TravelMp4Path = o)
        }
        static UpdateStreamingQualityLevel() {
            var e, o, t;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                ?.bEnableWorldPartition ? (o = "wp.Runtime.ModifyQualityLevelStreamingValue " + (0 === (e =
                        GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetCurrentDeviceRenderFeature()
                        ?.StreamLevel ?? 0) ? .8 : 1), t = "wp.Runtime.CurStreamingQualityLevel " + e, UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, o), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, t), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("World", 3, "UpdateStreamingQualityLevel", [
                        "bEnableWorldPartition", !0
                    ], ["modifyQualityLevelStreamingValue", o], ["curStreamingQualityLevel", t], ["streamLevel",
                        e
                    ])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "UpdateStreamingQualityLevel", [
                    "bEnableWorldPartition", !1
                ], ["streamLevel", GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .GetCurrentDeviceRenderFeature()
                    ?.StreamLevel
                ])
        }
        static xpr(t, e, r) {
            t?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Object, (e, o) => {
                e?.IsValid() ? (this.Mfe.AddCommonAsset(e), r?.(!0, t, e)) : (Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Preload", 4, "[IosAudit][预加载] 预加载资源失败", ["Path", o]), r?.(!1, t,
                        void 0), Info_1.Info.IsBuildShipping || ((e = new ConfirmBoxDefine_1
                            .ConfirmBoxDataNew(386))
                        .SetTitle("[IosAudit][预加载] 预加载资源失败"), e.TextArgs = ["" + o], ControllerHolder_1
                        .ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e)))
            }, e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] path路径为空"), r?.(!1, t,
                void 0))
        }
    }(exports.IosAuditController = IosAuditController)
    .xXC = [], IosAuditController.IsWorldDoneBlockersExecuted = !1, IosAuditController.Mfe = void 0, IosAuditController
    .$vn = void 0, IosAuditController._Hm = !1, IosAuditController.uHm = -1, IosAuditController.eEf = new Queue_1.Queue,
    IosAuditController.iEf = new Set, IosAuditController.jRc = Vector_1.Vector.Create(), IosAuditController.tJd = (e,
    o) => {
        !o || void 0 === e || !e.op_Equality(WorldDefine_1.SpecificVolumeDatalayer1) && !e.op_Equality(WorldDefine_1
            .SpecificVolumeDatalayer2) || ModelManager_1.ModelManager.GameModeModel.HasDataLayer(e.toString()) || (
            Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 70, "DataLayer在业务端未激活", ["Datalayer", e]),
            RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e.toString(), !1))
    }, IosAuditController.PreventEntityFalling = () => {
        ModelManager_1.ModelManager.DeadReviveModel.SkipFallInjure = !0;
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && (e = e.Entity.GetComponent(3))
            ?.Valid && e.Actor?.IsValid() && e.Actor.CharacterMovement?.IsValid() && e.Actor.KuroSetMovementMode({
                Mode: 0,
                Context: "[IosAuditController.PreventEntityFalling]"
            })
    }, IosAuditController.EnableEntityFalling = () => {
        ModelManager_1.ModelManager.DeadReviveModel.SkipFallInjure = !1;
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && (e = e.Entity.GetComponent(3))
            ?.Valid && e.Actor?.IsValid() && e.Actor.CharacterMovement?.IsValid() && e.Actor.KuroSetMovementMode({
                Mode: e.Actor.CharacterMovement.DefaultLandMovementMode,
                Context: "[IosAuditController.EnableEntityFalling]"
            })
    }, IosAuditController.ZMf = e => {
        IosAuditController.iEf.delete(e), IosAuditController.Fgg()
    };
//# sourceMappingURL=IosAuditController.js.map
