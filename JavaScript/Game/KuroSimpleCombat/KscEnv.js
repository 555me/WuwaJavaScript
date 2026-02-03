"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KscEnv = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Macro_1 = require("../../Core/Preprocessor/Macro"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    GlobalData_1 = require("../GlobalData"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    KscLog_1 = require("./KscLog"),
    KscUtil_1 = require("./KscUtil");
class KscEnv {
    static get KscWorld() {
        return this.OAd
    }
    static get KscWorldHandle() {
        return this.ljd
    }
    static get KscSubsystem() {
        var s = UE.KuroSimpleCombatSubsystem.StaticClass();
        return UE.SubsystemBlueprintLibrary.GetGameInstanceSubsystem(GlobalData_1.GlobalData.GameInstance, s)
    }
    static Start() {
        this.Started || (this.Started = !0, KscLog_1.KscLog.Info("Common", 84, this.KscWorld, "KscEnv启动"), KscEnv.KscSubsystem?.GetKSCWorld() ? this.OAd = KscEnv.KscSubsystem?.GetKSCWorld() : (KscEnv.KscSubsystem?.CreateWorld(), KscUtil_1.KscUtil.SetKscWorldHandle(++this.ljd), this.OAd = KscEnv.KscSubsystem?.GetKSCWorld(), KscEnv.R8d()), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "log LogKSC Verbose"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "bullet.kfc.enable 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.entity.kfc.enable 1"), this.Mve(), this.P0d && (this.KscWorld?.SetWorldAttr(1, this.P0d), this.P0d = void 0), this.vYd && (this.KscWorld?.SetObstacleSegments(this.vYd), this.vYd = void 0))
    }
    static R8d() {
        var s, e, t;
        KscEnv.OAd ? (s = ModelManager_1.ModelManager.SurvivorsRogueModel.CurLevelId) ? (e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(s)) ? e.BoundsPath ? (t = ResourceSystem_1.ResourceSystem.Load(e.BoundsPath, UE.KSC_DA_WorldBounds))?.IsValid ? KscEnv.OAd.SetWorldBounds(t) : (KscLog_1.KscLog.Error("Load", 20, KscEnv.OAd, "加载不到对应的DA", ["Path", e.BoundsPath], ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : (KscLog_1.KscLog.Info("Load", 20, KscEnv.OAd, "BoundsPath 为空", ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : (KscLog_1.KscLog.Error("Load", 20, KscEnv.OAd, "找不到对应的关卡配置", ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : (KscLog_1.KscLog.Info("Load", 20, KscEnv.OAd, "不在幸存者关卡内", ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : KscLog_1.KscLog.Info("Load", 20, KscEnv.OAd, "KscWorld 为空")
    }
    static Mve() {
        this.KscWorld?.AssignBatchRemoveDelegate((0, puerts_1.toManualReleaseDelegate)(KscEnv.BatchRemove)), this.KscWorld?.AssignLandFireSpawnDelegate((0, puerts_1.toManualReleaseDelegate)(KscEnv.LandFireSpawn))
    }
    static Stop() {
        this.Started && (this.Started = !1, KscLog_1.KscLog.Info("Common", 84, this.KscWorld, "KscEnv停止"), KscEnv.mYi(), KscEnv.KscSubsystem?.DestroyWorld(), KscUtil_1.KscUtil.SetKscWorldHandle(++this.ljd), this.OAd = void 0)
    }
    static mYi() {
        (0, puerts_1.releaseManualReleaseDelegate)(KscEnv.BatchRemove), (0, puerts_1.releaseManualReleaseDelegate)(KscEnv.LandFireSpawn)
    }
    static CacheWorldKillZ(s) {
        KscEnv.P0d = s
    }
    static CacheObstacleSegments(s) {
        KscEnv.vYd = s
    }
}(exports.KscEnv = KscEnv).Started = !1, KscEnv.P0d = void 0, KscEnv.vYd = void 0, KscEnv.OAd = void 0, KscEnv.ljd = 0, KscEnv.BatchRemove = s => {
    ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.BatchRemove(s)
}, KscEnv.LandFireSpawn = s => {
    ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.LandFireSpawn(s)
};
//# sourceMappingURL=KscEnv.js.map