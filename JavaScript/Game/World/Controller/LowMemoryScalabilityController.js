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
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    XUEYUAN_MAPID = 906,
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
    IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY = 20,
    CLEAR_BODY_SETUP_BLACK_LIST = ["/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Wal_12AL.SM_Col_Wal_12AL", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Mesh/SM_Col_Wal_11EM.SM_Col_Wal_11EM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_02AH.SM_Com3_Roc_02AH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Mesh/SM_Col_Wal_05AM.SM_Col_Wal_05AM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Mesh/SM_Col_Wal_05EM.SM_Col_Wal_05EM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Wal_06CM.SM_Col_Wal_06CM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Wal_11CM.SM_Col_Wal_11CM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Mesh/SM_Col_Sto_05BS.SM_Col_Sto_05BS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_75AM.SM_Com3_Roc_75AM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_82AM.SM_Com3_Roc_82AM", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_06AL.SM_Com3_Roc_06AL", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_09AL.SM_Com3_Roc_09AL", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_03CH.SM_Com3_Roc_03CH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_04AH.SM_Com3_Roc_04AH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/YinRiDian/Mesh/SM_Pal_Roc_01HL.SM_Pal_Roc_01HL", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/YinRiDian/Mesh/SM_Pal_Roc_01CH.SM_Pal_Roc_01CH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Rock/Mesh/SM_Com3_Roc_45AS.SM_Com3_Roc_45AS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/FuGuangLin/Rock/Mesh/SM_War_Roc_10AS.SM_War_Roc_10AS", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Bui_15AH.SM_Col_Bui_15AH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Bui_15BH.SM_Col_Bui_15BH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Bui_15CH.SM_Col_Bui_15CH", "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/XueYuan/Array/Mesh/SM_Col_Bui_15DH.SM_Col_Bui_15DH"];
class LowMemoryScalabilityController extends ControllerBase_1.ControllerBase {
    static get BMg() {
        return Info_1.Info.IsLowMemoryDevice
    }
    static OnInit() {
        return this.BMg && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EndTravelMap, this.qMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyClearStreamingPool, this.OMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnManuallyResetStreamingPool, this.GMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoadingRangeScaleChanged, this.JQg), this.BMg && this.FMg(), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 36, "Close FastGeo"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.UseNoTransformerPackages 1"), this.x1C()), !0
    }
    static OnClear() {
        return this.BMg && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EndTravelMap, this.qMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyClearStreamingPool, this.OMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnManuallyResetStreamingPool, this.GMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoadingRangeScaleChanged, this.JQg), UE.KuroBodySetupLibrary.EmptyClearWpBodySetupBlackList()), !0
    }
    static FMg() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "Init Mobile Low Memory Settings"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.UnloadHLODCellWhenAllHLODActorHidden 1")
    }
    static x1C() {
        var e = UE.NewSet(UE.BuiltinName);
        for (const _ of CLEAR_BODY_SETUP_BLACK_LIST) e.Add(new UE.FName(_));
        UE.KuroBodySetupLibrary.InitClearWpBodySetupBlackList(e)
    }
    static IsSpecialLowMemoryMap() {
        return ModelManager_1.ModelManager.GameModeModel?.MapConfig.MapId === XUEYUAN_MAPID
    }
    static HMg() {
        let e = LARGE_BUILDING_TEXTURE_FACTOR,
            _ = HUGE_BUILDING_TEXTURE_FACTOR,
            a = HUGE_ROC_TEXTURE_FACTOR,
            o = UNCLASSIFIED_TEXTURE_FACTOR;
        ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && (e = LARGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY, _ = HUGE_BUILDING_TEXTURE_FACTOR_LOW_MEMORY, a = HUGE_ROC_TEXTURE_FACTOR_LOW_MEMORY, o = UNCLASSIFIED_TEXTURE_FACTOR_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.LargeBuildingTextureFactor " + e), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeBuildingTextureFactor " + _), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.HugeRocTextureFactor " + a), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.GroupBoost.UnclassifiedTextureFactor " + o)
    }
    static Hwg() {
        ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "s.ContinuouslyIncrementalGCWhileLevelsPendingPurge 1"), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.LOADINGRANGESCALELEVEL, 0, !1) || this.JQg(1)
    }
    static B1C() {
        UE.KuroStaticLibrary.IsLowMemoryDevice() && (ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 36, "Enable Clear Redundancy BodySetup"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Collision.EnableClearRedundancyBodySetup 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "FastGeo.EnableClearRedundancyBodySetup 1")) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 36, "Disable Clear Redundancy BodySetup"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Collision.EnableClearRedundancyBodySetup 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "FastGeo.EnableClearRedundancyBodySetup 0")))
    }
}
exports.LowMemoryScalabilityController = LowMemoryScalabilityController, (_a = LowMemoryScalabilityController).qMg = () => {
    _a.HMg(), _a.Hwg(), _a.B1C()
}, LowMemoryScalabilityController.OMg = () => {
    ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && _a.BMg && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "ManuallyClearStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_IN_LOADING_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING_LOW_MEMORY))
}, LowMemoryScalabilityController.GMg = () => {
    ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === XUEYUAN_MAPID && _a.BMg && 1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 60, "ManuallyResetStreamingPool In IOS Low Memory for Special Map"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_LOW_MEMORY), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_LOW_MEMORY))
}, LowMemoryScalabilityController.JQg = e => {
    UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wp.Runtime.PlannedLoadingRangeScaleExtra 0")
};
//# sourceMappingURL=LowMemoryScalabilityController.js.map