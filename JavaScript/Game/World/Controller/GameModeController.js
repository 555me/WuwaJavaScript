"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameModeController = exports.LOG_STREAMING_STUCK_INTERVAL = exports.TOP_CONSUMING_COUNT = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Application_1 = require("../../../Core/Application/Application"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    LogProfiler_1 = require("../../../Core/Common/LogProfiler"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Time_1 = require("../../../Core/Common/Time"),
    Queue_1 = require("../../../Core/Container/Queue"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    AreaMpcById_1 = require("../../../Core/Define/ConfigQuery/AreaMpcById"),
    DataLayerConfigById_1 = require("../../../Core/Define/ConfigQuery/DataLayerConfigById"),
    InstanceDungeonById_1 = require("../../../Core/Define/ConfigQuery/InstanceDungeonById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EffectEnvironment_1 = require("../../../Core/Effect/EffectEnvironment"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    BaseConfigModel_1 = require("../../../Launcher/BaseConfig/BaseConfigModel"),
    VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    CloudGameManagerLauncher_1 = require("../../../Launcher/Platform/CloudGameManagerLauncher"),
    ThinkDataLaunchReporter_1 = require("../../../Launcher/ThinkDataReport/ThinkDataLaunchReporter"),
    HotFixManager_1 = require("../../../Launcher/Ui/HotFix/HotFixManager"),
    ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelEventLockInputState_1 = require("../../LevelGamePlay/LevelEventLockInputState"),
    SimpleLevelSequenceActor_1 = require("../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    BattleUiControl_1 = require("../../Module/BattleUi/BattleUiControl"),
    BlackScreenController_1 = require("../../Module/BlackScreen/BlackScreenController"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    LevelLoadingController_1 = require("../../Module/LevelLoading/LevelLoadingController"),
    LoadingController_1 = require("../../Module/Loading/LoadingController"),
    Heartbeat_1 = require("../../Module/Login/Heartbeat"),
    LogReportController_1 = require("../../Module/LogReport/LogReportController"),
    LogReportDefine_1 = require("../../Module/LogReport/LogReportDefine"),
    MovementLockController_1 = require("../../Module/MovementLock/MovementLockController"),
    SeamlessTravelController_1 = require("../../Module/SeamlessTravel/SeamlessTravelController"),
    TeleportMisc_1 = require("../../Module/Teleport/TeleportMisc"),
    TeleportTransitionHelper_1 = require("../../Module/Teleport/TeleportTransitionHelper"),
    RoleAudioController_1 = require("../../NewWorld/Character/Role/RoleAudioController"),
    RefCompDefine_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompDefine"),
    DataLayerTransitionTask_1 = require("../../NewWorld/TriggerItems/DataLayerTransitionTask"),
    PerfSightController_1 = require("../../PerfSight/PerfSightController"),
    PreloadDefine_1 = require("../../Preload/PreloadDefine"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    LguiEventSystemManager_1 = require("../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ELoadingPhase_1 = require("../Define/ELoadingPhase"),
    GameModePromise_1 = require("../Define/GameModePromise"),
    WorldDefine_1 = require("../Define/WorldDefine"),
    GameModeModel_1 = require("../Model/GameModeModel"),
    AsyncTask_1 = require("../Task/AsyncTask"),
    LoadGroup_1 = require("../Task/LoadGroup"),
    TaskSystem_1 = require("../Task/TaskSystem"),
    WorldGlobal_1 = require("../WorldGlobal"),
    PreloadController_1 = require("./PreloadController"),
    PreloadControllerNew_1 = require("./PreloadControllerNew"),
    WorldController_1 = require("./WorldController"),
    ONE_SECOND = (exports.TOP_CONSUMING_COUNT = 20, 1e3),
    GAME_MODE_CTRL_THINKING_INDEX = 21,
    SANWANGFENG_INSTANCEID = 1550,
    RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE = 1e4,
    cellProgress = (exports.LOG_STREAMING_STUCK_INTERVAL = 6e4, (0, puerts_1.$ref)(0)),
    DEFAULT_BLOCKER_TIMEOUT = 6e4;
class GameModeController extends ControllerBase_1.ControllerBase {
        static AddWorldDoneBlocker(e, o = DEFAULT_BLOCKER_TIMEOUT) {
            this.DXC ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 31,
                "WorldDoneBlockers 已经执行完毕，新注册的 Blocker 将不会被执行！请检查调用时机。") : this.xXC.push({
                Blocker: e,
                Timeout: o
            })
        }
        static async BXC() {
            var e;
            this.DXC = !0, 0 !== this.xXC.length && (e = [...this.xXC], this.xXC.length = 0, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("GameMode", 31, `开始执行 WorldDone 阻塞器，共 ${e.length} 个`), e = e.map(
                    async (e, o) => {
                        const {
                            Blocker: a,
                            Timeout: r
                        } = e;
                        var e = void 0,
                            t = a()
                            .catch(e => {
                                Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 31,
                                    `WorldDone 阻塞器 [${o}] 执行失败`, e)
                            });
                        let n = void 0;
                        var l = new Promise(e => {
                                n = e
                            }),
                            e = TimerSystem_1.TimerSystem.Delay(() => {
                                Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 31,
                                    `WorldDone 阻塞器 [${o}] 执行超时 (${r}ms)，强制继续`), n && n()
                            }, r);
                        await Promise.race([t, l]), e && TimerSystem_1.TimerSystem.Remove(e)
                    }), await Promise.all(e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("GameMode", 31,
                "所有 WorldDone 阻塞器执行完毕")
        }
        static OnInit() {
            return (Info_1.Info.IsMobilePlatform() || Info_1.Info.IsGamepadPlatform()) && (Application_1.Application
                    .AddApplicationHandler(0, GameModeController.hra), Application_1.Application
                    .AddApplicationHandler(1, GameModeController.Oje)), Info_1.Info.IsPlayInEditor && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("World", 36, "Disable UseSeparatedBody In Editor"), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "Kuro.Collision.UseSeparatedBody 0"), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 36,
                        "Disable FastGeo In Editor"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                        .GlobalData.World, "Wp.Runtime.UseNoTransformerPackages 1")), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.ClearWorld, this.uMe), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.SlowStreamingBySoar, this.qJl), UE.KuroStaticLibrary.IsWithEditor() && this._gr(), !
                0
        }
        static OnLeaveLevel() {
            return this.$vn?.Clear(), !(this.$vn = void 0)
        }
        static OnClear() {
            return (Info_1.Info.IsMobilePlatform() || Info_1.Info.IsGamepadPlatform()) && (Application_1.Application
                .RemoveApplicationHandler(0, GameModeController.hra), Application_1.Application
                .RemoveApplicationHandler(1, GameModeController.Oje)), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.ClearWorld, this.uMe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.SlowStreamingBySoar, this.qJl), this.Kta(), !0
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
        static SetGameModeData(e, o) {
            var a, r = ModelManager_1.ModelManager.GameModeModel,
                t = InstanceDungeonById_1.configInstanceDungeonById.GetConfig(e);
            return t ? (a = ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapSourceConfig(t.MapConfigId)) ? (r
                .HasGameModeData = !0, r.MapPath = a.MapPath.toString(), r.IsMulti = o === Protocol_1.Aki
                .Protocol.e4s.Proto_Multi, r.Mode = o, r.InstanceType = t.InstType, r.MapConfig = a, r.MapId = t
                .MapConfigId ?? 0, r.LoadMapMode = a.LoadMapMode, r.SetInstanceDungeon(e), Info_1.Info
                .IsBuildDevelopmentOrDebug || (ModelManager_1.ModelManager.CreatureModel.EnableEntityLog = r
                    .InstanceType !== Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnSetGameModeDataDone), !0) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("World", 3, "[WorldGlobal.LoadMapFromInstanceDungeon] 不存在Id", [
                    "MapConfigId", t.MapConfigId
                ]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 3,
                "[GameModeController.InitGameModeData] 不存在副本表id:", ["id", e]), !1)
        }
        static CheckIsSameMapTravel(e) {
            var o, a = InstanceDungeonById_1.configInstanceDungeonById.GetConfig(e);
            return a ? (o = ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapSourceConfig(a.MapConfigId)) ?
                ModelManager_1.ModelManager.GameModeModel.MapPath === o.MapPath.toString() : (Log_1.Log
                .CheckError() && Log_1.Log.Error("World", 3, "[GameModeController.CheckIsSameMapTravel] 不存在Id", [
                        "MapConfigId", a.MapConfigId
                    ]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 18,
                    "[GameModeController.CheckIsSameMapTravel] 不存在副本表id:", ["id", e]), !1)
        }
        static async Load(n) {
            this.DXC = !1;
            const l = ModelManager_1.ModelManager.GameModeModel;
            var e = l.Mode;
            const i = l.InstanceDungeon,
                _ = l.MapConfig;
            if (l.RenderAssetDone = !1, l.EndDataLayerChange(), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode",
                    3, "加载场景:开始", ["SceneMode", e], ["副本Id", i.Id], ["地图", _.MapId], ["MapPath", _.MapPath], [
                        "出生点位置", l.BornLocation
                    ], ["出生点旋转", l.BornRotator], ["LoadingPhase", l.LoadingPhase]), l.BornLocation)
                if (l.BornRotator) {
                    this.lHm(i.Id === SANWANGFENG_INSTANCEID), this.m6("GameModeController.Load: Start"), l
                        .LoadWorldProfiler.Restart(), l.CreatePromise(), l.SkipChangeSceneModeWait();
                    const d = ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel;
                    e = new AsyncTask_1.AsyncTask("GameModeController.Load", async () => {
                        if (ModelManager_1.ModelManager.GameModeModel.OpenLoadingProfiler.Restart(), l
                            .LoadingPhase = 3, PerfSightController_1.PerfSightController
                            .StartPersistentOrDungeon(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load"),
                            cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.OpenLoading"),
                            LoadingController_1.LoadingController.SetProgress(0, void 0, 1, !0),
                            WorldController_1.WorldController.StartWorldOriginInLoadingMode(
                            "JoinScene"), this.m6("GameModeController.Load:OpenLoading Start"),
                            await GameModeController.OpenLoading(), ControllerHolder_1.ControllerHolder
                            .BlackScreenController.RemoveBlackScreen("None", "LoginFinish"), this.m6(
                                "GameModeController.Load:OpenLoading End"), l.LoadingPhase = 4, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.OpenLoading"), ModelManager_1
                            .ModelManager.GameModeModel.OpenLoadingProfiler.Stop(), MathUtils_1
                            .MathUtils.CommonTempVector.DeepCopy(l.BornLocation), TeleportMisc_1
                            .TeleportMisc.BackToGameIfTargetPositionInvalid(MathUtils_1.MathUtils
                                .CommonTempVector, "GameModeController.Load")) return !1;
                        BaseConfigController_1.BaseConfigController
                        .GetIosAuditFirstDownloadTipWithSkip() || (ResourceUpdateManager_1
                            .ResourceDiffUpdaterManager.IsGrayBoxHit() && (HotFixManager_1
                                .HotFixManager.LaunchSubPackageHttpData || (await ControllerHolder_1
                                    .ControllerHolder.LoginController.GetSubPackageHttp(),
                                    HotFixManager_1.HotFixManager.LaunchSubPackageHttpData =
                                    ControllerHolder_1.ControllerHolder.LoginController
                                    .GameSubPackageHttpData, ResourceUpdateManager_1
                                    .ResourceDiffUpdaterManager.UpdatePlayerInfoFromHttpData(
                                        ControllerHolder_1.ControllerHolder.LoginController
                                        .GameSubPackageHttpData, ControllerHolder_1.ControllerHolder
                                        .LoginController.GameSubPackageHttpData?.UserId.toString())
                                    ), await ControllerHolder_1.ControllerHolder
                                .ResourceManagerController.InitSubPackageDownloader(), l
                                .IsSameMapTraveling || ModelManager_1.ModelManager
                                .ResourceManagerModel.BlockNeedReOpenMap.clear()), VideoResUpdate_1
                            .VideoResUpdate.GetIsSeparateVideo() && (Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("QuestResource", 70, "加载场景:开始检查视频资源"),
                                await ModelManager_1.ModelManager.QuestResourceModel
                                .CheckQuestData(), ModelManager_1.ModelManager.QuestResourceModel
                                .NeedCheckQuestResource() && await ModelManager_1.ModelManager
                                .QuestResourceModel.CheckQuestResource(), Log_1.Log.CheckInfo()) &&
                            Log_1.Log.Info("QuestResource", 70, "加载场景:完成检查视频资源"));
                        {
                            l.OpenLevelProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                    "Load.OpenLevel"), l.LoadingPhase = 5, EventSystem_1.EventSystem
                                .Emit(EventDefine_1.EEventName.BeforeLoadMap), this.m6(
                                    "GameModeController.Load:SetLoadModeInLoading Start"),
                                LoadModeManager_1.LoadModeManager.SetLoadModeByReason("Loading",
                                    "GameModeControllerLoad"), this.m6(
                                    "GameModeController.Load:SetLoadModeInLoading End"), UE.Actor
                                .SetKuroNetMode(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode",
                                    10, "加载场景:暂停网络消息处理并缓存"), Net_1.Net.PauseAllNotifyCallback(),
                                UiManager_1.UiManager.LockOpen(), UE.LGUIManagerActor
                                .ForceClearBatchDestroyUIBaseActors(), Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("GameMode", 3, "加载场景:加载地图(开始)"), ModelManager_1.ModelManager
                                .GameModeModel.AddLoadMapHandle("GameModeController.Load"), this.m6(
                                    "GameModeController.Load:OpenLevel Start");
                            let e = !0;
                            ModelManager_1.ModelManager.GameModeModel.IsSilentLogin && (GlobalData_1
                                    .GlobalData.IsRunWithEditorStartConfig() ? (WorldGlobal_1
                                        .WorldGlobal.OpenLevel(_.MapPath), e = !1) : (l
                                        .IsSilentLogin = !1, o = (UE.EditorLevelLibrary
                                        .GetEditorWorld() ?? UE.EditorLevelLibrary.GetGameWorld())
                                        ?.GetName(), !ModelManager_1.ModelManager.LoginModel
                                        .IsNewAccount && o !== _.MapPath.split("/")
                                        .at(-1) || (e = !1, GameModeController.InitAllPlayerStarts(), l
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
                                    "GameMode", 3, "加载场景:加载地图，BeginLoadMap完成"), await l.OpenLevelPromise
                                .Promise, d && SeamlessTravelController_1.SeamlessTravelController
                                .PostLoadedLevel(), this.m6("GameModeController.Load:OpenLevel End"),
                                UiManager_1.UiManager.UnLockOpen(), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("GameMode", 10, "加载场景:恢复网络消息处理"), Net_1.Net
                                .ResumeAllNotifyCallback(), LevelSequencePlayer_1.LevelSequencePlayer
                                .SetBanned(!1), LguiEventSystemManager_1.LguiEventSystemManager
                                .RefreshCurrentInputModule(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                    "GameMode", 3, "加载场景:加载地图(完成)"), LoadingController_1
                                .LoadingController.SetProgress(ELoadingPhase_1.OPENLEVEL_END_PROGRESS),
                                l.LoadingPhase = 6, Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode",
                                    3, "加载场景:等待AfterJoinSceneNotify(开始)"), await l
                                .AfterJoinSceneNotifyPromise.Promise, Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("GameMode", 3, "加载场景:等待AfterJoinSceneNotify(完成)"), cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load.OpenLevel"), l.OpenLevelProfiler
                                .Stop()
                        } {
                            l.PreloadProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag(
                                    "Load.Preload"), l.LoadingPhase = 7, Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("GameMode", 3, "加载场景:预加载(开始)"), this.m6(
                                    "GameModeController.Load:Preload Start");
                            var o = new LoadGroup_1.LoadGroup("Preload阶段");
                            const t = ELoadingPhase_1.PRELOAD_END_PROGRESS - ELoadingPhase_1
                                .OPENLEVEL_END_PROGRESS;
                            o.Add("应用MPC", () => (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                                            "加载场景:应用MPC(开始)"), this.m6(
                                            "GameModeController.Load:ApplyMaterialParameterCollection Start"
                                            ), l.PreloadApplyMaterialParameterCollectionProfiler
                                        .Restart(), this.ApplyMaterialParameterCollection(n.BRs), !0),
                                    async () => l.ApplyMaterialParameterCollectionPromise.Promise, e =>
                                        (e && LoadingController_1.LoadingController.AddProgress(.2 * t,
                                                ELoadingPhase_1.PRELOAD_END_PROGRESS), l
                                            .PreloadApplyMaterialParameterCollectionProfiler.Stop(),
                                            this.m6(
                                                "GameModeController.Load:ApplyMaterialParameterCollection End"
                                                ), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode",
                                                3, "加载场景:应用MPC(完成)"), !0)), o.Add("预加载Common、Entity资源",
                                    () => (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                                            "加载场景:预加载公共资源、实体资源(开始)"), this.m6(
                                            "GameModeController.Load:CommonAndEntityAsset Start"), l
                                        .PreloadCommonAndEntityProfiler.Restart(), this.CheckPreload(
                                        () => {
                                                ModelManager_1.ModelManager.WorldModel.SetMapDone(!0),
                                                    ModelManager_1.ModelManager.GameModeModel
                                                    .RemoveLoadMapHandle("GameModeController.Load"),
                                                    EventSystem_1.EventSystem.Emit(EventDefine_1
                                                        .EEventName.AfterLoadMap), EventCSharpBridge_1
                                                    .EventCSharpBridge.Emit(EventDefine_1.EEventName
                                                        .TsAfterLoadMap)
                                            }), !0), async () => l.PreloadPromise.Promise, e => (e &&
                                        LoadingController_1.LoadingController.AddProgress(.6 * t,
                                            ELoadingPhase_1.PRELOAD_END_PROGRESS), l
                                        .PreloadCommonAndEntityProfiler.Stop(), this.m6(
                                            "GameModeController.Load:CommonAndEntityAsset End"),
                                        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                                            "加载场景:预加载公共资源、实体资源(完成)", ["结果", e]), !0)), o.Add(
                                    "LoadBattleView", () => (this.m6(
                                        "GameModeController.Load:PreloadBattleViewFromLoading Start"
                                        ), !0), async () => {
                                        var e = ModelManager_1.ModelManager.SeamlessTravelModel
                                            ?.IsSeamlessTravel ?? !1;
                                        return BattleUiControl_1.BattleUiControl
                                            .PreloadBattleViewFromLoading(e)
                                    }, e => (e && LoadingController_1.LoadingController.AddProgress(
                                        .1 * t, ELoadingPhase_1.PRELOAD_END_PROGRESS), this.m6(
                                        "GameModeController.Load:PreloadBattleViewFromLoading End"
                                        ), !0)), o.Add("Controller Preload", () => (this.m6(
                                        "GameModeController.Load:Controller Preload Start"), l
                                    .PreloadControllerProfiler.Restart(), !0), async () => {
                                    var e = this.Manager.Preload();
                                    if (e.length) {
                                        var o = new Array;
                                        for (const r of e) {
                                            const t = r[0];
                                            var a = r[1];
                                            a.Promise.then(e => {
                                                e || Log_1.Log.CheckError() && Log_1.Log
                                                    .Error("GameMode", 3,
                                                        "加载场景:执行Controller预加载失败", [
                                                            "Name", t
                                                        ])
                                            }), o.push(a.Promise)
                                        }
                                        await Promise.all(o)
                                    }
                                    return !0
                                }, e => (e && LoadingController_1.LoadingController.AddProgress(
                                        .1 * t, ELoadingPhase_1.PRELOAD_END_PROGRESS), l
                                    .PreloadControllerProfiler.Stop(), this.m6(
                                        "GameModeController.Load:Controller Preload End"), !0)), await o
                                .Run(), this.m6("GameModeController.Load:Preload End"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:预加载(完成)"),
                                LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1
                                    .PRELOAD_END_PROGRESS), l.LoadingPhase = 8, cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load.Preload"), l.PreloadProfiler
                                .Stop()
                        }
                        l.LoadDataLayerAndSubLevelProfiler.Restart(), cpp_1.FKuroPerfSightHelper
                            .BeginExtTag("Load.SetDataLayerAndLoadSubLevel"), l.LoadingPhase = 9, Log_1
                            .Log.CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:检测加载DataLayer(开始)"),
                            this.m6("GameModeController.Load:LoadDataLayer Start"), l
                            .LoadDataLayerProfiler.Restart(), this.LoadDataLayers(n), l
                            .LoadDataLayerProfiler.Stop(), this.m6(
                                "GameModeController.Load:LoadDataLayer End"), Log_1.Log.CheckInfo() &&
                            Log_1.Log.Info("GameMode", 3, "加载场景:检测加载DataLayer(结束)"), this
                            .UpdateStreamingQualityLevel(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "GameMode", 3, "加载场景:检测加载子关卡(开始)"), this.m6(
                                "GameModeController.Load:LoadSubLevel Start"), l.LoadSubLevelProfiler
                            .Start(), await ControllerHolder_1.ControllerHolder.SubLevelController
                            .CheckLoadSubLevels(n), l.LoadSubLevelProfiler.Stop(), this.m6(
                                "GameModeController.Load:LoadSubLevel End"), Log_1.Log.CheckInfo() &&
                            Log_1.Log.Info("GameMode", 3, "加载场景:检测加载子关卡(结束)"), LoadingController_1
                            .LoadingController.SetProgress(ELoadingPhase_1
                                .SETDATALAYER_AND_LOADSUBLEVEL_END_PROGRESS), l.LoadingPhase = 10, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.SetDataLayerAndLoadSubLevel"), l
                            .LoadDataLayerAndSubLevelProfiler.Stop(), l
                            .CheckVoxelStreamingSourceProfiler.Restart(), this.InitStreamingSources(),
                            ControllerHolder_1.ControllerHolder.ResourceManagerController
                            .InitBlockDownloadState(), l.StartIndependentStreaming(), cpp_1
                            .FKuroPerfSightHelper.BeginExtTag("Load.CheckVoxelStreaming"), l
                            .LoadingPhase = 11, Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                                "加载场景:检测体素流送(开始)"), ControllerHolder_1.ControllerHolder.WorldController
                            .ManuallyClearStreamingPool(), this.AddOrRemoveRenderAssetsQueryViewInfo(l
                                .BornLocation, ResourceSystem_1.WAIT_RENDER_ASSET_DURATION), this.m6(
                                "GameModeController.Load:CheckVoxelStreamingCompleted Start"),
                            await this.CheckVoxelStreamingCompleted(ELoadingPhase_1
                                .CHECK_VOXEL_STREAMING_END_PROGRESS - ELoadingPhase_1
                                .SETDATALAYER_AND_LOADSUBLEVEL_END_PROGRESS, ELoadingPhase_1
                                .CHECK_VOXEL_STREAMING_END_PROGRESS), this.m6(
                                "GameModeController.Load:CheckVoxelStreamingCompleted End"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:检测体素流送(完成)"),
                            ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!
                                1), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1
                                .CHECK_VOXEL_STREAMING_END_PROGRESS), l.LoadingPhase = 12, cpp_1
                            .FKuroPerfSightHelper.EndExtTag("Load.CheckVoxelStreaming"), l
                            .CheckVoxelStreamingSourceProfiler.Stop(), l.PreAwakeEntityDuringLoad && (
                                this.m6("GameModeController.Load:CreatePreAwakeEntity Start"),
                                await ControllerHolder_1.ControllerHolder.CreatureController
                                .PreAwakeEntitiesFromPending(Protocol_1.Aki.Protocol.Nks
                                    .Proto_SceneInit)), GameModeController.RegisterDataLayerChange(), l
                            .CheckStreamingSourceProfiler.Restart(), cpp_1.FKuroPerfSightHelper
                            .BeginExtTag("Load.CheckStreaming"), l.LoadingPhase = 13, Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("GameMode", 7, "加载场景:检测场景流送(开始)"), this.m6(
                                "GameModeController.Load:CheckStreamingCompleted Start"), await this
                            .CheckStreamingCompleted(ELoadingPhase_1.CHECK_STREAMING_END_PROGRESS -
                                ELoadingPhase_1.CHECK_VOXEL_STREAMING_END_PROGRESS, ELoadingPhase_1
                                .CHECK_STREAMING_END_PROGRESS), this.m6(
                                "GameModeController.Load:CheckStreamingCompleted End"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("GameMode", 7, "加载场景:检测场景流送(完成)"),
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
                                    "GameModeController.Load:CreateEntities Start"), ControllerHolder_1
                                .ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1
                                    .Aki.Protocol.Nks.Proto_SceneInit), d && ModelManager_1.ModelManager
                                .SeamlessTravelModel?.UseTreadmill && (Log_1.Log.CheckInfo() && Log_1
                                    .Log.Info("SeamlessTravel", 50, "[无缝加载]等待地板消失(开始)"),
                                    await ModelManager_1.ModelManager.SeamlessTravelModel
                                    .TransitionFloorUnloadedPromise.Promise, Log_1.Log.CheckInfo()) &&
                                Log_1.Log.Info("SeamlessTravel", 50, "[无缝加载]等待地板消失(完成)"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:加载编队(开始)"), this.m6(
                                    "GameModeController.Load:LoadFormation Start"), await ModelManager_1
                                .ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, this.m6(
                                    "GameModeController.Load:LoadFormation End"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:加载编队(完成)"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("GameMode", 17, "加载场景:等待场景战斗实体加载(开始)"),
                                await ModelManager_1.ModelManager.BulletModel.WaitSceneBulletOwnerInit()
                                ?.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 17,
                                    "加载场景:等待场景战斗实体加载(完成)"), l.CreateEntitiesProfiler.Stop(), this.m6(
                                    "GameModeController.Load:CreateEntities End"), LoadingController_1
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
                                .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:修正主控玩家地面位置(开始)"),
                                d ? (SeamlessTravelController_1.SeamlessTravelController
                                    .SetCurrentEntityAction(i), ModelManager_1.ModelManager
                                    .SeamlessTravelModel?.UseKeepKite && ModelManager_1.ModelManager
                                    .SeamlessTravelModel.SeamlessTravelKeepKite?.IsActive &&
                                    ModelManager_1.ModelManager.SeamlessTravelModel
                                    .SeamlessTravelKeepKite?.UpdateKeepKite()) : this.FixBornLocation(),
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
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
                            .Log.CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:派发WorldDone事件通知"),
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldDone),
                            EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                                .TsWorldDone), await this.BXC(), RoleAudioController_1
                            .RoleAudioController.SetUpdateAudioDynamicTrace(!0), l.PlayTravelMp4 || (
                                this.m6("GameModeController.Load:OpenBattleViewFromLoading Start"), l
                                .OpenBattleViewProfiler.Restart(), ModelManager_1.ModelManager
                                .SeamlessTravelModel?.IsSeamlessTravel || await BattleUiControl_1
                                .BattleUiControl.OpenBattleViewFromLoading(), l.OpenBattleViewProfiler
                                .Stop(), this.m6(
                                    "GameModeController.Load:OpenBattleViewFromLoading End")), d || (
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
                                .UseAsBlackScreen ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode",
                                        45, "加载场景:关闭纯黑幕界面(开始)"), await LoadingController_1
                                    .LoadingController.GameModeCloseLoading(),
                                    await LevelLoadingController_1.LevelLoadingController
                                    .WaitCloseLoading(7, "Loading"), ModelManager_1.ModelManager
                                    .GameModeModel.UseAsBlackScreen = !1, ModelManager_1.ModelManager
                                    .GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType
                                    .Black, ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1),
                                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 45,
                                        "加载场景:关闭纯黑幕界面(完成)")) : ModelManager_1.ModelManager.GameModeModel
                                .PlayTravelMp4 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                                        "加载场景:等待CG结束(开始)"), await ModelManager_1.ModelManager
                                    .GameModeModel.VideoStartPromise.Promise, this.m6(
                                        "GameModeController.Load:OpenBattleViewFromLoading Start"), l
                                    .CloseLoadingPhaseOpenBattleViewProfiler.Restart(), ModelManager_1
                                    .ModelManager.SeamlessTravelModel?.IsSeamlessTravel ||
                                    await BattleUiControl_1.BattleUiControl.OpenBattleViewFromLoading(),
                                    l.CloseLoadingPhaseOpenBattleViewProfiler.Stop(), this.m6(
                                        "GameModeController.Load:OpenBattleViewFromLoading End"), this
                                    .m6("GameModeController.Load:CloseLoading Start"),
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    this.m6("GameModeController.Load:CloseLoading End"),
                                    GameModeController.SetTravelMp4(!1, void 0), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:等待CG结束(完成)")) :
                                ModelManager_1.ModelManager.GameModeModel.UseShowCenterText ? (Log_1.Log
                                    .CheckInfo() && Log_1.Log.Info("GameMode", 45, "加载场景:关闭黑幕白字界面(开始)"),
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    await LevelLoadingController_1.LevelLoadingController
                                    .WaitCloseLoading(7), ModelManager_1.ModelManager.GameModeModel
                                    .ShowCenterTextFlow = void 0, ModelManager_1.ModelManager
                                    .GameModeModel.UseShowCenterText = !1, ModelManager_1.ModelManager
                                    .LoadingModel.SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("GameMode", 45, "加载场景:关闭黑幕白字界面(完成)")) : ModelManager_1
                                .ModelManager.GameModeModel.PlayFlowPb ? (Log_1.Log.CheckInfo() && Log_1
                                    .Log.Info("GameMode", 74, "加载场景:关闭剧情过渡界面(开始)"), await ModelManager_1
                                    .ModelManager.GameModeModel.PlayFlowEndPromise.Promise,
                                    await TeleportTransitionHelper_1.TeleportTransitionHelper
                                    .WaitPlayFlowFadeOut(ModelManager_1.ModelManager.GameModeModel
                                        .PlayFlowPb), await LoadingController_1.LoadingController
                                    .GameModeCloseLoading(), ModelManager_1.ModelManager.GameModeModel
                                    .PlayFlowPb = void 0, ModelManager_1.ModelManager.LoadingModel
                                    .SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                        "GameMode", 74, "加载场景:关闭剧情过渡界面(完成)")) : ModelManager_1
                                .ModelManager.GameModeModel.SpecialTransitionPb ? (o =
                                    ControllerHolder_1.ControllerHolder.SpecialTransitionController
                                    .IsTeleportPbLoadingMode(ModelManager_1.ModelManager.GameModeModel
                                        .SpecialTransitionPb), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                        "GameMode", 87, "加载场景:关闭特殊过渡界面(开始)", ["isLoadingMode", o]), o &&
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    await ControllerHolder_1.ControllerHolder
                                    .SpecialTransitionController.CloseSpecialTransitionLoading(),
                                    ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1),
                                    ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb =
                                    void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 87,
                                        "加载场景:关闭特殊过渡界面(完成)")) : (Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("GameMode", 3, "加载场景:关闭Loading界面(开始)"), this.m6(
                                        "GameModeController.Load:CloseLoading Start"),
                                    await LoadingController_1.LoadingController.GameModeCloseLoading(),
                                    this.m6("GameModeController.Load:CloseLoading End"), Log_1.Log
                                    .CheckInfo() && Log_1.Log.Info("GameMode", 3,
                                        "加载场景:关闭Loading界面(完成)")), l.LoadingPhase = 20, Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:通知服务端加载完成（开始）"),
                                this.m6("GameModeController.Load:SceneLoadingFinishRequest Start"),
                                await ControllerHolder_1.ControllerHolder.CreatureController
                                .SceneLoadingFinishRequest(n.BKn), this.m6(
                                    "GameModeController.Load:SceneLoadingFinishRequest End"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:通知服务端加载完成（完成）");
                            var o = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon
                                .MapConfigId,
                                a = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id,
                                r = Vector_1.Vector.Create(l.BornLocation);
                            ControllerHolder_1.ControllerHolder.UnopenedAreaController
                                .OnCheckUnopenedArea(r, o, a) || (Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("GameMode", 3, "加载场景:检测到处于未开放区域，请求传送"), r = Protocol_1.Aki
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
                                    "GameModeController.Load: End"), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("GameMode", 3, "加载场景:加载完成");
                            let e = "Unknown";
                            o = ModelManager_1.ModelManager.KuroSdkModel.GetBasicInfo(), a = (o && (e =
                                    o.ModelName), CloudGameManagerLauncher_1
                                .CloudGameManagerLauncher.IsPreLaunch && (Log_1.Log.CheckInfo() &&
                                    Log_1.Log.Info("GameMode", 16, "CloudGame 进入游戏"), UE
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
                            LogReportController_1.LogReportController.LogReport(a), cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load.CloseLoading"), cpp_1
                                .FKuroPerfSightHelper.EndExtTag("Load")
                        }
                        return !(ModelManager_1.ModelManager.GameModeModel.ForceClientTravel = !1)
                    });
                    TaskSystem_1.TaskSystem.AddTask(e), await TaskSystem_1.TaskSystem.Run()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3, "加载场景:出生点旋转无效");
            else Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3, "加载场景:出生点坐标无效")
        }
        static m6(e) {
            var o = Stats_1.Stat.CreateNoFlameGraph(e);
            o.Start(), o.Stop(), Info_1.Info.IsPlayInEditor && (o = UE.KuroStaticLibrary.GetPlatformTimeInSeconds(),
                Log_1.Log.CheckInfo()) && Log_1.Log.Info("GameMode", 109, "[LoadPhase] " + e, ["time", o])
        }
        static async Change(e) {
            var o = e.E7n;
            const r = ModelManager_1.ModelManager.GameModeModel;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3, "改变场景模式:开始", ["SceneMode", o], ["副本Id", r
                    .InstanceDungeon.Id
                ], ["地图", r.MapConfig.MapId], ["MapPath", r.MapConfig.MapPath]), r.ChangeModeState = !0, r.IsMulti =
                o === Protocol_1.Aki.Protocol.e4s.Proto_Multi, ModelManager_1.ModelManager.CreatureModel.SetSceneId(
                    e.BKn), this.ChangeGameMode(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .ChangeMode), r.CreateChangeModePromise();
            o = new AsyncTask_1.AsyncTask("GameModeController.Change", async () => {
                var e = new LogProfiler_1.LogProfiler("改变场景模式"),
                    o = e.CreateChild("打开Loading界面"),
                    a = e.CreateChild("关闭Loading界面"),
                    o = (e.Start(), LoadingController_1.LoadingController.SetProgress(0, void 0, 1, !0),
                        this.PreventEntityFalling(), EventSystem_1.EventSystem.Add(EventDefine_1
                            .EEventName.OnUpdateSceneTeam, this.PreventEntityFalling), Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("GameMode", 3, "改变场景模式:打开Loading界面(开始)"), o
                        .Restart(), await LoadingController_1.LoadingController.GameModeOpenLoading(), o
                        .Stop(), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                            "改变场景模式:打开Loading界面(完成)"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "GameMode", 3, "改变场景模式:打开ChangeSceneModeEndNotify协议(开始)"), await r
                        .ChangeSceneModeEndNotifyPromise.Promise, Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("GameMode", 3, "改变场景模式:打开ChangeSceneModeEndNotify协议(完成)"), Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("GameMode", 3,
                            "改变场景模式:请求服务器SceneModeChangeFinishRequest(开始)"), Protocol_1.Aki.Protocol.yfs
                        .create()),
                    o = await Net_1.Net.CallAsync(29581, o);
                return o && o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1
                        .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 23536), !1) :
                    (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                            "改变场景模式:请求服务器SceneModeChangeFinishRequest(完成)"), ModelManager_1.ModelManager
                        .SceneTeamModel.LoadTeamPromise && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "GameMode", 70, "改变场景模式:等待加载编队(开始)"), await Promise.race([ModelManager_1
                            .ModelManager.SceneTeamModel.LoadTeamPromise.Promise, r
                            .ChangeSceneModePromise.Promise
                        ]), Log_1.Log.CheckInfo()) && Log_1.Log.Info("GameMode", 70,
                            "改变场景模式:等待加载编队(完成)"), r.UseWorldPartition && r.StreamingSource?.IsValid() &&
                        (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 70, "改变场景模式:检测场景流送(开始)", [
                                "流送源Pos", r.StreamingSource?.D_K2_GetActorLocation()
                            ]), this.m6("GameModeController.Change:CheckStreaming Start"), await this
                            .Pfr(r.ChangeSceneModeVoxelPromise, r.ChangeSceneModeStreamingPromise), this
                            .m6("GameModeController.Change:CheckStreaming End"), Log_1.Log.CheckInfo()
                            ) && Log_1.Log.Info("GameMode", 70, "改变场景模式:检测场景流送(完成)"), EventSystem_1
                        .EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this
                            .PreventEntityFalling), this.EnableEntityFalling(), Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("GameMode", 3, "改变场景模式:关闭Loading界面(开始)"), a.Start(),
                        await LoadingController_1.LoadingController.GameModeCloseLoading(), a.Stop(),
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                        "改变场景模式:关闭Loading界面(完成)"), r.ResetChangeModePromise(), r.ChangeModeState = !1, e
                        .Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .ChangeModeFinish), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3,
                            "改变场景模式:完成"), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "改变场景模式",
                            ["MapPath", ModelManager_1.ModelManager.GameModeModel.MapPath], ["耗时", e
                                .ToString()
                            ]), !0)
            });
            TaskSystem_1.TaskSystem.AddTask(o), await TaskSystem_1.TaskSystem.Run()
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
                    .Add(this.tJd), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 70, "注册DataLayer变化监听")
                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 70, "注册DataLayer变化监听失败", [
                    "DatalayerSubSystem", e
                ]))
        }
        static PrintWorldPartitionDebugInfo(e, o, a, r, t) {
            e ? (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .WorldPartitionSubsystem.StaticClass()) || Log_1.Log.CheckError() && Log_1.Log.Error(
                    "GameMode", 70, "WorldPartitionSubsystem不存在"), e.LogStreamingStuckInfo2(o, a, r, t)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("GameMode", 70, "WorldPartitionStreamingSourceComponent不存在")
        }
        static SwitchDataLayer(e, o, a, r, t, n, l) {
            GameModeController.AwaitSwitchDataLayer(e, o, a, r, t, n, l)
        }
        static Fgg() {
            if (!GameModeController.iEf.size) {
                let e = void 0;
                for (; !GameModeController.eEf.Empty && !e;) e = GameModeController.eEf.Pop();
                e && (GameModeController.iEf.add(e), e.StartTask())
            }
        }
        static async AwaitSwitchDataLayer(e, o, a, r, t, n, l) {
            (ModelManager_1.ModelManager.TeleportModel?.IsTeleport || ModelManager_1.ModelManager.GameModeModel
                ?.Loading) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 39,
                "切换DataLayer时正在传送/加载中，会被TaskSystem按序延后处理");
            var i = new AsyncTask_1.AsyncTask("SwitchDataLayer", async () => (await GameModeController.Ngg(e, o, a,
                r, t, n, l), !0));
            TaskSystem_1.TaskSystem.AddTask(i), TaskSystem_1.TaskSystem.Run(), await i.Promise
        }
        static async Ngg(n, l, i, _, d, g, M) {
            if (ModelManager_1.ModelManager.AutoRunModel?.IsInLogicTreeGmMode()) Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("GameMode", 39, "切换DataLayer:遇到不应执行切换DataLayer的情况，使用伪切换DataLayer替代"), this.CKs(n, l, i);
            else {
                if (!StringUtils_1.StringUtils.IsBlank(g) || !StringUtils_1.StringUtils.IsBlank(M))
                return new Promise((o, e) => {
                        var a = new DataLayerTransitionTask_1.DataLayersTransitionTask;
                        a.ToActivateDataLayerLabels = new Set;
                        for (const r of l) a.ToActivateDataLayerLabels.add(new UE.FName(r));
                        a.ToDeactivateDataLayerLabels = new Set;
                        for (const t of n) a.ToDeactivateDataLayerLabels.add(new UE.FName(t));
                        a.MatPathForActivating = g, a.MatPathForDeactivating = M, a.SeqMarkBeforeModifyMat =
                            d, a.SeqPath = _, a.ShouldWaitDataLayersActivateFinish = !0, a
                            .TaskFinishCallback = e => {
                                i?.(!0), GameModeController.wfr(), this.ZMf(e), o(!0)
                            }, GameModeController.eEf.Push(a), GameModeController.Fgg()
                    });
                if (StringUtils_1.StringUtils.IsBlank(_)) await this.Rfr(n, l, i);
                else {
                    ModelManager_1.ModelManager.GameModeModel.CreateSwitchDataLayerWithSequencePromise(),
                        ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.LevelSequence, e => {
                            ModelManager_1.ModelManager.GameModeModel.LoadSwitchDataLayerSequencePromise
                                .SetResult(e)
                        });
                    var e = await ModelManager_1.ModelManager.GameModeModel.LoadSwitchDataLayerSequencePromise
                        .Promise;
                    if (!e?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                        "GameModeController.SwitchDataLayer:找不到Sequence资源", ["sequencePath", _]), !1;
                    this.$vn ? this.$vn.SetSequenceData(e) : this.$vn = new SimpleLevelSequenceActor_1.default(e),
                        ModelManager_1.ModelManager.GameModeModel.RenderAssetDone = !1;
                    e = [];
                    this.$vn.AddOnStopCallback(() => {
                            ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerWithSequencePromise
                                ?.SetResult(!0)
                        }), this.$vn.PlayLoop(!1, 0, void 0, void 0, new RefCompDefine_1.PlayRateStruct), this.Rfr(
                            e, l, void 0, !1, !1), await ModelManager_1.ModelManager.GameModeModel
                        .SwitchDataLayerWithSequencePromise.Promise, await this.Rfr(n, e, i, !1, !1), TimerSystem_1
                        .TimerSystem.Delay(() => {
                            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                                "r.kuro.CustomCullFlag 0")
                        }, +CommonDefine_1.MILLIONSECOND_PER_SECOND);
                    const o = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                    if (o) {
                        const a = o.ActorLocationProxy;
                        this.CheckRenderAssetsStreamingCompleted(o.ActorLocation, "切换DataLayer", () => (o
                                .ActorLocationProxy.Subtraction(a, this.jRc), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("World", 79, "切换DataLayer:检测渲染资源流送是否提前结束", ["提前结束", this.jRc
                                .SizeSquared() > RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE
                                ], ["距离变动", this.jRc.Size()]), this.jRc.SizeSquared() >
                                RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE))
                            .then(() => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation)
                            })
                    }
                }
                GameModeController.wfr()
            }
            return !0
        }
        static async Rfr(e, o, a, r = !0, t = !0) {
            var n = ModelManager_1.ModelManager.GameModeModel;
            if (n.DataLayerSwitching) Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 29, "当前正在切换DataLayer"),
                a?.(!1);
            else {
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "切换DataLayer:(开始)", ["卸载的DataLayer", e
                        ?.join()
                    ], ["加载的DataLayer", o?.join()]), n.BeginDataLayerChange(), ModelManager_1.ModelManager
                    .GameModeModel.AddLoadMapHandle("SwitchDataLayerInternal"), r && LoadModeManager_1
                    .LoadModeManager.SetLoadModeByReason("Loading", "SwitchDataLayer"), (e?.length || o?.length) &&
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelEnvChange, 1), e?.length) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "切换DataLayer:卸载DataLayer(开始)");
                    for (const i of e) GameModeController.Ufr(i);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "切换DataLayer:卸载DataLayer(完成)")
                }
                if (o?.length) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "切换DataLayer:加载DataLayer(开始)");
                    for (const _ of o) GameModeController.Afr(_);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "切换DataLayer:加载DataLayer(完成)")
                }
                t && (n.RenderAssetDone = !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29,
                    "切换DataLayer:检测场景流送(开始)"), this.m6(
                    "GameModeController.SwitchDataLayer:CheckStreaming Start");
                const l = Global_1.Global.BaseCharacter?.CharacterActorComponent;
                if (l) {
                    const d = l.ActorLocationProxy;
                    await this.Pfr(n.DataLayerChangeVoxelPromise, n.DataLayerChangeStreamingPromise, () => (l
                        .ActorLocationProxy.Subtraction(d, this.jRc), Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("World", 79, "切换DataLayer:检测场景流送是否提前结束", ["提前结束", this.jRc.SizeSquared() >
                            RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE
                        ], ["距离变动", this.jRc.Size()]), this.jRc.SizeSquared() >
                        RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE))
                }
                if (this.m6("GameModeController.SwitchDataLayer:CheckStreaming End"), Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("GameMode", 29, "切换DataLayer:检测场景流送(完成)"), r && LoadModeManager_1.LoadModeManager
                    .ResetLoadModeByReason("SwitchDataLayer"), ModelManager_1.ModelManager.GameModeModel
                    .RemoveLoadMapHandle("SwitchDataLayerInternal"), n.DataLayerSwitching) {
                    if (ControllerHolder_1.ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1
                            .Aki.Protocol.Nks.Proto_Normal), t && l) {
                        const g = l.ActorLocationProxy;
                        await this.CheckRenderAssetsStreamingCompleted(l.ActorLocation, "切换DataLayer", () => (l
                            .ActorLocationProxy.Subtraction(g, this.jRc), Log_1.Log.CheckInfo() && Log_1.Log
                            .Info("World", 79, "切换DataLayer:检测渲染资源流送是否提前结束", ["提前结束", this.jRc
                            .SizeSquared() > RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE
                            ], ["距离变动", this.jRc.Size()]), this.jRc.SizeSquared() >
                            RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE)), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.FixBornLocation)
                    }
                    n.EndDataLayerChange(), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29,
                        "切换DataLayer:(完成)")
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "切换DataLayer:加载场景打断DataLayer切换");
                a?.(!0)
            }
        }
        static CKs(e, o, a) {
            ModelManager_1.ModelManager.GameModeModel.DataLayerSwitching ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "GameMode", 29, "伪切换DataLayer: 当前正在切换DataLayer"), a?.(!1)) : (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("GameMode", 29, "伪切换DataLayer:(开始)", ["卸载的DataLayer", e?.join()], ["加载的DataLayer", o
                    ?.join()
                ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 39, "伪切换DataLayer:更新缓存的DataLayer变更信息"),
                ModelManager_1.ModelManager.AutoRunModel?.UpdateCachedDataLayerInfo(o, e), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("GameMode", 39, "伪切换DataLayer:通知服务器切换完成"), GameModeController.wfr(),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 29, "伪切换DataLayer:(完成)"), a?.(!0))
        }
        static IsInInstance() {
            return ModelManager_1.ModelManager.GameModeModel.InstanceType >= Protocol_1.Aki.Protocol.i4s
                .Proto_NormalInstance
        }
        static CanLoadEntity() {
            var e = ModelManager_1.ModelManager.GameModeModel;
            return e.WorldDone && !e.IsTeleport && !e.ChangeModeState
        }
        static BeforeLoadMap() {
            ModelManager_1.ModelManager.GameModeModel.BeginLoadMapPromise.SetResult(!0)
        }
        static InitAllPlayerStarts() {
            var e = (0, puerts_1.$ref)(UE.NewArray(UE.Actor)),
                o = (UE.GameplayStatics.GetAllActorsOfClass(GlobalData_1.GlobalData.World, UE.PlayerStart
                    .StaticClass(), e), ModelManager_1.ModelManager.GameModeModel.ClearPlayerStart(), (0,
                    puerts_1.$unref)(e));
            if (0 < o.Num())
                for (let e = 0; e < o.Num(); ++e) ModelManager_1.ModelManager.GameModeModel.AddPlayerStart(o.Get(e))
        }
        static AfterLoadMap() {
            GameModeController.InitAllPlayerStarts(), ModelManager_1.ModelManager.GameModeModel.OpenLevelPromise
                .SetResult(!0)
        }
        static OnTick(e) {
            var o;
            ModelManager_1.ModelManager.GameModeModel.IsMulti || ModelManager_1.ModelManager.CombatMessageModel
                .AnyEntityInFight ? Heartbeat_1.Heartbeat.SetHeartBeatMode(1) : Heartbeat_1.Heartbeat
                .SetHeartBeatMode(0), ModelManager_1.ModelManager.GameModeModel.UseWorldPartition && ModelManager_1
                .ModelManager.GameModeModel.WorldDone && !ModelManager_1.ModelManager.GameModeModel.IsTeleport &&
                Global_1.Global.BaseCharacter?.IsValid() && (o = Global_1.Global.BaseCharacter.D_GetTransform(),
                    ModelManager_1.ModelManager.GameModeModel.UpdateBornLocation(o.GetLocation()))
        }
        static AfterTick(e) {
            var o = ModelManager_1.ModelManager.GameModeModel.GetCacheTimeDilationValue();
            o && this.hTm(o.TimeDilation)
        }
        static PrintLoadDetail(e) {
            var o, a, r, t, n = ModelManager_1.ModelManager.GameModeModel.LoadWorldProfiler,
                l = (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "加载详情", ["MapPath", ModelManager_1
                    .ModelManager.GameModeModel.MapPath
                ], ["耗时", n.ToString()]), ModelManager_1.ModelManager.PreloadModel.ResourcesLoadTime);
            if (l.sort((e, o) => o[1] - e[1]), UE.KuroStaticLibrary.IsWithEditor() && (n = UE.KuroStaticLibrary
                    .GetPIEStartTimeInSeconds(), t = UE.KuroStaticLibrary.GetPlatformTimeInSeconds(), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("GameMode", 109, "[LoadPhase] LoadingTime Start", ["time", n]),
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 109, "[LoadPhase] LoadingTime End", ["time",
                        t
                    ]), o = (r = (e, o) => {
                        var a, r = e.indexOf(o);
                        return -1 !== r ? (a = e.indexOf(" ", r + o.length), e.substring(r + o.length, -1 ===
                            a ? e.length : a)) : ""
                    })(a = UE.KismetSystemLibrary.GetCommandLine(), "-KuroPipelineTag="), a = (r = r(a,
                            "-KuroTsSilentLoginTestFile=")
                        .replace(/\//g, "\\")
                        .split("\\"))[r.length - 1], r = {
                        Version: BaseConfigController_1.BaseConfigController.GetVersionString(),
                        LoadingTime: t - n,
                        MapPath: ModelManager_1.ModelManager.GameModeModel.MapPath,
                        BornLocation: e.ToString(),
                        TestName: a,
                        PipelineTag: o
                    }, t = JSON.stringify(r), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 76,
                        "UE_TraceProfile_Event", ["value", t]), cpp_1.FThinkingAnalyticsForPuerts.Track(
                        "UE_TraceProfile_Event", t, GAME_MODE_CTRL_THINKING_INDEX) ? TimerSystem_1.TimerSystem.Next(
                        () => {
                            cpp_1.FThinkingAnalyticsForPuerts.Flush(GAME_MODE_CTRL_THINKING_INDEX)
                        }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 76, "TraceProfile report fail")),
                ModelManager_1.ModelManager.PreloadModel.LoadAssetOneByOneState) {
                for (let o = 0; o < exports.TOP_CONSUMING_COUNT && !(o >= l.length); ++o) {
                    var i = l[o];
                    let e = "";
                    var _ = i[1];
                    e = _ < ONE_SECOND ? _ + " ms" : _ / ONE_SECOND + " s", Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "World", 3, "资源耗时Top20", ["耗时", e], ["资源路径", i[0]])
                }
                ModelManager_1.ModelManager.PreloadModel.ClearResourcesLoadTime()
            }
        }
        static _gr() {
            var e = BaseConfigModel_1.BaseConfigModel.EntryJson?.TDCfg,
                o = e?.URL ?? "https://cn-datareceiver.aki-game.com",
                a = e?.AppID ?? "0d45e80772374d95a961daf5316265e3";
            e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 76,
                "Thinking Analytics init fail, TDCfg is empty");
            UE.ThinkingAnalytics.HasInstanceInitialized(GAME_MODE_CTRL_THINKING_INDEX) || (e = new UE
                .CreateInstanceParam(GAME_MODE_CTRL_THINKING_INDEX, o, a, UE.ThinkingAnalytics.GetMachineID(),
                    "", "GameController", "", 1e3, 0, 0, 0, !0, !1, !1, !0, ThinkDataLaunchReporter_1
                    .EXIT_WAIT_TIME, ThinkDataLaunchReporter_1.MAX_PENDING_LOG, ThinkDataLaunchReporter_1
                    .SEND_HTTP_TIMEOUT, !0, ThinkDataLaunchReporter_1.CALIBRATE_INTERVAL,
                    ThinkDataLaunchReporter_1.CALIBRATE_STOP_TIMER, !0), UE.ThinkingAnalytics
                .CreateSimpleInstance(e)) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("GameMode", 76,
                "Thinking Analytics instance create fail")
        }
        static SetGamePaused(e, o, a = Time_1.Time.OriginTimeDilation) {
            Time_1.Time.OriginTimeDilation = a;
            var r = ModelManager_1.ModelManager.GameModeModel.GamePausedReasons;
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:调用真时停", ["bPaused", e], ["reason", o], [
                    "unPausedTimeDilation", a
                ]), ModelManager_1.ModelManager.GameModeModel.ForceDisableGamePaused) {
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:缓存真时停:由于强制设置时停"), !e) return r.has(
                    o) && r.delete(o), !1;
                r.has(o) || r.add(o)
            }
            var t = UE.SubsystemBlueprintLibrary.GetWorldSubsystem(GlobalData_1.GlobalData.World, UE
                .KuroGameBudgetSubSystem.StaticClass());
            return e ? r.has(o) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:已存在该时停"), !0) : (r
                .add(o), TickSystem_1.TickSystem.IsPaused = !0, EventCSharpBridge_1.EventCSharpBridge.Emit(
                    EventDefine_1.EEventName.TsSyncTickPauseState, TickSystem_1.TickSystem.IsSetPaused), cpp_1
                .FKuroGameBudgetAllocatorInterface.SetPauseFrame(UE.KismetSystemLibrary.GetFrameCount()),
                GameModeController.SetTimeDilation(0, 2), Time_1.Time.LastPauseTimeFrame = Time_1.Time.Frame,
                Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:执行真时停"), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnSetGamePaused, !0), t && t.SetGamePaused(e), UE.GameplayStatics
                .SetGamePaused(GlobalData_1.GlobalData.World, !0)) : (r.has(o) && r.delete(o), 0 !== r.size || (
                TickSystem_1.TickSystem.IsPaused = !1, EventCSharpBridge_1.EventCSharpBridge.Emit(
                    EventDefine_1.EEventName.TsSyncTickPauseState, TickSystem_1.TickSystem.IsSetPaused),
                GameModeController.SetTimeDilation(a, 2), Time_1.Time.LastResumeTimeFrame = Time_1.Time
                .Frame, Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:解除真时停"), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnSetGamePaused, !1), t && t.SetGamePaused(e), UE
                .GameplayStatics.SetGamePaused(GlobalData_1.GlobalData.World, !1)))
        }
        static CheckAndUpdateGamePaused() {
            var e = ModelManager_1.ModelManager.GameModeModel.GamePausedReasons;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 45, "时停:调用真时停检查"), 0 === e.size && (TickSystem_1
                .TickSystem.IsPaused = !1, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                    .TsSyncTickPauseState, TickSystem_1.TickSystem.IsSetPaused), GameModeController
                .SetTimeDilation(1, 2), Time_1.Time.LastResumeTimeFrame = Time_1.Time.Frame, Log_1.Log
                .CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:gamePausedReasons = 0,解除真时停"), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnSetGamePaused, !1), UE.GameplayStatics
                .SetGamePaused(GlobalData_1.GlobalData.World, !1))
        }
        static ForceDisableGamePaused(e) {
            e ? (ModelManager_1.ModelManager.GameModeModel.ForceDisableGamePaused = !0, TickSystem_1.TickSystem
                .IsPaused = !1, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                    .TsSyncTickPauseState, TickSystem_1.TickSystem.IsSetPaused), GameModeController
                .SetTimeDilation(1, 1), Time_1.Time.LastResumeTimeFrame = Time_1.Time.Frame, Log_1.Log
                .CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:强制解除真时停", ["timeDilation", Time_1.Time
                    .OriginTimeDilation
                ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetGamePaused, !1), UE
                .GameplayStatics.SetGamePaused(GlobalData_1.GlobalData.World, !1)) : (ModelManager_1
                .ModelManager.GameModeModel.ForceDisableGamePaused = !1, 0 < ModelManager_1.ModelManager
                .GameModeModel.GamePausedReasons.size ? (TickSystem_1.TickSystem.IsPaused = !0,
                    EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncTickPauseState,
                        TickSystem_1.TickSystem.IsSetPaused), cpp_1.FKuroGameBudgetAllocatorInterface
                    .SetPauseFrame(UE.KismetSystemLibrary.GetFrameCount()), GameModeController.SetTimeDilation(
                        1, 1), Time_1.Time.LastPauseTimeFrame = Time_1.Time.Frame, Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("GameMode", 54, "时停:恢复强制解除, Set中存在reason, 执行真时停"), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnSetGamePaused, !0), UE.GameplayStatics.SetGamePaused(
                        GlobalData_1.GlobalData.World, !0)) : (GameModeController.SetTimeDilation(1, 1),
                    GameModeController.CheckAndUpdateGamePaused(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "GameMode", 54, "时停:恢复强制解除, Set中不存在reason, 不执行真时停", ["timeDilation", Time_1.Time
                            .OriginTimeDilation
                        ])))
        }
        static SetTimeDilation(e, a = 0) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:调用假时停", ["timeDilation", e], [
                "timeDilationType", a
            ]);
            var r = ModelManager_1.ModelManager.GameModeModel.TimeDilationMap;
            if (1 === e ? r.delete(a) : r.set(a, e), ModelManager_1.ModelManager.GameModeModel
                .ForceDisableGamePaused) Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 45,
                "时停:由于在传送过程中，不执行假时停，只保存", ["timeDilation", e], ["timeDilationType", a]);
            else {
                let e = 1,
                    o = 1;
                for (var [t, n] of r) e *= n, 0 == (t & GameModeModel_1.PAUSE_TYPE) && (o *= n);
                e < MathUtils_1.MathUtils.SmallNumber && (e = 0), o < MathUtils_1.MathUtils.SmallNumber && (o = 0),
                    0 == (a & GameModeModel_1.PAUSE_TYPE) && (Time_1.Time.OriginTimeDilation = o), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("GameMode", 54, "时停:假时停计算后的值", ["finalDilation", e], [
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
                        Context: "[GameModeController.FixBornLocation]"
                    }), (o = (e = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity)
                        .GetComponent(191)) && o.MainAnimInstance?.SyncAnimStates(void 0), e.GetComponent(192)
                    ?.StopAllAddMove(), e.GetComponent(189)
                    ?.ResetCharState())
        }
        static LoadDataLayers(e) {
            let o = UE.KuroStaticLibrary.IsLowMemoryDevice();
            var a, r;
            if (2 === Info_1.Info.PlatformType && (r = (a = GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .PhysicalGBRam) <= 6, o = o || r, Log_1.Log.CheckInfo()) && Log_1.Log.Info("GameMode", 94,
                    "判断Android低内存", ["PhysicalMemory", r], ["totalMemoryGB", a]), RenderModuleController_1
                .RenderModuleController.SetWorldPartitionDataLayerState("DatalayerRuntime_HideInLowMemDevice", !o),
                e?.bRs) {
                var t = [...ModelManager_1.ModelManager.GameModeModel.GetAllDataLayers()];
                for (const i of e.bRs) {
                    var n, l = DataLayerConfigById_1.configDataLayerConfigById.GetConfig(i);
                    l ? (l = l.DataLayer, ModelManager_1.ModelManager.GameModeModel.HasDataLayer(l) ? 0 <= (n = t
                            .indexOf(l)) && t.splice(n, 1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "GameMode", 3, "加载场景:加载DataLayer", ["DataLayer", l]), GameModeController.Afr(l))) :
                        Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3, "加载场景:加载DataLayer失败,不存在的配置Id", [
                            "DataLayerId:", i
                        ])
                }
                for (const _ of t) GameModeController.Ufr(_)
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
            for (const a of Object.keys(e)) {
                var o = e[a],
                    o = AreaMpcById_1.configAreaMpcById.GetConfig(o)
                    .MpcData;
                o && "None" !== o && "Empty" !== o ? ModelManager_1.ModelManager.GameModeModel
                    .MaterialParameterCollectionMap.set(o, !1) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "GameMode", 29, "加载场景: 未配置对应区域的MPCData", ["AreaId", a], ["MpcData", o])
            }
            if (0 === ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.size) ModelManager_1
                .ModelManager.GameModeModel.ApplyMaterialParameterCollectionPromise.SetResult(!0);
            else
                for (const r of ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.keys())
                    ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.ItemMaterialControllerMPCData_C, e => {
                        e?.IsValid() ? ModelManager_1.ModelManager.RenderModuleModel
                            .UpdateItemMaterialParameterCollection(e) : Log_1.Log.CheckError() && Log_1.Log
                            .Error("GameMode", 29, "加载场景: MPCData无效"), ModelManager_1.ModelManager.GameModeModel
                            .MaterialParameterCollectionMap.set(r, !0), GameModeController.Bfr()
                    })
        }
        static Bfr() {
            let e = !0;
            for (const o of ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.values()) e =
                o && e;
            e && ModelManager_1.ModelManager.GameModeModel.ApplyMaterialParameterCollectionPromise.SetResult(!0)
        }
        static async SwitchStreamingSource(e, o, a, r) {
            if (e)
                if (ModelManager_1.ModelManager.GameModeModel?.AttachStreamingSourcesToActor(e)) {
                    if (o) try {
                        a && MovementLockController_1.MovementLockController.Lock(1);
                        var t = new CustomPromise_1.CustomPromise,
                            n = new CustomPromise_1.CustomPromise;
                        await this.Pfr(t, n), a && MovementLockController_1.MovementLockController.Unlock()
                    } catch (e) {
                        e instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("GameMode", 61,
                                "SwitchStreamingSource：等待流送源流送，发生异常", e), a && MovementLockController_1
                            .MovementLockController.Unlock()
                    }
                    r && MovementLockController_1.MovementLockController.Lock(r)
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 61,
                    "SwitchStreamingSource：AttachStreamingSourcesToActor异常");
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 61, "SwitchStreamingSource：Actor为空")
        }
        static async ResetStreamingSourceAttachment() {
            var e = ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined();
            e ? await this.SwitchStreamingSource(e, !0, !0, 0) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "GameMode", 61, "重置流送源异常，MyRoleTrigger为空"), MovementLockController_1.MovementLockController
                .Unlock()
        }
        static async Pfr(e, o, a) {
            var r, t = ModelManager_1.ModelManager.GameModeModel;
            TimerSystem_1.TimerSystem.Has(t.CheckStreamingCompletedTimerId) ? Log_1.Log.CheckError() && Log_1.Log
                .Error("GameMode", 29, "[CheckWorldPartitionStreamingCompleted] 重复检查场景流送", ["地图Id", t.MapConfig
                    .MapId
                ], ["副本Id", t.InstanceDungeon.Id]) : t.UseWorldPartition && (r = ModelManager_1.ModelManager
                    .GameModeModel.VoxelStreamingSource.GetComponentByClass(UE
                        .WorldPartitionStreamingSourceComponent.StaticClass()), t.CheckStreamingCompletedTimerId =
                    this.ZQs(r, e, void 0, void 0, !1, a), await e.Promise, TimerSystem_1.TimerSystem.Remove(t
                        .CheckStreamingCompletedTimerId), r = ModelManager_1.ModelManager.GameModeModel
                    .StreamingSource.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()), t
                    .CheckStreamingCompletedTimerId = this.ZQs(r, o, void 0, void 0, !1, a), await o.Promise,
                    TimerSystem_1.TimerSystem.Remove(t.CheckStreamingCompletedTimerId), t
                    .CheckStreamingCompletedTimerId = void 0)
        }
        static ZQs(r, t, n, l, i = !1, _) {
            var e = r.TargetGrids;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "[CheckTargetStreamingCompleted] 检测参数", [
                "dataLayers", void 0 !== n && 0 < n.Num() ? n.Get(0)
                .toString() : void 0
            ], ["targetGrids", void 0 !== e && 0 < e.Num() ? e.Get(0)
                .toString() : void 0
            ]);
            let d = !1,
                g = 0;
            const M = TimerSystem_1.TimerSystem.Forever(() => {
                function e(e = !1) {
                    (g += ResourceSystem_1.CHECK_STREAMING_INTERVAL) >= exports
                        .LOG_STREAMING_STUCK_INTERVAL && (GameModeController.PrintWorldPartitionDebugInfo(r,
                            n, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, e), g = 0)
                }
                if (_?.()) Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "检查加载场景提前结束");
                else {
                    if (!d) {
                        var o, a = r.IsStreamingCompletedForLayers2(n, !1, ResourceSystem_1
                            .STREAMING_SOURCE_RADIUS, !0, cellProgress, !1);
                        if (l && (o = (0, puerts_1.$unref)(cellProgress), l(o)), !a) return void e(d);
                        (d = i) && Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 60,
                            "加载场景:检测场景物理体(开始)")
                    }
                    if (d) {
                        if (!r.IsStreamingCompletedForLayers2(n, !1, ResourceSystem_1
                                .STREAMING_SOURCE_RADIUS, !1, cellProgress, !0)) return void e(d);
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 60, "加载场景:检测场景物理体(结束)")
                    }
                }
                TimerSystem_1.TimerSystem.Remove(M), t.SetResult(!0)
            }, ResourceSystem_1.CHECK_STREAMING_INTERVAL);
            return M
        }
        static InitStreamingSources() {
            var e = ModelManager_1.ModelManager.GameModeModel;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition && e.BornLocation && e.InitStreamingSources()
        }
        static async CheckVoxelStreamingCompleted(o, a) {
            var e, r, t = ModelManager_1.ModelManager.GameModeModel;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition ? (t.UseWorldPartition = !0, (e = t.BornLocation) ? (Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("World", 3, "[SoloGameMode.CheckVoxelStreamingCompleted] 玩家出生点。", [
                            "Location", e
                        ]), (e = ModelManager_1.ModelManager.GameModeModel.VoxelStreamingSource.GetComponentByClass(
                            UE.WorldPartitionStreamingSourceComponent.StaticClass()))
                        .EnableStreamingSource(), r = t.VoxelStreamingCompleted, t.CheckStreamingCompletedTimerId =
                        this.ZQs(e, r, void 0, e => {
                            LoadingController_1.LoadingController.AddProgress(Math.min(e * o, o), a)
                        }), await r.Promise, t.CheckStreamingCompletedTimerId = void 0) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("GameMode", 3, "[SoloGameMode.CheckVoxelStreamingCompleted] 无法找到出生点。", ["地图Id",
                        t.MapConfig.MapId
                    ], ["副本Id", t.InstanceDungeon.Id])) : (t.UseWorldPartition = !1, t.VoxelStreamingCompleted
                    .SetResult(!0), LoadingController_1.LoadingController.AddProgress(o, a))
        }
        static AppendAllBaseDatalayers(e) {
            for (const o of WorldDefine_1.allBaseDataLayers) e.Add(o)
        }
        static async CheckStreamingCompleted(a, r) {
            var e = ModelManager_1.ModelManager.GameModeModel;
            if (ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo?.ResetInfo(), e.UseWorldPartition) {
                var t = e.BornLocation;
                if (t) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 7,
                        "[SoloGameMode.CheckStreamingCompleted] 玩家出生点。", ["Location", t]);
                    var n = ModelManager_1.ModelManager.GameModeModel.StreamingSource.GetComponentByClass(UE
                            .WorldPartitionStreamingSourceComponent.StaticClass()),
                        l = (n.EnableStreamingSource(), UE.NewArray(UE.BuiltinName));
                    let o = ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(t, !0, !0);
                    if (o) l.Add(o);
                    else {
                        let e = !0;
                        if (Info_1.Info.IsPlayInEditor && (e = UE.KuroEditorUtilityLibrary.GetGConfigEditorSettings(
                                "/Script/KuroEditorUtility.KuroEditorUtilitySetting", "WaitHLODResInLoading")),
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 41, "Wait HLOD data layers in loading",
                                ["DoWaitHLODDataLayers", e]), e)
                            for (const i of WorldDefine_1.dataLayerRuntimeHLOD)(o = FNameUtil_1.FNameUtil
                                .GetDynamicFName(i)) && l.Add(o)
                    }
                    this.AppendAllBaseDatalayers(l);
                    t = e.StreamingCompleted;
                    e.CheckStreamingCompletedTimerId = this.ZQs(n, t, l, e => {
                        LoadingController_1.LoadingController.AddProgress(Math.min(e * a, a), r)
                    }, !0), await t.Promise, e.CheckStreamingCompletedTimerId = void 0
                } else Log_1.Log.CheckError() && Log_1.Log.Error("GameMode", 3,
                    "[SoloGameMode.CheckStreamingCompleted] 无法找到出生点。", ["地图Id", e.MapConfig.MapId], ["副本Id", e
                        .InstanceDungeon.Id
                    ])
            } else LoadingController_1.LoadingController.AddProgress(a, r), e.StreamingCompleted.SetResult(!0)
        }
        static AddOrRemoveRenderAssetsQueryViewInfo(e, o) {
            var a;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition && (e ? (a = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(
                        GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass()))
                    ?.IsValid() && a.D_AddOrRemoveRenderAssetsQueryViewInfo(e, o) : Log_1.Log.CheckError() && Log_1
                    .Log.Error("World", 3, "viewOrigin参数无效", ["坐标", e]))
        }
        static Kta(e, o, a) {
            var r = ModelManager_1.ModelManager.GameModeModel;
            r.CheckRenderAssetsStreamingCompletedTimerId?.Valid() && (TimerSystem_1.TimerSystem.Remove(r
                        .CheckRenderAssetsStreamingCompletedTimerId), r.CheckRenderAssetsStreamingCompletedTimerId =
                    void 0, e = e || UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData
                        .World, UE.WorldPartitionSubsystem.StaticClass()), o = o || new UE
                    .WorldPartitionStreamingQuerySource, e.IsRenderAssetsStreamingCompleted(o, !1, !1, !0), a) &&
                Log_1.Log.CheckError() && Log_1.Log.Error("World", 60, "检查渲染资源(异常结束)", ["是否超时:", !1])
        }
        static async CheckRenderAssetsStreamingCompleted(o, a, r) {
            const t = ModelManager_1.ModelManager.GameModeModel;
            if (!GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                .bEnableWorldPartition) return t.RenderAssetDone = !0;
            if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "viewOrigin参数无效", ["Reason", a], [
                "坐标", o
            ]), !1;
            const n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .WorldPartitionSubsystem.StaticClass()),
                l = (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "检查渲染资源(开始)", ["Reason", a], ["坐标", o]),
                    new UE.WorldPartitionStreamingQuerySource(o.op_ToVector(), ResourceSystem_1
                        .RENDER_ASSETS_RADIUS, !1, !1, void 0, !1, !0, void 0)),
                i = (this.Kta(n, l, !0), t.CheckRenderAssetsTimeoutId?.Valid() && (TimerSystem_1.TimerSystem.Remove(
                        t.CheckRenderAssetsTimeoutId), t.CheckRenderAssetsTimeoutId = void 0), new GameModePromise_1
                    .GameModePromise);
            let _ = !1;
            return GlobalData_1.GlobalData.IsPlayInEditor || (t.CheckRenderAssetsTimeoutId = TimerSystem_1
                    .TimerSystem.Delay(() => {
                            Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "检查渲染资源(完成)", ["Reason", a], [
                                    "是否超时:", !0
                                ], ["坐标", o], ["画质", GameSettingsDeviceRender_1.GameSettingsDeviceRender
                                    .GameQualitySettingLevel
                                ], ["相机位置", CameraController_1.CameraController.MainModel.CameraLocation
                                    .ToString()
                                ], ["相机旋转", CameraController_1.CameraController.MainModel.CameraRotator
                                    .ToString()
                                ]), this.Kta(n, l), t.RenderAssetDone = !0, i.SetResult(!0), this
                                .AddOrRemoveRenderAssetsQueryViewInfo(o, 0)
                        }, ResourceSystem_1.RENDER_ASSETS_TIMEOUT, void 0,
                        "GameModeController.CheckRenderAssetsStreamingCompleted", !1)), t
                .CheckRenderAssetsStreamingCompletedTimerId = TimerSystem_1.TimerSystem.Forever(() => {
                    if (r?.()) Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "检查渲染资源提前结束");
                    else {
                        var e = n.IsRenderAssetsStreamingCompleted(l, _, !1, !1);
                        if (_ = !0, !e) return
                    }
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "检查渲染资源(完成)", ["Reason", a], ["是否超时:", !
                            1
                        ]), t.CheckRenderAssetsTimeoutId?.Valid() && (TimerSystem_1.TimerSystem.Remove(t
                            .CheckRenderAssetsTimeoutId), t.CheckRenderAssetsTimeoutId = void 0), TimerSystem_1
                        .TimerSystem.Remove(t.CheckRenderAssetsStreamingCompletedTimerId), t
                        .CheckRenderAssetsStreamingCompletedTimerId = void 0, t.RenderAssetDone = !0, i
                        .SetResult(!0), this.AddOrRemoveRenderAssetsQueryViewInfo(o, 0)
                }, ResourceSystem_1.CHECK_RENDERASSETS_INTERVAL), i.Promise
        }
        static CheckPreload(o, a) {
            PreloadDefine_1.PreloadSetting.UseNewPreload ? PreloadControllerNew_1.PreloadControllerNew.DoPreload(
                    e => {
                        o?.(e)
                    })
                .then(e => {
                    ModelManager_1.ModelManager.GameModeModel.PreloadPromise.SetResult(e), a?.(e)
                }) : PreloadController_1.PreloadController.DoPreload(e => {
                    o?.(e)
                }, e => {
                    ModelManager_1.ModelManager.GameModeModel.PreloadPromise.SetResult(e), a?.(e)
                })
        }
        static async OpenLoading() {
            var e = new GameModePromise_1.GameModePromise,
                o = ModelManager_1.ModelManager.GameModeModel;
            if (o)
                if (ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel) ModelManager_1.ModelManager
                    .LoadingModel.SetIsLoading(!0), e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0);
                else if (ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4) Log_1.Log.CheckInfo() && Log_1.Log
                .Info("GameMode", 45, "加载场景:播放CG(开始)"), await LevelLoadingController_1.LevelLoadingController
                .WaitOpenLoading(18, 5, void 0, ModelManager_1.ModelManager.GameModeModel.TravelMp4Path, () => {
                    var e = Protocol_1.Aki.Protocol.D$_.create();
                    e.x$_ = ModelManager_1.ModelManager.GameModeModel.TravelMp4Path ?? "", Net_1.Net.Call(17997,
                        e, e => {
                            e && e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1
                                .Log.Info("Teleport", 45, "播放CG完成请求失败", ["ErrorCode", e.Cvs]),
                                ModelManager_1.ModelManager.GameModeModel.VideoStartPromise.SetResult(!0)
                        })
                }, !1), o.OpenLoadingEnd.SetResult(!0), BlackScreenController_1.BlackScreenController
                .RemoveBlackScreen("None", "LeaveScene"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 45,
                    "加载场景:播放CG(完成)"), e.SetResult(!0);
            else {
                if (ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen) Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("GameMode", 45, "加载场景:打开纯黑幕界面(开始)"), ModelManager_1.ModelManager.LoadingModel
                    .SetIsLoading(!0), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3,
                        "Loading", 1, ModelManager_1.ModelManager.GameModeModel.BlackScreenColor, !1, !1, void 0, !0
                        ), BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"),
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 45, "加载场景:打开纯黑幕界面(完成)");
                else if (ModelManager_1.ModelManager.GameModeModel.UseShowCenterText) Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("GameMode", 45, "加载场景:打开黑幕白字界面(开始)"), ModelManager_1.ModelManager.LoadingModel
                    .SetIsLoading(!0), await TeleportTransitionHelper_1.TeleportTransitionHelper
                    .PlayTransitionCenterText(ModelManager_1.ModelManager.GameModeModel.ShowCenterTextFlow),
                    BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("GameMode", 45, "加载场景:打开黑幕白字界面(完成)");
                else {
                    var a = ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb;
                    if (a) {
                        var r = ControllerHolder_1.ControllerHolder.SpecialTransitionController
                            .IsTeleportPbLoadingMode(a);
                        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 87, "加载场景:打开特殊过渡界面(开始)", [
                                "isLoadingMode", r
                            ]), await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionSpecial(a,
                                "GameModeController"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 87,
                                "加载场景:打开特殊过渡界面(完成)"), !r) return BlackScreenController_1.BlackScreenController
                            .RemoveBlackScreen("None", "LeaveScene"), ModelManager_1.ModelManager.LoadingModel
                            .SetIsLoading(!0), e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0), e.Promise;
                        ControllerHolder_1.ControllerHolder.SpecialTransitionController
                            .CloseFadeInEffectAfterOpeningLoading(a)
                    }
                    r = ModelManager_1.ModelManager.GameModeModel.PlayFlowPb;
                    if (r) {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 74, "加载场景:打开剧情过渡界面(开始)"), ModelManager_1
                            .ModelManager.LoadingModel.SetIsLoading(!0);
                        const t = ModelManager_1.ModelManager.GameModeModel.PlayFlowEndPromise;
                        await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionWithPlayFlow(r,
                        () => {
                                t?.SetResult(!0)
                            }), BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None",
                            "LeaveScene"), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 74,
                            "加载场景:打开剧情过渡界面(完成)")
                    } else Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 3, "加载场景:打开Loading界面(开始)"),
                        await LoadingController_1.LoadingController.GameModeOpenLoading(), Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("GameMode", 3, "加载场景:打开Loading界面(完成)")
                }
                e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0)
            } else e.SetResult(!0);
            return e.Promise
        }
        static SetTravelMp4(e, o) {
            e && !o || (ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = e, ModelManager_1.ModelManager
                .GameModeModel.TravelMp4Path = o)
        }
        static ChangeGameMode() {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "[Game.ChangeMode] ChangeMode");
            try {
                this.Manager.ChangeMode()
            } catch (e) {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Game", 3,
                        "[Game.ChangeMode] 调用ControllerManager.ChangeMode异常。", e, ["error", e.message]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("Game", 3,
                        "[Game.ChangeMode] 调用ControllerManager.ChangeMode异常。", ["error", e])
            }
            try {
                ModelManager_1.ModelManager.ChangeMode()
            } catch (e) {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Game", 3,
                        "[Game.ChangeMode] 调用ModelManager.ChangeMode异常。", e, ["error", e.message]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("Game", 3, "[Game.ChangeMode] 调用ModelManager.ChangeMode异常。", [
                        "error", e
                    ])
            }
        }
        static UpdateFoliageDataLayer() {
            var e;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                ?.bEnableWorldPartition && (e = GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .GameQualitySettingLevel, UE.KuroRenderingRuntimeBPPluginBPLibrary.UpdateFoliageDataLayer(
                        GlobalData_1.GlobalData.World, e.valueOf() < 0 ? 1 : e))
        }
        static UpdateStreamingQualityLevel() {
            var e, o, a;
            GlobalData_1.GlobalData.World.GetWorld()
                .K2_GetWorldSettings()
                ?.bEnableWorldPartition ? (o = "wp.Runtime.ModifyQualityLevelStreamingValue " + (0 === (e =
                        GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetCurrentDeviceRenderFeature()
                        ?.StreamLevel ?? 0) ? .8 : 1), a = "wp.Runtime.CurStreamingQualityLevel " + e, UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, o), UE
                    .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, a), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("World", 3, "UpdateStreamingQualityLevel", [
                        "bEnableWorldPartition", !0
                    ], ["modifyQualityLevelStreamingValue", o], ["curStreamingQualityLevel", a], ["streamLevel",
                        e
                    ])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "UpdateStreamingQualityLevel", [
                    "bEnableWorldPartition", !1
                ], ["streamLevel", GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .GetCurrentDeviceRenderFeature()
                    ?.StreamLevel
                ])
        }
    }(exports.GameModeController = GameModeController)
    .xXC = [], GameModeController.DXC = !1, GameModeController.$vn = void 0, GameModeController._Hm = !1,
    GameModeController.uHm = -1, GameModeController.eEf = new Queue_1.Queue, GameModeController.iEf = new Set,
    GameModeController.jRc = Vector_1.Vector.Create(), GameModeController.hra = () => {
        var e;
        Net_1.Net.IsServerConnected() && ((e = Protocol_1.Aki.Protocol.GCs.create())
            .dKn = 0, Net_1.Net.Send(16566, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("GameMode", 54,
            "ApplicationHasDeactivated 发生时停协议", ["TimeDilation", Time_1.Time.TimeDilation])
    }, GameModeController.Oje = () => {
        var e;
        Net_1.Net.IsServerConnected() && ((e = Protocol_1.Aki.Protocol.GCs.create())
            .dKn = Time_1.Time.TimeDilation, Net_1.Net.Send(16566, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
            "GameMode", 54, "ApplicationHasReactivated 发生时停协议", ["TimeDilation", Time_1.Time.TimeDilation])
    }, GameModeController.uMe = () => {
        ModelManager_1.ModelManager.GameModeModel.RenderAssetDone = !1
    }, GameModeController.tJd = (e, o) => {
        !o || void 0 === e || !e.op_Equality(WorldDefine_1.SpecificVolumeDatalayer1) && !e.op_Equality(WorldDefine_1
            .SpecificVolumeDatalayer2) || ModelManager_1.ModelManager.GameModeModel.HasDataLayer(e.toString()) || (
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GameMode", 70, "DataLayer在业务端未激活", ["Datalayer", e]),
            RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e.toString(), !1))
    }, GameModeController.PreventEntityFalling = () => {
        ModelManager_1.ModelManager.DeadReviveModel.SkipFallInjure = !0;
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && (e = e.Entity.GetComponent(3))
            ?.Valid && e.Actor?.IsValid() && e.Actor.CharacterMovement?.IsValid() && e.Actor.KuroSetMovementMode({
                Mode: 0,
                Context: "[GameModeController.PreventEntityFalling]"
            })
    }, GameModeController.EnableEntityFalling = () => {
        ModelManager_1.ModelManager.DeadReviveModel.SkipFallInjure = !1;
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && (e = e.Entity.GetComponent(3))
            ?.Valid && e.Actor?.IsValid() && e.Actor.CharacterMovement?.IsValid() && e.Actor.KuroSetMovementMode({
                Mode: e.Actor.CharacterMovement.DefaultLandMovementMode,
                Context: "[GameModeController.EnableEntityFalling]"
            })
    }, GameModeController.ZMf = e => {
        GameModeController.iEf.delete(e), GameModeController.Fgg()
    }, GameModeController.qJl = e => {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e ?
                "wp.Runtime.EnableGridBlackList true" : "wp.Runtime.EnableGridBlackList false"), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e ? "r.CLV.Freeze 1" : "r.CLV.Freeze 0")
    };
//# sourceMappingURL=GameModeController.js.map
