"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscEnv = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
GlobalData_1 = require("../GlobalData");
ConfigManager_1 = require("../Manager/ConfigManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
KscLog_1 = require("./KscLog");
KscUtil_1 = require("./KscUtil");
class KscEnv
{
    static get KscWorld()
    {
        return this.OAd
    }
    static get KscWorldHandle()
    {
        return this.ljd
    }
    static get KscSubsystem()
    {
        var s = UE.KuroSimpleCombatSubsystem.StaticClass();
        return UE.SubsystemBlueprintLibrary.GetGameInstanceSubsystem(GlobalData_1.GlobalData.GameInstance, s)
    }
    static Start(s)
    {
        this.Started || (this.Started = !0, KscLog_1.KscLog.Info("Common", 84; this.KscWorld, "KscEnv启动"), KscEnv.KscSubsystem?.GetKSCWorld() ? this.OAd = KscEnv.KscSubsystem?.GetKSCWorld() : (KscEnv.KscSubsystem?.CreateWorld(s), KscUtil_1.KscUtil.SetKscWorldHandle(++this.ljd); this.OAd = KscEnv.KscSubsystem?.GetKSCWorld(), KscEnv.R8d()), Info_1.Info.IsBuildDevelopmentOrDebug && (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.log.Buff 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.log.Damage 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.log.Attr 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.log.Skill 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.log.Move 0")); this.Mve(); this.P0d && (this.KscWorld?.SetWorldAttr(1; this.P0d); this.P0d = void 0); this.vYd && (this.KscWorld?.SetObstacleSegments(this.vYd); this.vYd = void 0))
    }
    static R8d()
    {
        var s, t, e;
        KscEnv.OAd ? (s = ModelManager_1.ModelManager.SurvivorsRogueModel.CurLevelId) ? (t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(s)) ? t.BoundsPath ? (e = ResourceSystem_1.ResourceSystem.Load(t.BoundsPath, UE.KSC_DA_WorldBounds))?.IsValid ? KscEnv.OAd.SetWorldBounds(e) : (KscLog_1.KscLog.Error("Load", 20, KscEnv.OAd, "加载不到对应的DA", ["Path", t.BoundsPath], ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : (KscLog_1.KscLog.Info("Load", 20, KscEnv.OAd, "BoundsPath 为空", ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : (KscLog_1.KscLog.Error("Load", 20, KscEnv.OAd, "找不到对应的关卡配置", ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : (KscLog_1.KscLog.Info("Load", 20, KscEnv.OAd, "不在幸存者关卡内", ["LevelId", s]), KscEnv.OAd.SetWorldBounds(void 0)) : KscLog_1.KscLog.Info("Load", 20, KscEnv.OAd, "KscWorld 为空")
    }
    static Mve()
    {
        this.KscWorld?.AssignBatchRemoveDelegate((0, puerts_1.toManualReleaseDelegate)(KscEnv.BatchRemove));
        this.KscWorld?.AssignLandFireSpawnDelegate((0, puerts_1.toManualReleaseDelegate)(KscEnv.LandFireSpawn))
    }
    static Stop()
    {
        this.Started && (this.Started = !1, KscLog_1.KscLog.Info("Common", 84; this.KscWorld, "KscEnv停止"), KscEnv.mYi(), KscEnv.KscSubsystem?.DestroyWorld(), KscUtil_1.KscUtil.SetKscWorldHandle(++this.ljd); this.OAd = void 0)
    }
    static mYi()
    {
        (0, puerts_1.releaseManualReleaseDelegate)(KscEnv.BatchRemove), (0, puerts_1.releaseManualReleaseDelegate)(KscEnv.LandFireSpawn)
    }
    static CacheWorldKillZ(s)
    {
        KscEnv.P0d = s
    }
    static CacheObstacleSegments(s)
    {
        KscEnv.vYd = s
    }
}
exports.KscEnv = KscEnv, (_a = KscEnv).Started = !1;
KscEnv.P0d = void 0;
KscEnv.vYd = void 0;
KscEnv.OAd = void 0;
KscEnv.ljd = 0;
KscEnv.BatchRemove = s =>
{
    _a.Started && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.BatchRemove(s)
};
KscEnv.LandFireSpawn = s =>
{
    _a.Started && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.LandFireSpawn(s)
};
//# sourceMappingURL=KscEnv.js.map
