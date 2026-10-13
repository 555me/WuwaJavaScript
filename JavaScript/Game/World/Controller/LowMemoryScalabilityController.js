"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LowMemoryScalabilityController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
XUEYUAN_MAPID = 906;
WXSG_MAPID = 912;
MAIN_WORLD_MAPID = 8;
lowMemoryMapAreas = new Map([[XUEYUAN_MAPID, void 0], [WXSG_MAPID, void 0], [MAIN_WORLD_MAPID, new Set([44001, 44002, 44003, 44004])]]);
LARGE_BUILDING_TEXTURE_FACTOR = .5;
LARGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY = .2;
HUGE_BUILDING_TEXTURE_FACTOR = .3;
HUGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY = .15;
HUGE_ROC_TEXTURE_FACTOR = .3;
HUGE_ROC_TEXTURE_FACTOR_LOW_MEMORY = .15;
UNCLASSIFIED_TEXTURE_FACTOR = 1;
UNCLASSIFIED_TEXTURE_FACTOR_LOW_MEMORY = .8;
IOS_STREAMING_POOL_SIZE_LOW_MEMORY = 100;
IOS_STREAMING_POOL_SIZE_FOR_MESHES_LOW_MEMORY = 50;
IOS_STREAMING_POOL_SIZE_IN_LOADING_LOW_MEMORY = 50;
IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY = 20;
CHAO_YUE_HUI_DATA_LAYER = "DataLayerRuntime_DLTask_37ZCZYH01";
RENDER_QUALITY_CVAR = "sg.KuroRenderQuality";
CHAO_YUE_HUI_SCREEN_PERCENTAGE = 60;
chaoYueHuiQualityCVars = [RENDER_QUALITY_CVAR, "sg.PostProcessQuality", "sg.EffectsQuality", "sg.ShadowQuality", "r.ScreenPercentage"];
class LowMemoryScalabilityController extends ControllerBase_1.ControllerBase
    {
        static get BMg()
        {
            return Info_1.Info.IsLowMemoryDevice
        }
        static OnInit()
        {
            return this.BMg && (this.wPM = Info_1.Info.IsMobilePlatform(); this.wPM && (this.RPM = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld; this.LPM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AfterLoadMap; this.PPM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldPartitionDataLayerStateUpdated; this.bPM)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EndTravelMap; this.qMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyClearStreamingPool; this.OMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyResetStreamingPool; this.GMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoadingRangeScaleChanged; this.kXg); this.BMg) && this.FMg(), !0
        }
        static OnClear()
        {
            return this.BMg && (this.wPM && (this.LPM(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld; this.LPM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AfterLoadMap; this.PPM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldPartitionDataLayerStateUpdated; this.bPM); this.wPM = !1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EndTravelMap; this.qMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyClearStreamingPool; this.OMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyResetStreamingPool; this.GMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoadingRangeScaleChanged; this.kXg), UE.KuroBodySetupLibrary.EmptyClearWpBodySetupBlackList()), !0
        }
        static FMg()
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "Init Mobile Low Memory Settings"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.UnloadHLODCellWhenAllHLODActorHidden 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.EnableHLODCellMappingOptimization 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.KuroSurfaceRipple.Enable 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.KuroInstanceGrassInteraction.Enabled 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.KuroWeaponEnvInteraction.Enabled 0")
        }
        static IsSpecialLowMemoryMap()
        {
            var e;
            t = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
            return !!lowMemoryMapAreas.has(t) && (!(t = lowMemoryMapAreas.get(t)) || (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2), t.has(e)))
        }
        static IsMengZhouMap()
        {
            var e;
            t = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
            return t == MAIN_WORLD_MAPID && !!(t = lowMemoryMapAreas.get(t)) && (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2), t.has(e))
        }
        static HMg()
        {
            let e = LARGE_BUILDING_TEXTURE_FACTOR;
            t = HUGE_BUILDING_TEXTURE_FACTOR;
            _ = HUGE_ROC_TEXTURE_FACTOR;
            a = UNCLASSIFIED_TEXTURE_FACTOR;
            this.IsSpecialLowMemoryMap() && (e = LARGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY; t = HUGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY; _ = HUGE_ROC_TEXTURE_FACTOR_LOW_MEMORY; a = UNCLASSIFIED_TEXTURE_FACTOR_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.LargeBuildingTextureFactor " + e), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeBuildingTextureFactor " + t), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeRocTextureFactor " + _), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.UnclassifiedTextureFactor " + a)
        }
        static Hwg()
        {
            this.IsSpecialLowMemoryMap() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "s.ContinuouslyIncrementalGCWhileLevelsPendingPurge 1"), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.LOADINGRANGESCALELEVEL, 0, !1) || this.kXg(1)
        }
        static wpy()
        {
            UE.KuroStaticLibrary.IsLowMemoryDevice() && 1 === Info_1.Info.PlatformType && (this.IsMengZhouMap() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 37, "Enter MengZhouMap Set Grid_Collision Range 150"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.OverrideGridLoadingRanges Grid_StaticMesh_3m=35;
                        Grid_StaticMesh_6m = 50; Grid_StaticMesh_12m = 50; Grid_Collision = 150; Grid_HLOD_6400 = 0; Grid_CustomSSSuperFar = 1500; Grid_CustomSSuperFar = 500; Grid_CustomSuperFar = 200; Grid_Imposter_400 = 10; Grid_Imposter_800 = 10; Grid_Imposter_1600 = 10;
                        ")):(Log_1.Log.CheckInfo()&&Log_1.Log.Info("
                        World ",37,"
                        Leave MengZhouMap Resume Grid_Collision Range "),UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,"
                        wp.Runtime.OverrideGridLoadingRanges Grid_StaticMesh_3m = 35; Grid_StaticMesh_6m = 50; Grid_StaticMesh_12m = 50;
                        ")))}static DPM(){if(this.RPM&&ModelManager_1.ModelManager.GameModeModel&&ModelManager_1.ModelManager.AreaModel?.AreaInfo&&GlobalData_1.GlobalData.World?.IsValid())if(ModelManager_1.ModelManager.GameModeModel.UseWorldPartition&&this.IsMengZhouMap()&&UE.KuroRenderingRuntimeBPPluginBPLibrary.IsWorldPartitionDataLayerEnable(GlobalData_1.GlobalData.World,FNameUtil_1.FNameUtil.GetDynamicFName(CHAO_YUE_HUI_DATA_LAYER))){if(void 0===this.APM&&GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading){var e=new Map;
                        for (const _ of chaoYueHuiQualityCVars) e.set(_, UE.KismetSystemLibrary.GetConsoleVariableFloatValue(_)); this.APM = e;
                        for (const a of chaoYueHuiQualityCVars)
                        {
                            var t = "r.ScreenPercentage" === a ? CHAO_YUE_HUI_SCREEN_PERCENTAGE : 0;
                            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, a + " " + t)
                        }
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 95, "朝月会低内存设置：应用主画质与独立画质组降级", ["dataLayer", CHAO_YUE_HUI_DATA_LAYER], ["originalValues", Array.from(e, ([e, t]) => e + "=" + t).join(", ")], ["targetResolution", CHAO_YUE_HUI_SCREEN_PERCENTAGE])
                    }
                }
                else this.UPM()
            }
            static UPM()
            {
                if (void 0 !== this.APM && GlobalData_1.GlobalData.World?.IsValid())
                {
                    var e = this.APM;
                    for (const t of chaoYueHuiQualityCVars) UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, t + " " + e.get(t));
                    this.APM = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 95, "朝月会低内存设置：恢复主画质与独立画质组", ["originalValues", Array.from(e, ([e, t]) => e + "=" + t).join(", ")])
                }
            }
        }
        exports.LowMemoryScalabilityController = LowMemoryScalabilityController, (_a = LowMemoryScalabilityController).wPM = !1;
        LowMemoryScalabilityController.RPM = !1;
        LowMemoryScalabilityController.APM = void 0;
        LowMemoryScalabilityController.qMg = () =>
        {
            _a.HMg(), _a.Hwg(), _a.wpy()
        };
        LowMemoryScalabilityController.nye = () =>
        {
            _a.qMg(), ControllerHolder_1.ControllerHolder.WorldController.ManuallyResetStreamingPool(), _a.wPM && _a.DPM()
        };
        LowMemoryScalabilityController.Hje = () =>
        {
            _a.nye()
        };
        LowMemoryScalabilityController.bPM = () =>
        {
            _a.DPM()
        };
        LowMemoryScalabilityController.LPM = () =>
        {
            _a.RPM = !1, _a.UPM()
        };
        LowMemoryScalabilityController.PPM = () =>
        {
            _a.UPM();
            _a.RPM = !0
        };
        LowMemoryScalabilityController.OMg = () =>
        {
            _a.IsSpecialLowMemoryMap() && _a.BMg && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "ManuallyClearStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_IN_LOADING_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY))
        };
        LowMemoryScalabilityController.GMg = () =>
        {
            _a.IsSpecialLowMemoryMap() && _a.BMg && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "ManuallyResetStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_LOW_MEMORY))
        };
        LowMemoryScalabilityController.kXg = e =>
        {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.PlannedLoadingRangeScaleExtra 0")
        };
        //# sourceMappingURL=LowMemoryScalabilityController.js.map
