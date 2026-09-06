"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IosAuditController = exports.LOG_STREAMING_STUCK_INTERVAL = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../Core/Common/CustomPromise");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Stats_1 = require("../../Core/Common/Stats");
Time_1 = require("../../Core/Common/Time");
AreaMpcById_1 = require("../../Core/Define/ConfigQuery/AreaMpcById");
DataLayerConfigById_1 = require("../../Core/Define/ConfigQuery/DataLayerConfigById");
Protocol_1 = require("../../Core/Define/Net/Protocol");
EffectEnvironment_1 = require("../../Core/Effect/EffectEnvironment");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
Net_1 = require("../../Core/Net/Net");
LoadModeManager_1 = require("../../Core/Performance/LoadMode/LoadModeManager");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
TickSystem_1 = require("../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
StringUtils_1 = require("../../Core/Utils/StringUtils");
BaseConfigController_1 = require("../../Launcher/BaseConfig/BaseConfigController");
CloudGameManagerLauncher_1 = require("../../Launcher/Platform/CloudGameManagerLauncher");
IAction_1 = require("../../UniverseEditor/Interface/IAction");
CameraController_1 = require("../Camera/CameraController");
EventCSharpBridge_1 = require("../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GameSettingsDeviceRender_1 = require("../GameSettings/GameSettingsDeviceRender");
Global_1 = require("../Global");
GlobalData_1 = require("../GlobalData");
LevelEventLockInputState_1 = require("../LevelGamePlay/LevelEventLockInputState");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
BattleUiControl_1 = require("../Module/BattleUi/BattleUiControl");
BlackScreenController_1 = require("../Module/BlackScreen/BlackScreenController");
LevelSequencePlayer_1 = require("../Module/Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../Module/ConfirmBox/ConfirmBoxDefine");
LevelLoadingController_1 = require("../Module/LevelLoading/LevelLoadingController");
LoadingController_1 = require("../Module/Loading/LoadingController");
LogReportController_1 = require("../Module/LogReport/LogReportController");
LogReportDefine_1 = require("../Module/LogReport/LogReportDefine");
MovementLockController_1 = require("../Module/MovementLock/MovementLockController");
SeamlessTravelController_1 = require("../Module/SeamlessTravel/SeamlessTravelController");
TeleportMisc_1 = require("../Module/Teleport/TeleportMisc");
TeleportTransitionHelper_1 = require("../Module/Teleport/TeleportTransitionHelper");
RoleAudioController_1 = require("../NewWorld/Character/Role/RoleAudioController");
DataLayerSwitchAbortSignal_1 = require("../Module/DataLayerSwitch/DataLayerSwitchAbortSignal");
DataLayerTransitionTask_1 = require("../Module/DataLayerSwitch/DataLayerTransitionTask");
PerfSightController_1 = require("../PerfSight/PerfSightController");
RenderModuleController_1 = require("../Render/Manager/RenderModuleController");
InputDistributeController_1 = require("../Ui/InputDistribute/InputDistributeController");
LguiEventSystemManager_1 = require("../Ui/LguiEventSystem/LguiEventSystemManager");
UiManager_1 = require("../Ui/UiManager");
GameModeController_1 = require("../World/Controller/GameModeController");
PreloadControllerNew_1 = require("../World/Controller/PreloadControllerNew");
WorldController_1 = require("../World/Controller/WorldController");
ELoadingPhase_1 = require("../World/Define/ELoadingPhase");
GameModePromise_1 = require("../World/Define/GameModePromise");
WorldDefine_1 = require("../World/Define/WorldDefine");
GameModeModel_1 = require("../World/Model/GameModeModel");
StepSequence_1 = require("../World/StepSequence/StepSequence");
AsyncTask_1 = require("../World/Task/AsyncTask");
TaskBase_1 = require("../World/Task/TaskBase");
LoadGroup_1 = require("../World/Task/LoadGroup");
TaskSystem_1 = require("../World/Task/TaskSystem");
WorldGlobal_1 = require("../World/WorldGlobal");
ONE_SECOND = 1e3;
GAME_MODE_CTRL_THINKING_INDEX = 21;
SANWANGFENG_INSTANCEID = 1550;
RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE = 1e4;
cellProgress = (exports.LOG_STREAMING_STUCK_INTERVAL = 6e4, (0, puerts_1.$ref)(0));
class IosAuditController extends ControllerBase_1.ControllerBase
{
    static Start(e)
    {
        IosAuditController.StartAsync(e).finally(void 0)
    }
    static async StartAsync(e)
    {
        this.Mfe = UE.NewObject(UE.HoldPreloadObject.StaticClass(), GlobalData_1.GlobalData.GameInstance), await IosAuditController.Load(e)
    }
    static async BXC()
    {
        var e;
        this.IsWorldDoneBlockersExecuted = !0, 0 !== this.xXC.length && (e = [...this.xXC]; this.xXC.length = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 32, `开始执行 WorldDone 阻塞器，共 ${e.length} 个`); e = e.map(async (e, o) =>
        {
            const
            {
                Blocker: t,
                Timeout: a
            } = e;
            var e = void 0;
            r = t().catch(e =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 32, `WorldDone 阻塞器 [${o}] 执行失败`, e)
            });
            let i = void 0;
            var l = new Promise(e =>
            {
                i = e
            });
            e = TimerSystem_1.TimerSystem.Delay(() =>
            {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("IosAudit", 32, `WorldDone 阻塞器 [${o}] 执行超时 (${a}ms)，强制继续`), i && i()
            }, a);
            await Promise.race([r, l]), e && TimerSystem_1.TimerSystem.Remove(e)
        }), await Promise.all(e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("IosAudit", 32, "所有 WorldDone 阻塞器执行完毕")
    }
    static OnLeaveLevel()
    {
        return this.Mfe?.Clear(), !(this.Mfe = void 0)
    }
    static lHm(e)
    {
        UE.KuroStaticLibrary.IsLowMemoryDevice() && (e ? (this._Hm = !0; this.uHm = UE.KismetSystemLibrary.GetConsoleVariableIntValue("sg.KuroRenderQuality"), 1 < this.uHm && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "sg.KuroRenderQuality 1"), GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsTargetBaseProfile("IPad", !1) || UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.RuntimeLODBiasDeviceMappingIndices 274432"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.DepthOfFieldQuality 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ScreenSizeCullRatioFactor 85.0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.StaticMeshLODDistanceScale 2.5")) : this._Hm && (this._Hm = !1, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "sg.KuroRenderQuality " + this.uHm), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.RuntimeLODBiasDeviceMappingIndices 274960")))
    }
    static async PreloadIosAudit()
    {
        const e = UE.BlueprintPathsLibrary.ProjectContentDir() + "Aki/Config/Json/IosAudit/IosAuditSetting.json";
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "[IosAudit] 加载场景:预加载IosAudit (开始)", ["Path", e]);
        var o = (0, puerts_1.$ref)("");
        o = (UE.KuroStaticLibrary.LoadFileToString(o, e), (0, puerts_1.$unref)(o));
        o = JSON.parse(o);
        const a = new CustomPromise_1.CustomPromise;
        let r = o.AssetsToInclude.length;
        i = 0;
        for (const e of o.AssetsToInclude) this.xpr(e, 101, (e, o, t) =>
        {
            --r, e || ++i;
            0 === r && a.SetResult(0 === i)
        });
        var t = await a.Promise;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "[IosAudit] 加载场景:预加载IosAudit (结束)", ["数量", o.AssetsToInclude.length], ["Result", t]), t
    }
    static async Load(i)
    {
        this.IsWorldDoneBlockersExecuted = !1;
        const l = ModelManager_1.ModelManager.GameModeModel;
        var e = l.Mode;
        const n = l.InstanceDungeon;
        _ = l.MapConfig;
        if (l.RenderAssetDone = !1, IosAuditController.InterruptDataLayerSwitch(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:开始", ["SceneMode", e], ["副本Id", n.Id], ["地图", _.MapId], ["MapPath", _.MapPath], ["出生点位置", l.BornLocation], ["出生点旋转", l.BornRotator], ["LoadingPhase", l.LoadingPhase]), l.BornLocation)
            if (l.BornRotator)
            {
                this.lHm(n.Id === SANWANGFENG_INSTANCEID);
                this.m6("IosAuditController.Load: Start"), l.LoadWorldProfiler.Restart(), l.CreatePromise(), l.SkipChangeSceneModeWait();
                const d = ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel;
                e = new AsyncTask_1.AsyncTask("IosAuditController.Load", async () =>
                {
                    if (ModelManager_1.ModelManager.GameModeModel.OpenLoadingProfiler.Restart(); l.LoadingPhase = 3, PerfSightController_1.PerfSightController.StartPersistentOrDungeon(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load"), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.OpenLoading"), LoadingController_1.LoadingController.SetProgress(0, void 0, 1, !0), WorldController_1.WorldController.StartWorldOriginInLoadingMode("JoinScene"); this.m6("IosAuditController.Load:OpenLoading Start"), await IosAuditController.OpenLoading(), ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("None", "LoginFinish"); this.m6("IosAuditController.Load:OpenLoading End"); l.LoadingPhase = 4, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.OpenLoading"), ModelManager_1.ModelManager.GameModeModel.OpenLoadingProfiler.Stop(), MathUtils_1.MathUtils.CommonTempVector.DeepCopy(l.BornLocation), TeleportMisc_1.TeleportMisc.BackToGameIfTargetPositionInvalid(MathUtils_1.MathUtils.CommonTempVector, "IosAuditController.Load")) return !1;
                    {
                        l.OpenLevelProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.OpenLevel");
                        l.LoadingPhase = 5, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BeforeLoadMap);
                        this.m6("IosAuditController.Load:SetLoadModeInLoading Start"), LoadModeManager_1.LoadModeManager.SetLoadModeByReason("Loading", "GameModeControllerLoad");
                        this.m6("IosAuditController.Load:SetLoadModeInLoading End"), UE.Actor.SetKuroNetMode(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 10, "加载场景:暂停网络消息处理并缓存"), Net_1.Net.PauseAllNotifyCallback(), UiManager_1.UiManager.LockOpen(), UE.LGUIManagerActor.ForceClearBatchDestroyUIBaseActors(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载地图(开始)"), ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("IosAuditController.Load");
                        this.m6("IosAuditController.Load:OpenLevel Start");
                        let e = !0;
                        ModelManager_1.ModelManager.GameModeModel.IsSilentLogin && (GlobalData_1.GlobalData.IsRunWithEditorStartConfig() ? (WorldGlobal_1.WorldGlobal.OpenLevel(_.MapPath); e = !1) : (l.IsSilentLogin = !1; o = (UE.EditorLevelLibrary.GetEditorWorld() ?? UE.EditorLevelLibrary.GetGameWorld())?.GetName(), !ModelManager_1.ModelManager.LoginModel.IsNewAccount && o !== _.MapPath.split("/").at(-1) || (e = !1, IosAuditController.InitAllPlayerStarts(), l.OpenLevelPromise.SetResult(!0), l.BeginLoadMapPromise.SetResult(!0)))), e && (d && SeamlessTravelController_1.SeamlessTravelController.PreOpenLevel(), WorldGlobal_1.WorldGlobal.OpenLevel(_.MapPath), d) && await SeamlessTravelController_1.SeamlessTravelController.PostOpenLevel(), ModelManager_1.ModelManager.GameModeModel.ClearLoadMapControllerData(), ModelManager_1.ModelManager.SeamlessTravelModel?.IsSeamlessTravel ? TimerSystem_1.TimerSystem.Next(() =>
                        {
                            ControllerHolder_1.ControllerHolder.WorldController.ManuallyGarbageCollection(3), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1)
                        }) : (ControllerHolder_1.ControllerHolder.WorldController.ManuallyGarbageCollection(3), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1)), await l.BeginLoadMapPromise.Promise, d && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 51, "[无缝加载]等待进入目标场景(开始)"), await ModelManager_1.ModelManager.SeamlessTravelModel.EnterDestinationMapPromise.Promise, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SeamlessTravel", 51, "[无缝加载]等待进入目标场景(完成)");
                        ActorSystem_1.ActorSystem.State = 1, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载地图，BeginLoadMap完成"), await l.OpenLevelPromise.Promise, d && SeamlessTravelController_1.SeamlessTravelController.PostLoadedLevel();
                        this.m6("IosAuditController.Load:OpenLevel End"), UiManager_1.UiManager.UnLockOpen(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 10, "加载场景:恢复网络消息处理"), Net_1.Net.ResumeAllNotifyCallback(), LevelSequencePlayer_1.LevelSequencePlayer.SetBanned(!1), LguiEventSystemManager_1.LguiEventSystemManager.RefreshCurrentInputModule(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载地图(完成)"), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.OPENLEVEL_END_PROGRESS);
                        l.LoadingPhase = 6, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:等待AfterJoinSceneNotify(开始)"), await l.AfterJoinSceneNotifyPromise.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:等待AfterJoinSceneNotify(完成)"), cpp_1.FKuroPerfSightHelper.EndExtTag("Load.OpenLevel"), l.OpenLevelProfiler.Stop()
                    }
                    {
                        l.PreloadProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.Preload");
                        l.LoadingPhase = 7, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:预加载(开始)");
                        this.m6("IosAuditController.Load:Preload Start");
                        var o = new LoadGroup_1.LoadGroup("Preload阶段");
                        const r = ELoadingPhase_1.PRELOAD_END_PROGRESS - ELoadingPhase_1.OPENLEVEL_END_PROGRESS;
                        o.Add("应用MPC", () => (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:应用MPC(开始)"); this.m6("IosAuditController.Load:ApplyMaterialParameterCollection Start"), l.PreloadApplyMaterialParameterCollectionProfiler.Restart(); this.ApplyMaterialParameterCollection(i.BRs), !0), async () => l.ApplyMaterialParameterCollectionPromise.Promise; e => (e && LoadingController_1.LoadingController.AddProgress(.2 * r, ELoadingPhase_1.PRELOAD_END_PROGRESS), l.PreloadApplyMaterialParameterCollectionProfiler.Stop(); this.m6("IosAuditController.Load:ApplyMaterialParameterCollection End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:应用MPC(完成)"), !0)), o.Add("预加载Common、Entity资源", () => (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:预加载公共资源、实体资源(开始)"); this.m6("IosAuditController.Load:CommonAndEntityAsset Start"), l.PreloadCommonAndEntityProfiler.Restart(); this.CheckPreload(() =>
                        {
                            ModelManager_1.ModelManager.WorldModel.SetMapDone(!0), ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("IosAuditController.Load"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AfterLoadMap), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsAfterLoadMap)
                        }), !0), async () => l.PreloadPromise.Promise; e => (e && LoadingController_1.LoadingController.AddProgress(.6 * r, ELoadingPhase_1.PRELOAD_END_PROGRESS), l.PreloadCommonAndEntityProfiler.Stop(); this.m6("IosAuditController.Load:CommonAndEntityAsset End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:预加载公共资源、实体资源(完成)", ["结果", e]), !0)), o.Add("LoadBattleView", () => (this.m6("IosAuditController.Load:PreloadBattleViewFromLoading Start"), !0), async () =>
                        {
                            var e = ModelManager_1.ModelManager.SeamlessTravelModel?.IsSeamlessTravel ?? !1;
                            return BattleUiControl_1.BattleUiControl.PreloadBattleViewFromLoading(e)
                        }; e => (e && LoadingController_1.LoadingController.AddProgress(.1 * r, ELoadingPhase_1.PRELOAD_END_PROGRESS); this.m6("IosAuditController.Load:PreloadBattleViewFromLoading End"), !0)), o.Add("Controller Preload", () => (this.m6("IosAuditController.Load:Controller Preload Start"), l.PreloadControllerProfiler.Restart(), !0), async () =>
                        {
                            var e = this.Manager.Preload();
                            if (e.length)
                            {
                                var o = new Array;
                                for (const a of e)
                                {
                                    const r = a[0];
                                    var t = a[1];
                                    t.Promise.then(e =>
                                    {
                                        e || Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:执行Controller预加载失败", ["Name", r])
                                    }), o.push(t.Promise)
                                }
                                await Promise.all(o)
                            }
                            return !0
                        }; e => (e && LoadingController_1.LoadingController.AddProgress(.1 * r, ELoadingPhase_1.PRELOAD_END_PROGRESS), l.PreloadControllerProfiler.Stop(); this.m6("IosAuditController.Load:Controller Preload End"), !0)), await o.Run();
                        this.m6("IosAuditController.Load:Preload End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:预加载(完成)"), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.PRELOAD_END_PROGRESS);
                        l.LoadingPhase = 8, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.Preload"), l.PreloadProfiler.Stop()
                    }
                    l.LoadDataLayerAndSubLevelProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.SetDataLayerAndLoadSubLevel");
                    l.LoadingPhase = 9, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载DataLayer(开始)");
                    this.m6("IosAuditController.Load:LoadDataLayer Start"), l.LoadDataLayerProfiler.Restart();
                    this.LoadDataLayers(i), l.LoadDataLayerProfiler.Stop();
                    this.m6("IosAuditController.Load:LoadDataLayer End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载DataLayer(结束)");
                    this.UpdateStreamingQualityLevel(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载子关卡(开始)");
                    this.m6("IosAuditController.Load:LoadSubLevel Start"), l.LoadSubLevelProfiler.Start(), await ControllerHolder_1.ControllerHolder.SubLevelController.CheckLoadSubLevels(i), l.LoadSubLevelProfiler.Stop();
                    this.m6("IosAuditController.Load:LoadSubLevel End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测加载子关卡(结束)"), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.SETDATALAYER_AND_LOADSUBLEVEL_END_PROGRESS);
                    l.LoadingPhase = 10, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.SetDataLayerAndLoadSubLevel"), l.LoadDataLayerAndSubLevelProfiler.Stop(), l.CheckVoxelStreamingSourceProfiler.Restart();
                    this.InitStreamingSources(), ControllerHolder_1.ControllerHolder.ResourceManagerController.InitBlockDownloadState(), l.StartIndependentStreaming(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.CheckVoxelStreaming");
                    l.LoadingPhase = 11, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测体素流送(开始)"), ControllerHolder_1.ControllerHolder.WorldController.ManuallyClearStreamingPool();
                    this.AddOrRemoveRenderAssetsQueryViewInfo(l.BornLocation, ResourceSystem_1.WAIT_RENDER_ASSET_DURATION);
                    this.m6("IosAuditController.Load:CheckVoxelStreamingCompleted Start"), await this.CheckVoxelStreamingCompleted(ELoadingPhase_1.CHECK_VOXEL_STREAMING_END_PROGRESS - ELoadingPhase_1.SETDATALAYER_AND_LOADSUBLEVEL_END_PROGRESS, ELoadingPhase_1.CHECK_VOXEL_STREAMING_END_PROGRESS);
                    this.m6("IosAuditController.Load:CheckVoxelStreamingCompleted End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测体素流送(完成)"), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.CHECK_VOXEL_STREAMING_END_PROGRESS);
                    l.LoadingPhase = 12, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.CheckVoxelStreaming"), l.CheckVoxelStreamingSourceProfiler.Stop(), l.PreAwakeEntityDuringLoad && (this.m6("IosAuditController.Load:CreatePreAwakeEntity Start"), await ControllerHolder_1.ControllerHolder.CreatureController.PreAwakeEntitiesFromPending(Protocol_1.Aki.Protocol.Nks.Proto_SceneInit)), IosAuditController.RegisterDataLayerChange(), l.CheckStreamingSourceProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.CheckStreaming");
                    l.LoadingPhase = 13, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 7, "加载场景:检测场景流送(开始)");
                    this.m6("IosAuditController.Load:CheckStreamingCompleted Start"), await this.CheckStreamingCompleted(ELoadingPhase_1.CHECK_STREAMING_END_PROGRESS - ELoadingPhase_1.CHECK_VOXEL_STREAMING_END_PROGRESS, ELoadingPhase_1.CHECK_STREAMING_END_PROGRESS);
                    this.m6("IosAuditController.Load:CheckStreamingCompleted End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 7, "加载场景:检测场景流送(完成)"), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1), ControllerHolder_1.ControllerHolder.WorldController.ManuallyResetStreamingPool(), Info_1.Info.IsPlayInEditor && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "kepm.wp.RecordActivateGridActor"), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.CHECK_STREAMING_END_PROGRESS);
                    l.LoadingPhase = 14, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.CheckStreaming"), l.StopIndependentStreaming(), l.CheckStreamingSourceProfiler.Stop();
                    {
                        l.CreateEntitiesProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.CreateEntity");
                        l.LoadingPhase = 15, CameraController_1.CameraController.ReturnLockOnCameraMode();
                        this.m6("IosAuditController.Load:CreateEntities Start"), ControllerHolder_1.ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1.Aki.Protocol.Nks.Proto_SceneInit), d && ModelManager_1.ModelManager.SeamlessTravelModel?.UseTreadmill && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 51, "[无缝加载]等待地板消失(开始)"), await ModelManager_1.ModelManager.SeamlessTravelModel.TransitionFloorUnloadedPromise.Promise, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SeamlessTravel", 51, "[无缝加载]等待地板消失(完成)"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载编队(开始)");
                        this.m6("IosAuditController.Load:LoadFormation Start"), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise;
                        this.m6("IosAuditController.Load:LoadFormation End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载编队(完成)"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 17, "加载场景:等待场景战斗实体加载(开始)"), await ModelManager_1.ModelManager.BulletModel.WaitSceneBulletOwnerInit()?.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 17, "加载场景:等待场景战斗实体加载(完成)"), l.CreateEntitiesProfiler.Stop();
                        this.m6("IosAuditController.Load:CreateEntities End"), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.CREATE_ENTITY_END_PROGRESS), cpp_1.FKuroPerfSightHelper.EndExtTag("Load.CreateEntity"), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.CheckRenderAssets"), l.WaitRenderAssetsProfiler.Restart();
                        let e = !0;
                        (e = Info_1.Info.IsPlayInEditor ? UE.KuroEditorUtilityLibrary.GetGConfigEditorSettings("/Script/KuroEditorUtility.KuroEditorUtilitySetting", "WaitHLODResInLoading") : e) ? await this.CheckRenderAssetsStreamingCompleted(l.BornLocation, "加载场景:"): (l.RenderAssetDone = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 42, "加载场景:编辑器跳过等待Streaming阶段，加速进入场景。你可以在UGS勾选发布模式来恢复等待。", ["DoWaitStreamingCompleted", e])), l.WaitRenderAssetsProfiler.Stop(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:修正主控玩家地面位置(开始)"), d ? (SeamlessTravelController_1.SeamlessTravelController.SetCurrentEntityAction(n), ModelManager_1.ModelManager.SeamlessTravelModel?.UseKeepKite && ModelManager_1.ModelManager.SeamlessTravelModel.SeamlessTravelKeepKite?.IsActive && ModelManager_1.ModelManager.SeamlessTravelModel.SeamlessTravelKeepKite?.UpdateKeepKite()) : this.FixBornLocation(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:修正主控玩家地面位置(完成)"), ControllerHolder_1.ControllerHolder.RoleTriggerController.UpdateTransform(), l.AttachStreamingSourcesToActor(ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined());
                        l.LoadingPhase = 16, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.CheckRenderAssets")
                    }
                    l.WorldDoneProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.WorldDone");
                    l.LoadingPhase = 17;
                    l.WorldDone = !0, ModelManager_1.ModelManager.CreatureModel.SetIsLoadingScene(!1), ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(!0, !0, !0, !0), LevelEventLockInputState_1.LevelEventLockInputState.Unlock(), InputDistributeController_1.InputDistributeController.RefreshInputTag(), GlobalData_1.GlobalData.BpEventManager.WorldDoneNotify.Broadcast(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:派发WorldDone事件通知"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldDone), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsWorldDone), await this.BXC(), RoleAudioController_1.RoleAudioController.SetUpdateAudioDynamicTrace(!0), l.PlayTravelMp4 || (this.m6("IosAuditController.Load:OpenBattleViewFromLoading Start"), l.OpenBattleViewProfiler.Restart(), ModelManager_1.ModelManager.SeamlessTravelModel?.IsSeamlessTravel || await BattleUiControl_1.BattleUiControl.OpenBattleViewFromLoading(), l.OpenBattleViewProfiler.Stop(); this.m6("IosAuditController.Load:OpenBattleViewFromLoading End")), d || (CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.ResetArmLengthAndRotation(Rotator_1.Rotator.ZeroRotator), CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.ResetInitialCameraRotation()), LoadingController_1.LoadingController.SetProgress(ELoadingPhase_1.WORLD_DONE_END_PROGRESS);
                    l.LoadingPhase = 18, cpp_1.FKuroPerfSightHelper.EndExtTag("Load.WorldDone"), l.WorldDoneProfiler.Stop();
                    {
                        ModelManager_1.ModelManager.GameModeModel.CloseLoadingProfiler.Restart(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Load.CloseLoading"), LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("GameModeControllerLoad"), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1);
                        l.LoadingPhase = 19, ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel ? (await SeamlessTravelController_1.SeamlessTravelController.EndSeamlessTravel(), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1)) : ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:关闭纯黑幕界面(开始)"), await LoadingController_1.LoadingController.GameModeCloseLoading(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7, "Loading"); ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !1; ModelManager_1.ModelManager.GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType.Black, ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:关闭纯黑幕界面(完成)")) : ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:等待CG结束(开始)"), await ModelManager_1.ModelManager.GameModeModel.VideoStartPromise.Promise; this.m6("IosAuditController.Load:OpenBattleViewFromLoading Start"), l.CloseLoadingPhaseOpenBattleViewProfiler.Restart(), ModelManager_1.ModelManager.SeamlessTravelModel?.IsSeamlessTravel || await BattleUiControl_1.BattleUiControl.OpenBattleViewFromLoading(), l.CloseLoadingPhaseOpenBattleViewProfiler.Stop(); this.m6("IosAuditController.Load:OpenBattleViewFromLoading End"); this.m6("IosAuditController.Load:CloseLoading Start"), await LoadingController_1.LoadingController.GameModeCloseLoading(); this.m6("IosAuditController.Load:CloseLoading End"); IosAuditController.SetTravelMp4(!1, void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:等待CG结束(完成)")) : ModelManager_1.ModelManager.GameModeModel.UseShowCenterText ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:关闭黑幕白字界面(开始)"), await LoadingController_1.LoadingController.GameModeCloseLoading(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7); ModelManager_1.ModelManager.GameModeModel.ShowCenterTextFlow = void 0; ModelManager_1.ModelManager.GameModeModel.UseShowCenterText = !1, ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:关闭黑幕白字界面(完成)")) : ModelManager_1.ModelManager.GameModeModel.PlayFlowPb ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 75, "加载场景:关闭剧情过渡界面(开始)"), await ModelManager_1.ModelManager.GameModeModel.PlayFlowEndPromise.Promise, await TeleportTransitionHelper_1.TeleportTransitionHelper.WaitPlayFlowFadeOut(ModelManager_1.ModelManager.GameModeModel.PlayFlowPb), await LoadingController_1.LoadingController.GameModeCloseLoading(); ModelManager_1.ModelManager.GameModeModel.PlayFlowPb = void 0, ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 75, "加载场景:关闭剧情过渡界面(完成)")) : ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 88, "加载场景:关闭特殊过渡界面(开始)"), await ControllerHolder_1.ControllerHolder.SpecialTransitionController.CloseSpecialTransitionLoading(), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!1); ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 88, "加载场景:关闭特殊过渡界面(完成)")) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:关闭Loading界面(开始)"); this.m6("IosAuditController.Load:CloseLoading Start"), await LoadingController_1.LoadingController.GameModeCloseLoading(); this.m6("IosAuditController.Load:CloseLoading End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:关闭Loading界面(完成)"));
                        l.LoadingPhase = 20, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:通知服务端加载完成（开始）");
                        this.m6("IosAuditController.Load:SceneLoadingFinishRequest Start"), await ControllerHolder_1.ControllerHolder.CreatureController.SceneLoadingFinishRequest(i.BKn);
                        this.m6("IosAuditController.Load:SceneLoadingFinishRequest End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:通知服务端加载完成（完成）");
                        var o = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.MapConfigId;
                        t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id;
                        a = Vector_1.Vector.Create(l.BornLocation);
                        ControllerHolder_1.ControllerHolder.UnopenedAreaController.OnCheckUnopenedArea(a, o, t) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:检测到处于未开放区域，请求传送"); a = Protocol_1.Aki.Protocol.ECs.create(), Net_1.Net.Call(22608, a, () =>
                        {})), ModelManager_1.ModelManager.GameModeModel.MapConfig.IgnoreWorldOrigin ? (WorldController_1.WorldController.SetEnableWorldOrigin(!0), WorldController_1.WorldController.EndWorldOriginInLoadingMode("JoinScene", Vector_1.Vector.ZeroVector), WorldController_1.WorldController.SetEnableWorldOrigin(!1)) : (WorldController_1.WorldController.SetEnableWorldOrigin(!0), WorldController_1.WorldController.EndWorldOriginInLoadingMode("JoinScene", ModelManager_1.ModelManager.GameModeModel.RoleLocation)), PerfSightController_1.PerfSightController.MarkLevelLoadCompleted();
                        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !0;
                        l.WorldDoneAndLoadingClosed = !0;
                        l.LoadingPhase = 1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldDoneAndCloseLoading), l.ResetPromise();
                        this.m6("IosAuditController.Load: End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载完成");
                        let e = "Unknown";
                        o = ModelManager_1.ModelManager.KuroSdkModel.GetBasicInfo();
                        t = (o && (e = o.ModelName), CloudGameManagerLauncher_1.CloudGameManagerLauncher.IsPreLaunch && (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 16, "CloudGame 进入游戏"), UE.KuroCloudGameWrapper.SendDataToPipeBinary("HotPatchEnterGame")), ModelManager_1.ModelManager.GameModeModel.CloseLoadingProfiler.Stop(), ModelManager_1.ModelManager.GameModeModel.LoadWorldProfiler.Stop(); this.PrintLoadDetail(l.BornLocation ?? new UE.VectorDouble),
                        {
                            ...new LogReportDefine_1.PlayerCommonLogData,
                            event_id: "3",
                            i_inst_id: ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id.toString(),
                            i_cost_time: ModelManager_1.ModelManager.GameModeModel.LoadWorldProfiler.Time.toString(),
                            s_device_type: e
                        });
                        LogReportController_1.LogReportController.LogReport(t), cpp_1.FKuroPerfSightHelper.EndExtTag("Load.CloseLoading"), cpp_1.FKuroPerfSightHelper.EndExtTag("Load")
                    }
                    return !(ModelManager_1.ModelManager.GameModeModel.ForceClientTravel = !1)
                });
                TaskSystem_1.TaskSystem.AddTask(e), await TaskSystem_1.TaskSystem.Run()
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:出生点旋转无效");
        else Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:出生点坐标无效")
    }
    static m6(e)
    {
        e = Stats_1.Stat.CreateNoFlameGraph(e);
        e.Start(), e.Stop()
    }
    static RegisterDataLayerChange()
    {
        var e;
        ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition && ((e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.DataLayerSubsystem.StaticClass())) ? (ModelManager_1.ModelManager.GameModeModel.HasDataLayer(WorldDefine_1.SpecificVolumeDatalayer1.toString()) || RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(WorldDefine_1.SpecificVolumeDatalayer1.toString(), !1), ModelManager_1.ModelManager.GameModeModel.HasDataLayer(WorldDefine_1.SpecificVolumeDatalayer2.toString()) || RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(WorldDefine_1.SpecificVolumeDatalayer2.toString(), !1), e.OnGlobalDataLayerActivationStateChanged.Add(this.tJd), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 71, "注册DataLayer变化监听")) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 71, "注册DataLayer变化监听失败", ["DatalayerSubSystem", e]))
    }
    static PrintWorldPartitionDebugInfo(e, o, t, a, r)
    {
        e ? (UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass()) || Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 71, "WorldPartitionSubsystem不存在"), e.LogStreamingStuckInfo2(o, t, a, r)) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 71, "WorldPartitionStreamingSourceComponent不存在")
    }
    static SwitchDataLayer(e, o, t, a, r, i, l)
    {
        IosAuditController.AwaitSwitchDataLayer(e, o, t, a, r, i, l)
    }
    static InterruptDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:打断DataLayer切换(InterruptDataLayerSwitch)"), ModelManager_1.ModelManager.GameModeModel?.SwitchDataLayerContext.AbortDataLayerSwitch()
    }
    static async AwaitSwitchDataLayer(e, o, t, a, r, i, l)
    {
        (ModelManager_1.ModelManager.TeleportModel?.IsTeleport || ModelManager_1.ModelManager.GameModeModel?.Loading) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("IosAudit", 40, "切换DataLayer时正在传送/加载中，会被TaskSystem按序延后处理"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:请求切换DataLayer", ["卸载", e?.join(",") ?? ""], ["加载", o?.join(",") ?? ""], ["sequencePath", a ?? ""]);
        e = IosAuditController.yGy(e, o, t, a, r, i, l);
        TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run(), await e.Promise
    }
    static yGy(e, o, t, a, r, i, l)
    {
        let n;
        return n = StringUtils_1.StringUtils.IsBlank(i) && StringUtils_1.StringUtils.IsBlank(l) ? StringUtils_1.StringUtils.IsBlank(a) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:选择普通切换模式"), () => IosAuditController.SGy(e, o, t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:选择序列切换模式"), () => IosAuditController.MGy(e, o, a, t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:选择材质过渡切换模式"), () => IosAuditController.EGy(e, o, t, a, r, i, l)), new AsyncTask_1.AsyncTask("SwitchDataLayer", async () => (await n(), !0), void 0, void 0, new TaskBase_1.TaskInterruptOptions(TaskBase_1.ETaskPriority.Normal, !0, IosAuditController.IGy))
    }
    static TGy()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:准备切换DataLayer", ["InstId", ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.Id ?? 0]), ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.Id || Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 40, "切换DataLayer:InstId为0或空", ["InstId", ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.Id]);
        var e = ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerContext;
        e.ResetDataLayerSwitchAbort(), e.BeginDataLayerSwitch(ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.Id ?? 0)
    }
    static RGy(e, o, t)
    {
        return !!ModelManager_1.ModelManager.AutoRunModel?.IsInLogicTreeGmMode() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("IosAudit", 40, "切换DataLayer:遇到不应执行切换DataLayer的情况，使用伪切换DataLayer替代"); this.CKs(e, o, ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerContext.CurrentSwitchInstId, t), !0)
    }
    static async SGy(e, o, t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:执行普通切换Task");
        var a = ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerContext;
        a.DataLayerStreaming ? (Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 30, "当前正在切换DataLayer"), t?.(!1)) : (this.TGy(); this.RGy(e, o, t) || (await this.wGy(e, o), IosAuditController.wfr(a.CurrentSwitchInstId), a.FinishDataLayerSwitch(), t?.(!0)))
    }
    static async MGy(r, i, l, e)
    {
        var o;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:执行序列切换Task", ["sequencePath", l]);
        this.TGy();
        this.RGy(r, i, e) || (o = ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerContext, await new Promise(e =>
        {
            var o = new DataLayerTransitionTask_1.DataLayersTransitionTask;
            o.ToActivateDataLayerNames = new Set;
            for (const t of i) o.ToActivateDataLayerNames.add(new UE.FName(t));
            o.ToDeactivateDataLayerNames = new Set;
            for (const a of r) o.ToDeactivateDataLayerNames.add(new UE.FName(a));
            o.SeqPath = l;
            o.IsServerControlledDataLayer = !0;
            o.ShouldWaitDataLayersActivateFinish = !1;
            o.ShouldWaitDataLayersDeactivateFinish = !0;
            o.ShouldConsiderVoxelDuringWaitDataLayersDeactivateFinish = !0;
            o.WaitDataLayerStreamingRadius = ResourceSystem_1.STREAMING_SOURCE_RADIUS;
            o.ShouldCheckRenderAssets = !0;
            o.ShouldClearCustomCullFlag = !0;
            o.ShouldEmitFixBornLocation = !0;
            o.ShouldAbortOnPlayerDrift = !0;
            o.DriftAbortDistanceSquare = RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE;
            o.TaskFinishCallback = () =>
            {
                e()
            };
            o.AbortSignal = new DataLayerSwitchAbortSignal_1.DataLayerSwitchAbortSignal, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:序列切换transitionTask启动"), o.StartTask()
        }), IosAuditController.wfr(o.CurrentSwitchInstId), o.FinishDataLayerSwitch(), e?.(!0))
    }
    static async EGy(r, i, e, l, n, _, d)
    {
        var o;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:执行材质过渡切换Task", ["MatPathForActivating", _ ?? ""], ["MatPathForDeactivating", d ?? ""]);
        this.TGy();
        this.RGy(r, i, e) || (o = ModelManager_1.ModelManager.GameModeModel.SwitchDataLayerContext, await new Promise(e =>
        {
            var o = new DataLayerTransitionTask_1.DataLayersTransitionTask;
            o.ToActivateDataLayerNames = new Set;
            for (const t of i) o.ToActivateDataLayerNames.add(new UE.FName(t));
            o.ToDeactivateDataLayerNames = new Set;
            for (const a of r) o.ToDeactivateDataLayerNames.add(new UE.FName(a));
            o.MatPathForActivating = _;
            o.MatPathForDeactivating = d;
            o.SeqMarkBeforeModifyMat = n;
            o.SeqPath = l;
            o.IsServerControlledDataLayer = !0;
            o.ShouldWaitDataLayersActivateFinish = !0;
            o.TaskFinishCallback = () =>
            {
                e()
            };
            o.AbortSignal = new DataLayerSwitchAbortSignal_1.DataLayerSwitchAbortSignal, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:材质过渡切换transitionTask启动"), o.StartTask()
        }), IosAuditController.wfr(o.CurrentSwitchInstId), o.FinishDataLayerSwitch(), e?.(!0))
    }
    static async wGy(t, a; e = !0; r = !0)
    {
        const i = ModelManager_1.ModelManager.GameModeModel;
        l = i.SwitchDataLayerContext;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:(开始)", ["卸载的DataLayer", t?.join()], ["加载的DataLayer", a?.join()]), l.InitDataLayerStreamingData(), ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("SwitchDataLayerInternal"), e && LoadModeManager_1.LoadModeManager.SetLoadModeByReason("Loading", "SwitchDataLayer");
        let o = !1;
        const n = () =>
        {
            o || (o = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:清理切换脚手架(LoadMode/LoadMapHandle)"), e && LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("SwitchDataLayer"), ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("SwitchDataLayerInternal"))
        };
        _ = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        await (new StepSequence_1.StepSequence).AddStep(() =>
        {
            if ((t?.length || a?.length) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelEnvChange, 1), t?.length)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:卸载DataLayer(开始)");
                for (const e of t) IosAuditController.Ufr(e);
                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:卸载DataLayer(完成)")
            }
            if (a?.length)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:加载DataLayer(开始)");
                for (const o of a) IosAuditController.Afr(o);
                Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:加载DataLayer(完成)")
            }
            r && (i.RenderAssetDone = !1)
        }).AddStep(async () =>
        {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:检测场景流送(开始)"); this.m6("IosAuditController.SwitchDataLayer:CheckStreaming Start"), _)
            {
                const o = _.ActorLocationProxy;
                await this.Pfr(l.DataLayerChangeVoxelPromise, l.DataLayerChangeStreamingPromise, () =>
                {
                    _.ActorLocationProxy.Subtraction(o; this.jRc);
                    var e = l.DataLayerSwitchAborted || this.jRc.SizeSquared() > RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE;
                    return Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "切换DataLayer:检测场景流送是否提前结束", ["提前结束", e], ["距离变动";
this.jRc.Size()], ["强制打断", l.DataLayerSwitchAborted]), e
                });
                this.m6("IosAuditController.SwitchDataLayer:CheckStreaming End"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:检测场景流送(完成)"), n()
            }
        }).AddStep(() =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:步骤-创建待生成实体"), ControllerHolder_1.ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1.Aki.Protocol.Nks.Proto_Normal)
        }).AddStep(async () =>
        {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:步骤-等待渲染资源流送完成"), r && _)
            {
                const o = _.ActorLocationProxy;
                await this.CheckRenderAssetsStreamingCompleted(_.ActorLocation, "切换DataLayer", () =>
                {
                    _.ActorLocationProxy.Subtraction(o; this.jRc);
                    var e = l.DataLayerSwitchAborted || this.jRc.SizeSquared() > RENDER_ASSET_ABORT_CHECK_DISTANCE_SQUARE;
                    return Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "切换DataLayer:检测渲染资源流送是否提前结束", ["提前结束", e], ["距离变动";
this.jRc.Size()], ["强制打断", l.DataLayerSwitchAborted]), e
                })
            }
        }).AddStep(() =>
        {
            r && _ && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation), l.ClearDataLayerStreamingData(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "切换DataLayer:(完成)")
        }).SetOnAbort(() =>
        {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "切换DataLayer:被打断，强制收到终态", ["卸载的DataLayer", t?.join()], ["加载的DataLayer", a?.join()]), t?.length)
                for (const e of t) IosAuditController.Ufr(e);
            if (a?.length)
                for (const o of a) IosAuditController.Afr(o);
            l.ClearDataLayerStreamingData()
        }).SetFinally(n).Run(new DataLayerSwitchAbortSignal_1.DataLayerSwitchAbortSignal)
    }
    static CKs(e, o, t, a)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "伪切换DataLayer:(开始)", ["卸载的DataLayer", e?.join()], ["加载的DataLayer", o?.join()]), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "伪切换DataLayer:更新缓存的DataLayer变更信息"), ModelManager_1.ModelManager.AutoRunModel?.UpdateCachedDataLayerInfo(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "伪切换DataLayer:通知服务器切换完成"), IosAuditController.wfr(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 30, "伪切换DataLayer:(完成)"), ModelManager_1.ModelManager.GameModeModel?.SwitchDataLayerContext.FinishDataLayerSwitch(), a?.(!0)
    }
    static IsInInstance()
    {
        return ModelManager_1.ModelManager.GameModeModel.InstanceType >= Protocol_1.Aki.Protocol.i4s.Proto_NormalInstance
    }
    static CanLoadEntity()
    {
        var e = ModelManager_1.ModelManager.GameModeModel;
        return e.WorldDone && !e.IsTeleport && !e.ChangeModeState
    }
    static InitAllPlayerStarts()
    {
        var e = (0, puerts_1.$ref)(UE.NewArray(UE.Actor));
        o = (UE.GameplayStatics.GetAllActorsOfClass(GlobalData_1.GlobalData.World, UE.PlayerStart.StaticClass(), e), ModelManager_1.ModelManager.GameModeModel.ClearPlayerStart(), (0, puerts_1.$unref)(e));
        if (0 < o.Num())
            for (let e = 0; e < o.Num();
                ++e) ModelManager_1.ModelManager.GameModeModel.AddPlayerStart(o.Get(e))
    }
    static PrintLoadDetail(e)
    {
        var o, t, a, r;
        i = ModelManager_1.ModelManager.GameModeModel.LoadWorldProfiler;
        l = (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "加载详情", ["MapPath", ModelManager_1.ModelManager.GameModeModel.MapPath], ["耗时", i.ToString()]), ModelManager_1.ModelManager.PreloadModel.ResourcesLoadTime);
        if (l.sort((e, o) => o[1] - e[1]), UE.KuroStaticLibrary.IsWithEditor() && (i = UE.KuroStaticLibrary.GetPIEStartTimeInSeconds(); r = UE.KuroStaticLibrary.GetPlatformTimeInSeconds(); o = (a = (e, o) =>
            {
                var t;
                a = e.indexOf(o);
                return -1 !== a ? (t = e.indexOf(" ", a + o.length), e.substring(a + o.length, -1 === t ? e.length : t)) : ""
            })(t = UE.KismetSystemLibrary.GetCommandLine(), "-KuroPipelineTag="); t = (a = a(t, "-KuroTsSilentLoginTestFile=").replace(/\//g, "\\").split("\\"))[a.length - 1]; a = {
                Version: BaseConfigController_1.BaseConfigController.GetVersionString(),
                LoadingTime: r - i,
                MapPath: ModelManager_1.ModelManager.GameModeModel.MapPath,
                BornLocation: e.ToString(),
                TestName: t,
                PipelineTag: o
            }; r = JSON.stringify(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 77, "UE_TraceProfile_Event", ["value", r]), cpp_1.FThinkingAnalyticsForPuerts.Track("UE_TraceProfile_Event", r, GAME_MODE_CTRL_THINKING_INDEX) ? TimerSystem_1.TimerSystem.Next(() =>
            {
                cpp_1.FThinkingAnalyticsForPuerts.Flush(GAME_MODE_CTRL_THINKING_INDEX)
            }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("IosAudit", 77, "TraceProfile report fail")), ModelManager_1.ModelManager.PreloadModel.LoadAssetOneByOneState)
        {
            for (let o = 0; o < GameModeController_1.TOP_CONSUMING_COUNT && !(o >= l.length);
                ++o)
            {
                var n = l[o];
                let e = "";
                var _ = n[1];
                e = _ < ONE_SECOND ? _ + " ms" : _ / ONE_SECOND + " s", Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "资源耗时Top20", ["耗时", e], ["资源路径", n[0]])
            }
            ModelManager_1.ModelManager.PreloadModel.ClearResourcesLoadTime()
        }
    }
    static SetTimeDilation(e; t = 0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 55, "时停:调用假时停", ["timeDilation", e], ["timeDilationType", t]);
        var a = ModelManager_1.ModelManager.GameModeModel.TimeDilationMap;
        if (1 === e ? a.delete(t) : a.set(t, e), ModelManager_1.ModelManager.GameModeModel.ForceDisableGamePaused) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "时停:由于在传送过程中，不执行假时停，只保存", ["timeDilation", e], ["timeDilationType", t]);
        else
        {
            let e = 1;
            o = 1;
            for (var [r, i] of a) e *= i;
            0 == (r & GameModeModel_1.PAUSE_TYPE) && (o *= i);
            e < MathUtils_1.MathUtils.SmallNumber && (e = 0), o < MathUtils_1.MathUtils.SmallNumber && (o = 0);
            0 == (t & GameModeModel_1.PAUSE_TYPE) && (Time_1.Time.OriginTimeDilation = o), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 55, "时停:假时停计算后的值", ["finalDilation", e], ["finalDilationWithoutPause", o], ["Time.OriginTimeDilation", Time_1.Time.OriginTimeDilation]), TickSystem_1.TickSystem.IsSetPaused && !TickSystem_1.TickSystem.IsPaused ? ModelManager_1.ModelManager.GameModeModel.SetCacheTimeDilationValue(e) : this.hTm(e)
        }
    }
    static hTm(e)
    {
        ModelManager_1.ModelManager.GameModeModel.ClearCacheTimeDilationValue(), Time_1.Time.SetTimeDilation(e), ControllerHolder_1.ControllerHolder.TimeOfDayController.ChangeTimeScale(e), ControllerHolder_1.ControllerHolder.CharacterController.SetTimeDilation(e), ControllerHolder_1.ControllerHolder.FormationDataController.SetTimeDilation(e), ControllerHolder_1.ControllerHolder.BulletController.SetTimeDilation(e), CameraController_1.CameraController.SetTimeDilation(e), ControllerHolder_1.ControllerHolder.ComponentForceTickController.SetTimeDilation(e);
        EffectEnvironment_1.EffectEnvironment.GlobalTimeScale = e;
        var o = Protocol_1.Aki.Protocol.GCs.create();
        o.dKn = e, Net_1.Net.Send(23351, o);
        0 === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PauseGame, 1);
        1 === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PauseGame, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TriggerUiTimeDilation)
    }
    static FixBornLocation(e = void 0)
    {
        var o;
        Global_1.Global.BaseCharacter && !(Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity.GetComponent(251))?.IsOnVehicle && (e ? Global_1.Global.BaseCharacter.CharacterActorComponent.TeleportAndFindStandLocation(e) : Global_1.Global.BaseCharacter.CharacterActorComponent.FixBornLocation("主控玩家.修正地面", !0), Global_1.Global.BaseCharacter.KuroSetMovementMode(
        {
            Mode: 1,
            Context: "[IosAuditController.FixBornLocation]"
        }), (o = (e = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity).GetComponent(195)) && o.MainAnimInstance?.SyncAnimStates(void 0); e.GetComponent(196)?.StopAllAddMove(); e.GetComponent(193)?.ResetCharState())
    }
    static LoadDataLayers(e)
    {
        let o = UE.KuroStaticLibrary.IsLowMemoryDevice();
        var t, a;
        if (2 === Info_1.Info.PlatformType && (a = (t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.PhysicalGBRam) <= 6; o = o || a, Log_1.Log.CheckInfo()) && Log_1.Log.Info("IosAudit", 95, "判断Android低内存", ["PhysicalMemory", a], ["totalMemoryGB", t]), RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState("DatalayerRuntime_HideInLowMemDevice", !o), e?.bRs)
        {
            var r = [...ModelManager_1.ModelManager.GameModeModel.GetAllDataLayers()];
            for (const n of e.bRs)
            {
                var i;
                l = DataLayerConfigById_1.configDataLayerConfigById.GetConfig(n);
                l ? (l = l.DataLayer, ModelManager_1.ModelManager.GameModeModel.HasDataLayer(l) ? 0 <= (i = r.indexOf(l)) && r.splice(i, 1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:加载DataLayer", ["DataLayer", l]), IosAuditController.Afr(l))) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "加载场景:加载DataLayer失败,不存在的配置Id", ["DataLayerId:", n])
            }
            for (const _ of r) IosAuditController.Ufr(_)
        }
    }
    static Afr(e)
    {
        ModelManager_1.ModelManager.GameModeModel.AddDataLayer(e), RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e, !0)
    }
    static Ufr(e)
    {
        ModelManager_1.ModelManager.GameModeModel.RemoveDataLayer(e), RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e, !1)
    }
    static wfr(e)
    {
        var o = Protocol_1.Aki.Protocol.lms.create();
        o.r6n = e, Net_1.Net.Call(27553, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27963)
        })
    }
    static ApplyMaterialParameterCollection(e)
    {
        ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.clear();
        for (const t of Object.keys(e))
        {
            var o = e[t];
            o = AreaMpcById_1.configAreaMpcById.GetConfig(o).MpcData;
            o && "None" !== o && "Empty" !== o ? ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.set(o, !1) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 30, "加载场景: 未配置对应区域的MPCData", ["AreaId", t], ["MpcData", o])
        }
        if (0 === ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.size) ModelManager_1.ModelManager.GameModeModel.ApplyMaterialParameterCollectionPromise.SetResult(!0);
        else
            for (const a of ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.keys()) ResourceSystem_1.ResourceSystem.LoadAsync(a, UE.ItemMaterialControllerMPCData_C; e =>
            {
                e?.IsValid() ? ModelManager_1.ModelManager.RenderModuleModel.UpdateItemMaterialParameterCollection(e) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 30, "加载场景: MPCData无效"), ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.set(a, !0), IosAuditController.Bfr()
            })
    }
    static Bfr()
    {
        let e = !0;
        for (const o of ModelManager_1.ModelManager.GameModeModel.MaterialParameterCollectionMap.values()) e = o && e;
        e && ModelManager_1.ModelManager.GameModeModel.ApplyMaterialParameterCollectionPromise.SetResult(!0)
    }
    static async SwitchStreamingSource(e, o, t, a)
    {
        if (e)
            if (ModelManager_1.ModelManager.GameModeModel?.AttachStreamingSourcesToActor(e))
            {
                if (o) try
                {
                    t && MovementLockController_1.MovementLockController.Lock(1);
                    var r = new CustomPromise_1.CustomPromise;
                    i = new CustomPromise_1.CustomPromise;
                    await this.Pfr(r, i), t && MovementLockController_1.MovementLockController.Unlock()
                }
                catch (e)
                {
                    e instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("IosAudit", 62, "SwitchStreamingSource：等待流送源流送，发生异常", e), t && MovementLockController_1.MovementLockController.Unlock()
                }
                a && MovementLockController_1.MovementLockController.Lock(a)
            }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 62, "SwitchStreamingSource：AttachStreamingSourcesToActor异常");
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 62, "SwitchStreamingSource：Actor为空")
    }
    static async Pfr(e, o, t)
    {
        var a;
        r = ModelManager_1.ModelManager.GameModeModel;
        TimerSystem_1.TimerSystem.Has(r.CheckStreamingCompletedTimerId) ? Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 30, "[CheckWorldPartitionStreamingCompleted] 重复检查场景流送", ["地图Id", r.MapConfig.MapId], ["副本Id", r.InstanceDungeon.Id]) : r.UseWorldPartition && (a = ModelManager_1.ModelManager.GameModeModel.VoxelStreamingSource.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()); r.CheckStreamingCompletedTimerId = this.ZQs(a, e, void 0, void 0, !1, t), await e.Promise, TimerSystem_1.TimerSystem.Remove(r.CheckStreamingCompletedTimerId); a = ModelManager_1.ModelManager.GameModeModel.StreamingSource.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()); r.CheckStreamingCompletedTimerId = this.ZQs(a, o, void 0, void 0, !1, t), await o.Promise, TimerSystem_1.TimerSystem.Remove(r.CheckStreamingCompletedTimerId); r.CheckStreamingCompletedTimerId = void 0)
    }
    static ZQs(a, r, i, l; n = !1, _)
    {
        var e = a.TargetGrids;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "[CheckTargetStreamingCompleted] 检测参数", ["dataLayers", void 0 !== i && 0 < i.Num() ? i.Get(0).toString() : void 0], ["targetGrids", void 0 !== e && 0 < e.Num() ? e.Get(0).toString() : void 0]);
        let d = !1;
        s = 0;
        const g = TimerSystem_1.TimerSystem.Forever(() =>
        {
            function e(e = !1)
            {
                (s += ResourceSystem_1.CHECK_STREAMING_INTERVAL) >= exports.LOG_STREAMING_STUCK_INTERVAL && (IosAuditController.PrintWorldPartitionDebugInfo(a, i, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, e); s = 0)
            }
            if (_?.()) Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "检查加载场景提前结束");
            else
            {
                if (!d)
                {
                    var o;
                    t = a.IsStreamingCompletedForLayers2(i, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, !0, cellProgress, !1);
                    if (l && (o = (0, puerts_1.$unref)(cellProgress), l(o)), !t) return void e(d);
                    (d = n) && Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 61, "加载场景:检测场景物理体(开始)")
                }
                if (d)
                {
                    if (!a.IsStreamingCompletedForLayers2(i, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, !1, cellProgress, !0)) return void e(d);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 61, "加载场景:检测场景物理体(结束)")
                }
            }
            TimerSystem_1.TimerSystem.Remove(g);
            r.SetResult(!0)
        }, ResourceSystem_1.CHECK_STREAMING_INTERVAL);
        return g
    }
    static InitStreamingSources()
    {
        var e = ModelManager_1.ModelManager.GameModeModel;
        GlobalData_1.GlobalData.World.GetWorld().K2_GetWorldSettings().bEnableWorldPartition && e.BornLocation && e.InitStreamingSources()
    }
    static async CheckVoxelStreamingCompleted(o, t)
    {
        var e, a;
        r = ModelManager_1.ModelManager.GameModeModel;
        GlobalData_1.GlobalData.World.GetWorld().K2_GetWorldSettings().bEnableWorldPartition ? (r.UseWorldPartition = !0, (e = r.BornLocation) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "[SoloGameMode.CheckVoxelStreamingCompleted] 玩家出生点。", ["Location", e]), (e = ModelManager_1.ModelManager.GameModeModel.VoxelStreamingSource.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass())).EnableStreamingSource(); a = r.VoxelStreamingCompleted; r.CheckStreamingCompletedTimerId = this.ZQs(e, a, void 0; e =>
        {
            LoadingController_1.LoadingController.AddProgress(Math.min(e * o, o), t)
        }), await a.Promise; r.CheckStreamingCompletedTimerId = void 0) : Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "[SoloGameMode.CheckVoxelStreamingCompleted] 无法找到出生点。", ["地图Id", r.MapConfig.MapId], ["副本Id", r.InstanceDungeon.Id])) : (r.UseWorldPartition = !1, r.VoxelStreamingCompleted.SetResult(!0), LoadingController_1.LoadingController.AddProgress(o, t))
    }
    static AppendAllBaseDatalayers(e)
    {
        for (const o of WorldDefine_1.allBaseDataLayers) e.Add(o)
    }
    static async CheckStreamingCompleted(t, a)
    {
        var e = ModelManager_1.ModelManager.GameModeModel;
        if (ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo?.ResetInfo(), e.UseWorldPartition)
        {
            var r = e.BornLocation;
            if (r)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 7, "[SoloGameMode.CheckStreamingCompleted] 玩家出生点。", ["Location", r]);
                var i = ModelManager_1.ModelManager.GameModeModel.StreamingSource.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
                l = (i.EnableStreamingSource(), UE.NewArray(UE.BuiltinName));
                let o = ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(r, !0, !0);
                if (o) l.Add(o);
                else
                {
                    let e = !0;
                    if (Info_1.Info.IsPlayInEditor && (e = UE.KuroEditorUtilityLibrary.GetGConfigEditorSettings("/Script/KuroEditorUtility.KuroEditorUtilitySetting", "WaitHLODResInLoading")), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 42, "Wait HLOD data layers in loading", ["DoWaitHLODDataLayers", e]), e)
                        for (const n of WorldDefine_1.dataLayerRuntimeHLOD)(o = FNameUtil_1.FNameUtil.GetDynamicFName(n)) && l.Add(o)
                }
                this.AppendAllBaseDatalayers(l);
                r = e.StreamingCompleted;
                e.CheckStreamingCompletedTimerId = this.ZQs(i, r, l; e =>
                {
                    LoadingController_1.LoadingController.AddProgress(Math.min(e * t, t), a)
                }, !0), await r.Promise;
                e.CheckStreamingCompletedTimerId = void 0
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("IosAudit", 3, "[SoloGameMode.CheckStreamingCompleted] 无法找到出生点。", ["地图Id", e.MapConfig.MapId], ["副本Id", e.InstanceDungeon.Id])
        }
        else LoadingController_1.LoadingController.AddProgress(t, a), e.StreamingCompleted.SetResult(!0)
    }
    static AddOrRemoveRenderAssetsQueryViewInfo(e, o)
    {
        var t;
        GlobalData_1.GlobalData.World.GetWorld().K2_GetWorldSettings().bEnableWorldPartition && (e ? (t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass()))?.IsValid() && t.D_AddOrRemoveRenderAssetsQueryViewInfo(e, o) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "viewOrigin参数无效", ["坐标", e]))
    }
    static Kta(e, o, t)
    {
        var a = ModelManager_1.ModelManager.GameModeModel;
        a.CheckRenderAssetsStreamingCompletedTimerId?.Valid() && (TimerSystem_1.TimerSystem.Remove(a.CheckRenderAssetsStreamingCompletedTimerId); a.CheckRenderAssetsStreamingCompletedTimerId = void 0; e = e || UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass()); o = o || new UE.WorldPartitionStreamingQuerySource, e.IsRenderAssetsStreamingCompleted(o, !1, !1, !0), t) && Log_1.Log.CheckError() && Log_1.Log.Error("World", 61, "检查渲染资源(异常结束)", ["是否超时:", !1])
    }
    static async CheckRenderAssetsStreamingCompleted(o, t, a)
    {
        const r = ModelManager_1.ModelManager.GameModeModel;
        if (!GlobalData_1.GlobalData.World.GetWorld().K2_GetWorldSettings().bEnableWorldPartition) return r.RenderAssetDone = !0;
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "viewOrigin参数无效", ["Reason", t], ["坐标", o]), !1;
        const i = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass());
        l = (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "检查渲染资源(开始)", ["Reason", t], ["坐标", o]), new UE.WorldPartitionStreamingQuerySource(o.op_ToVector(), ResourceSystem_1.RENDER_ASSETS_RADIUS, !1, !1, void 0, !1, !0, void 0));
        n = (this.Kta(i, l, !0), r.CheckRenderAssetsTimeoutId?.Valid() && (TimerSystem_1.TimerSystem.Remove(r.CheckRenderAssetsTimeoutId); r.CheckRenderAssetsTimeoutId = void 0), new GameModePromise_1.GameModePromise);
        let _ = !1;
        return GlobalData_1.GlobalData.IsPlayInEditor || (r.CheckRenderAssetsTimeoutId = TimerSystem_1.TimerSystem.Delay(() =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "检查渲染资源(完成)", ["Reason", t], ["是否超时:", !0], ["坐标", o], ["画质", GameSettingsDeviceRender_1.GameSettingsDeviceRender.GameQualitySettingLevel], ["相机位置", CameraController_1.CameraController.MainModel.CameraLocation.ToString()], ["相机旋转", CameraController_1.CameraController.MainModel.CameraRotator.ToString()]);
            this.Kta(i, l);
            r.RenderAssetDone = !0;
            n.SetResult(!0);
            this.AddOrRemoveRenderAssetsQueryViewInfo(o, 0)
        }, ResourceSystem_1.RENDER_ASSETS_TIMEOUT, void 0, "IosAuditController.CheckRenderAssetsStreamingCompleted", !1));
        r.CheckRenderAssetsStreamingCompletedTimerId = TimerSystem_1.TimerSystem.Forever(() =>
        {
            if (a?.()) Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "检查渲染资源提前结束");
            else
            {
                var e = i.IsRenderAssetsStreamingCompleted(l, _, !1, !1);
                if (_ = !0, !e) return
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "检查渲染资源(完成)", ["Reason", t], ["是否超时:", !1]), r.CheckRenderAssetsTimeoutId?.Valid() && (TimerSystem_1.TimerSystem.Remove(r.CheckRenderAssetsTimeoutId); r.CheckRenderAssetsTimeoutId = void 0), TimerSystem_1.TimerSystem.Remove(r.CheckRenderAssetsStreamingCompletedTimerId);
            r.CheckRenderAssetsStreamingCompletedTimerId = void 0;
            r.RenderAssetDone = !0;
            n.SetResult(!0);
            this.AddOrRemoveRenderAssetsQueryViewInfo(o, 0)
        }, ResourceSystem_1.CHECK_RENDERASSETS_INTERVAL), n.Promise
    }
    static CheckPreload(o, t)
    {
        PreloadControllerNew_1.PreloadControllerNew.DoPreload(e =>
        {
            o?.(e)
        }).then(e =>
        {
            ModelManager_1.ModelManager.GameModeModel.PreloadPromise.SetResult(e), t?.(e)
        })
    }
    static async OpenLoading()
    {
        var e = new GameModePromise_1.GameModePromise;
        o = ModelManager_1.ModelManager.GameModeModel;
        if (o)
            if (ModelManager_1.ModelManager.SeamlessTravelModel.IsSeamlessTravel) ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0);
        e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0);
        else if (ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:播放CG(开始)"), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(19, 5, void 0, ModelManager_1.ModelManager.GameModeModel.TravelMp4Path, () =>
        {
            var e = Protocol_1.Aki.Protocol.D$_.create();
            e.x$_ = ModelManager_1.ModelManager.GameModeModel.TravelMp4Path ?? "", Net_1.Net.Call(21234, e; e =>
            {
                e && e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 46, "播放CG完成请求失败", ["ErrorCode", e.Cvs]), ModelManager_1.ModelManager.GameModeModel.VideoStartPromise.SetResult(!0)
            })
        }, !1), o.OpenLoadingEnd.SetResult(!0), BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:播放CG(完成)");
        e.SetResult(!0);
        else
        {
            if (ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:打开纯黑幕界面(开始)"), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Loading", 1, ModelManager_1.ModelManager.GameModeModel.BlackScreenColor, !1, !1, void 0, !0), BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:打开纯黑幕界面(完成)");
            else if (ModelManager_1.ModelManager.GameModeModel.UseShowCenterText) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:打开黑幕白字界面(开始)"), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0), await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionCenterText(ModelManager_1.ModelManager.GameModeModel.ShowCenterTextFlow), BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 46, "加载场景:打开黑幕白字界面(完成)");
            else
            {
                var t = ModelManager_1.ModelManager.GameModeModel.SpecialTransitionPb;
                if (t) Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 88, "加载场景:打开特殊过渡界面(开始)"), await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionSpecial(t, "IosAuditProcedure"), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 88, "加载场景:打开特殊过渡界面(完成)"), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0);
                else
                {
                    t = ModelManager_1.ModelManager.GameModeModel.PlayFlowPb;
                    if (t)
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 75, "加载场景:打开剧情过渡界面(开始)"), ModelManager_1.ModelManager.LoadingModel.SetIsLoading(!0);
                        const a = ModelManager_1.ModelManager.GameModeModel.PlayFlowEndPromise;
                        await TeleportTransitionHelper_1.TeleportTransitionHelper.PlayTransitionWithPlayFlow(t, () =>
                        {
                            a?.SetResult(!0)
                        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 75, "加载场景:打开剧情过渡界面(完成)")
                    }
                    else Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:打开Loading界面(开始)"), await LoadingController_1.LoadingController.GameModeOpenLoading(), Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 3, "加载场景:打开Loading界面(完成)")
                }
            }
            e.SetResult(!0), o.OpenLoadingEnd.SetResult(!0)
        }
        else e.SetResult(!0);
        return e.Promise
    }
    static SetTravelMp4(e, o)
    {
        e && !o || (ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = e; ModelManager_1.ModelManager.GameModeModel.TravelMp4Path = o)
    }
    static UpdateStreamingQualityLevel()
    {
        var e, o, t;
        GlobalData_1.GlobalData.World.GetWorld().K2_GetWorldSettings()?.bEnableWorldPartition ? (o = "wp.Runtime.ModifyQualityLevelStreamingValue " + (0 === (e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetCurrentDeviceRenderFeature()?.StreamLevel ?? 0) ? .8 : 1); t = "wp.Runtime.CurStreamingQualityLevel " + e, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, o), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "UpdateStreamingQualityLevel", ["bEnableWorldPartition", !0], ["modifyQualityLevelStreamingValue", o], ["curStreamingQualityLevel", t], ["streamLevel", e])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 3, "UpdateStreamingQualityLevel", ["bEnableWorldPartition", !1], ["streamLevel", GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetCurrentDeviceRenderFeature()?.StreamLevel])
    }
    static xpr(t, e, a)
    {
        t?.length ? ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Object, (e, o) =>
        {
            e?.IsValid() ? (this.Mfe.AddCommonAsset(e), a?.(!0, t, e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[IosAudit][预加载] 预加载资源失败", ["Path", o]), a?.(!1, t, void 0), Info_1.Info.IsBuildShipping || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(386)).SetTitle("[IosAudit][预加载] 预加载资源失败"); e.TextArgs = ["" + o], ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e)))
        }, e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] path路径为空"), a?.(!1, t, void 0))
    }
}
exports.IosAuditController = IosAuditController, (_a = IosAuditController).xXC = [];
IosAuditController.IsWorldDoneBlockersExecuted = !1;
IosAuditController.Mfe = void 0;
IosAuditController._Hm = !1;
IosAuditController.uHm = -1;
IosAuditController.jRc = Vector_1.Vector.Create();
IosAuditController.tJd = (e, o) =>
{
    !o || void 0 === e || !e.op_Equality(WorldDefine_1.SpecificVolumeDatalayer1) && !e.op_Equality(WorldDefine_1.SpecificVolumeDatalayer2) || ModelManager_1.ModelManager.GameModeModel.HasDataLayer(e.toString()) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 71, "DataLayer在业务端未激活", ["Datalayer", e]), RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(e.toString(), !1))
};
IosAuditController.PreventEntityFalling = () =>
{
    ModelManager_1.ModelManager.DeadReviveModel.SetSkipFallInjure(2, !0);
    var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
    e?.Valid && (e = e.Entity.GetComponent(3))?.Valid && e.Actor?.IsValid() && e.Actor.CharacterMovement?.IsValid() && e.Actor.KuroSetMovementMode(
    {
        Mode: 0,
        Context: "[IosAuditController.PreventEntityFalling]"
    })
};
IosAuditController.EnableEntityFalling = () =>
{
    ModelManager_1.ModelManager.DeadReviveModel.SetSkipFallInjure(2, !1);
    var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
    e?.Valid && (e = e.Entity.GetComponent(3))?.Valid && e.Actor?.IsValid() && e.Actor.CharacterMovement?.IsValid() && e.Actor.KuroSetMovementMode(
    {
        Mode: e.Actor.CharacterMovement.DefaultLandMovementMode,
        Context: "[IosAuditController.EnableEntityFalling]"
    })
};
IosAuditController.IGy = () =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("IosAudit", 40, "IosAudit:Task被打断,触发OnInterrupt收尾"), _a.InterruptDataLayerSwitch()
};
//# sourceMappingURL=IosAuditController.js.map
