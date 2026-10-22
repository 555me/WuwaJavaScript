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
class LowMemoryScalabilityController extends ControllerBase_1.ControllerBase
    {
        static get BMg()
        {
            return Info_1.Info.IsLowMemoryDevice
        }
        static OnInit()
        {
            return this.BMg && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EndTravelMap; this.qMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyClearStreamingPool; this.OMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyResetStreamingPool; this.GMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoadingRangeScaleChanged; this.kXg); this.BMg) && this.FMg(), !0
        }
        static OnClear()
        {
            return this.BMg && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EndTravelMap; this.qMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyClearStreamingPool; this.OMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyResetStreamingPool; this.GMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoadingRangeScaleChanged; this.kXg), UE.KuroBodySetupLibrary.EmptyClearWpBodySetupBlackList()), !0
        }
        static FMg()
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "Init Mobile Low Memory Settings"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.UnloadHLODCellWhenAllHLODActorHidden 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.EnableHLODCellMappingOptimization 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.KuroSurfaceRipple.Enable 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.KuroInstanceGrassInteraction.Enabled 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.KuroWeaponEnvInteraction.Enabled 0")
        }
        static IsSpecialLowMemoryMap()
        {
            var e;
            _ = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
            return !!lowMemoryMapAreas.has(_) && (!(_ = lowMemoryMapAreas.get(_)) || (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2), _.has(e)))
        }
        static IsMengZhouMap()
        {
            var e;
            _ = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
            return _ == MAIN_WORLD_MAPID && !!(_ = lowMemoryMapAreas.get(_)) && (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2), _.has(e))
        }
        static HMg()
        {
            let e = LARGE_BUILDING_TEXTURE_FACTOR;
            _ = HUGE_BUILDING_TEXTURE_FACTOR;
            t = HUGE_ROC_TEXTURE_FACTOR;
            a = UNCLASSIFIED_TEXTURE_FACTOR;
            this.IsSpecialLowMemoryMap() && (e = LARGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY; _ = HUGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY; t = HUGE_ROC_TEXTURE_FACTOR_LOW_MEMORY; a = UNCLASSIFIED_TEXTURE_FACTOR_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.LargeBuildingTextureFactor " + e), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeBuildingTextureFactor " + _), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeRocTextureFactor " + t), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.UnclassifiedTextureFactor " + a)
        }
        static Hwg()
        {
            this.IsSpecialLowMemoryMap() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "s.ContinuouslyIncrementalGCWhileLevelsPendingPurge 1"), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.LOADINGRANGESCALELEVEL, 0, !1) || this.kXg(1)
        }
        static uEy()
            {
                UE.KuroStaticLibrary.IsLowMemoryDevice() && 1 === Info_1.Info.PlatformType && (this.IsMengZhouMap() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 37, "Enter MengZhouMap Set Grid_Collision Range 150"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.OverrideGridLoadingRanges Grid_StaticMesh_3m=35;
                                Grid_StaticMesh_6m = 50; Grid_StaticMesh_12m = 50; Grid_Collision = 150; Grid_HLOD_6400 = 0; Grid_CustomSSSuperFar = 1500; Grid_CustomSSuperFar = 500; Grid_CustomSuperFar = 200; Grid_Imposter_400 = 10; Grid_Imposter_800 = 10; Grid_Imposter_1600 = 10;
                                ")):(Log_1.Log.CheckInfo()&&Log_1.Log.Info("
                                World ",37,"
                                Leave MengZhouMap Resume Grid_Collision Range "),UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,"
                                wp.Runtime.OverrideGridLoadingRanges Grid_StaticMesh_3m = 35; Grid_StaticMesh_6m = 50; Grid_StaticMesh_12m = 50;
                                ")))}}exports.LowMemoryScalabilityController=LowMemoryScalabilityController,(_a=LowMemoryScalabilityController).qMg=()=>{_a.HMg(),_a.Hwg(),_a.uEy()};
                                LowMemoryScalabilityController.nye = () =>
                                {
                                    _a.qMg(), ControllerHolder_1.ControllerHolder.WorldController.ManuallyResetStreamingPool()
                                }; LowMemoryScalabilityController.Hje = () =>
                                {
                                    _a.nye()
                                }; LowMemoryScalabilityController.OMg = () =>
                                {
                                    _a.IsSpecialLowMemoryMap() && _a.BMg && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "ManuallyClearStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_IN_LOADING_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY))
                                }; LowMemoryScalabilityController.GMg = () =>
                                {
                                    _a.IsSpecialLowMemoryMap() && _a.BMg && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 61, "ManuallyResetStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_LOW_MEMORY))
                                }; LowMemoryScalabilityController.kXg = e =>
                                {
                                    UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.PlannedLoadingRangeScaleExtra 0")
                                };
                                //# sourceMappingURL=LowMemoryScalabilityController.js.map
