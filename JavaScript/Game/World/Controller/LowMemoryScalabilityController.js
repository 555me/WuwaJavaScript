"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LowMemoryScalabilityController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ExploreProgressDefine_1 = require("../../Module/ExploreProgress/ExploreProgressDefine"),
    XUEYUAN_MAPID = 906,
    QIQIU_AREA = 33,
    SHOUWANG_AREA = 36,
    lowMemoryAreaIds = new Set([QIQIU_AREA, SHOUWANG_AREA]),
    LARGE_BUILDING_TEXTURE_FACTOR = .5,
    LARGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY = .2,
    HUGE_BUILDING_TEXTURE_FACTOR = .3,
    HUGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY = .15,
    HUGE_ROC_TEXTURE_FACTOR = .3,
    HUGE_ROC_TEXTURE_FACTOR_LOW_MEMORY = .15,
    UNCLASSIFIED_TEXTURE_FACTOR = 1,
    UNCLASSIFIED_TEXTURE_FACTOR_LOW_MEMORY = .8,
    IOS_STREAMING_POOL_SIZE_LOW_MEMORY = 100,
    IOS_STREAMING_POOL_SIZE_FOR_MESHES_LOW_MEMORY = 50,
    IOS_STREAMING_POOL_SIZE_IN_LOADING_LOW_MEMORY = 50,
    IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY = 20;
class LowMemoryScalabilityController extends ControllerBase_1.ControllerBase {
    static get VZf() {
        return Info_1.Info.IsLowMemoryDevice
    }
    static OnInit() {
        return this.VZf && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EndTravelMap, this.jZf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea, this.Hje), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyClearStreamingPool, this.$Zf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyResetStreamingPool, this.WZf), this.VZf) && this.QZf(), !0
    }
    static OnClear() {
        return this.VZf && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EndTravelMap, this.jZf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea, this.Hje), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyClearStreamingPool, this.$Zf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyResetStreamingPool, this.WZf)), !0
    }
    static QZf() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "Init Mobile Low Memory Settings"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.UnloadHLODCellWhenAllHLODActorHidden 1")
    }
    static IsSpecialLowMemoryMap() {
        return ModelManager_1.ModelManager.GameModeModel?.MapConfig.MapId === XUEYUAN_MAPID
    }
    static YZf() {
        let e = LARGE_BUILDING_TEXTURE_FACTOR,
            _ = HUGE_BUILDING_TEXTURE_FACTOR,
            o = HUGE_ROC_TEXTURE_FACTOR,
            a = UNCLASSIFIED_TEXTURE_FACTOR;
        ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && (e = LARGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY, _ = HUGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY, o = HUGE_ROC_TEXTURE_FACTOR_LOW_MEMORY, a = UNCLASSIFIED_TEXTURE_FACTOR_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.LargeBuildingTextureFactor " + e), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeBuildingTextureFactor " + _), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeRocTextureFactor " + o), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.UnclassifiedTextureFactor " + a)
    }
    static Peg() {
        ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.PlannedLoadingRangeScale 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "s.ContinuouslyIncrementalGCWhileLevelsPendingPurge 1")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.PlannedLoadingRangeScale 0.1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "s.ContinuouslyIncrementalGCWhileLevelsPendingPurge 0"))
    }
    static wig() {
        UE.KuroStaticLibrary.IsLowMemoryDevice() && (ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 36, "Enable Clear Redundancy BodySetup"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Collision.EnableClearRedundancyBodySetup 1")) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 36, "Disable Clear Redundancy BodySetup"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Collision.EnableClearRedundancyBodySetup 0")))
    }
}
exports.LowMemoryScalabilityController = LowMemoryScalabilityController, (_a = LowMemoryScalabilityController).jZf = () => {
    _a.YZf(), _a.Peg(), _a.wig()
}, LowMemoryScalabilityController.nye = () => {
    _a.Hje()
}, LowMemoryScalabilityController.Hje = () => {
    let e = !1;
    var _ = ModelManager_1.ModelManager.AreaModel.AreaInfo,
        _ = _ ? ModelManager_1.ModelManager.AreaModel.GetAreaId(_, ExploreProgressDefine_1.AREA_LEVEL) : 0;
    (e = lowMemoryAreaIds.has(_) ? !0 : e) ? (ModelManager_1.ModelManager.GameModeModel.ScaleStreamingSource(2, .5), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "Change Area In Low Memory Device", ["Scale", .5])) : (ModelManager_1.ModelManager.GameModeModel.CleanScaleStreamingSource(2), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "Change Area In Normal Memory Device, Clean Scale"))
}, LowMemoryScalabilityController.$Zf = () => {
    ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && _a.VZf && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "ManuallyClearStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_IN_LOADING_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY))
}, LowMemoryScalabilityController.WZf = () => {
    ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && _a.VZf && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "ManuallyResetStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_LOW_MEMORY))
};
//# sourceMappingURL=LowMemoryScalabilityController.js.map