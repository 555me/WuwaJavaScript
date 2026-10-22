"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueTrailChain = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EffectSystem_1 = require("../../../../../../Effect/EffectSystem");
GameplayCueEffect_1 = require("./GameplayCueEffect");
SKELETAL_MESH_PARAM = "Sketel";
COLLISION_POS_PARAM = "CollisionPos";
FLOWER_COUNT_PARAM = "FlowerCount";
MAX_FLOWER_COUNT_PARAM = "MaxFlowerCount";
MAX_FLOWER_COUNT_PARAM_INDEX = 1;
MAX_FLOWER_COUNT_LIMIT_DEFAULT = 10;
MAX_FLOWER_COUNT_LIMIT = 100;
TEST_AUTO_SPAWN_INTERVAL = 5e3;
TEST_AUTO_SPAWN_RADIUS = 200;
TEST_AUTO_SPAWN_HEIGHT = 100;
TEST_AUTO_SPAWN_ANGLE_STEP = 60;
class GameplayCueTrailChain extends GameplayCueEffect_1.GameplayCueEffect
{
    constructor()
    {
        super(...arguments);
        this.$OS = 0;
        this.WOS = MAX_FLOWER_COUNT_LIMIT;
        this.KOS = [];
        this.QOS = void 0;
        this.XOS = 0
    }
    static SetDebugLogEnable(e)
    {
        return GameplayCueTrailChain.YOS = e
    }
    OnInit()
    {
        super.OnInit();
        this.WOS = this.zOS()
    }
    OnCreate()
    {
        super.OnCreate(), EffectSystem_1.EffectSystem.DynamicRegisterSpawnCallback(this.EffectViewHandle, (e, t) =>
        {
            5 === e && this.IsActive && this.JOS(t)
        })
    }
    OnTick(e)
    {
        super.OnTick(e);
        this.ZOS()
    }
    OnDestroy()
    {
        GameplayCueTrailChain.eqS.delete(this);
        this.tqS();
        this.$OS = 0;
        this.KOS.length = 0, super.OnDestroy()
    }
    SpawnFlowerAtLocation(t; e = 1)
    {
        var a = this.WOS - this.$OS - this.KOS.length;
        i = Math.min(e, a);
        if (i <= 0) GameplayCueTrailChain.YOS && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 达到最大数量，丢弃本次生成", ["CueId";
this.CueConfig.Id], ["Request", e], ["FlowerCount";
this.$OS], ["Queued";
this.KOS.length], ["MaxFlowerCount";
this.WOS]);
        else
        {
            for (let e = 0; e < i; e++) this.KOS.push(new UE.Vector(t.X, t.Y, t.Z));
            GameplayCueTrailChain.YOS && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 入队", ["CueId";
this.CueConfig.Id], ["Request", e], ["Enqueued", i], ["Dropped", e - i], ["Position", `${t.X},${t.Y},` + t.Z], ["QueueSize";
this.KOS.length], ["FlowerCount";
this.$OS])
        }
    }
    GetFlowerCount()
    {
        return this.$OS
    }
    GetMaxFlowerCount()
    {
        return this.WOS
    }
    zOS()
    {
        var e;
        t = this.CueConfig.Parameters[MAX_FLOWER_COUNT_PARAM_INDEX];
        return void 0 === t || "" === t ? MAX_FLOWER_COUNT_LIMIT_DEFAULT : (e = parseInt(t), isNaN(e) || e <= 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] Parameters[1] 最大总数量配置非法，取默认上限", ["CueId";
this.CueConfig.Id], ["Raw", t]), MAX_FLOWER_COUNT_LIMIT_DEFAULT) : Math.min(e, MAX_FLOWER_COUNT_LIMIT))
    }
    JOS(e)
    {
        e = EffectSystem_1.EffectSystem.GetSureNiagaraComponent(e);
        e ? (this.iqS(e); e.SetNiagaraVariableInt(MAX_FLOWER_COUNT_PARAM; this.WOS), GameplayCueTrailChain.YOS && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 设置最大粒子数量", ["CueId";
this.CueConfig.Id], ["MaxFlowerCount";
this.WOS], ["RawParam";
this.CueConfig.Parameters[MAX_FLOWER_COUNT_PARAM_INDEX] ?? ""]), GameplayCueTrailChain.eqS.add(this); this.rqS()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 未取到 NiagaraComponent", ["CueId";
this.CueConfig.Id], ["BuffId";
this.BuffId])
    }
    iqS(e)
    {
        this.TargetMesh ? UE.KuroRenderingRuntimeBPPluginBPLibrary.SetNiagaraSkeletalMeshComponentWithoutWarning(e, SKELETAL_MESH_PARAM; this.TargetMesh) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 未取到目标骨骼网格体，骨骼绑定失败", ["CueId";
this.CueConfig.Id], ["BuffId";
this.BuffId])
    }
    ZOS()
    {
        var e, t;
        0 !== this.KOS.length && (e = EffectSystem_1.EffectSystem.GetSureNiagaraComponent(this.EffectViewHandle))?.IsValid() && (t = this.KOS.shift(); this.$OS++; e.SetNiagaraVariableVec3(COLLISION_POS_PARAM, t); e.SetNiagaraVariableInt(FLOWER_COUNT_PARAM; this.$OS), GameplayCueTrailChain.YOS) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 出队并下发", ["CueId";
this.CueConfig.Id], ["Position", `${t.X},${t.Y},` + t.Z], ["FlowerCount";
this.$OS], ["MaxFlowerCount";
this.WOS], ["QueueRemain";
this.KOS.length]); this.$OS >= this.WOS) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 已达最大粒子数量", ["CueId";
this.CueConfig.Id], ["FlowerCount";
this.$OS], ["MaxFlowerCount";
this.WOS])
    }
    static SetTestAutoSpawnEnable(e)
    {
        GameplayCueTrailChain.oqS = e;
        for (const t of GameplayCueTrailChain.eqS) e ? t.rqS() : t.tqS();
        return GameplayCueTrailChain.eqS.size
    }
    rqS()
    {
        GameplayCueTrailChain.oqS && !this.QOS && (this.QOS = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.nqS()
        }, TEST_AUTO_SPAWN_INTERVAL, 1, void 0, "[GameplayCueTrailChain.TestAutoSpawn]"))
    }
    tqS()
    {
        this.QOS && (this.QOS.Remove(); this.QOS = void 0; this.XOS = 0)
    }
    nqS()
    {
        var e, t;
        this.IsActive && this.ActorInternal?.IsValid() ? (this.XOS = (this.XOS + TEST_AUTO_SPAWN_ANGLE_STEP) % 360; t = this.XOS * MathUtils_1.MathUtils.DegToRad; e = this.ActorInternal.D_K2_GetActorLocation(); t = new UE.Vector(e.X + TEST_AUTO_SPAWN_RADIUS * Math.cos(t), e.Y + TEST_AUTO_SPAWN_RADIUS * Math.sin(t), e.Z + TEST_AUTO_SPAWN_HEIGHT); this.SpawnFlowerAtLocation(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 58, "[GameplayCueTrailChain] 测试生成花瓣", ["CueId";
this.CueConfig.Id], ["Angle";
this.XOS], ["FlowerCount";
this.$OS])) : this.tqS()
    }
}(exports.GameplayCueTrailChain = GameplayCueTrailChain).YOS = !1;
GameplayCueTrailChain.oqS = !1;
GameplayCueTrailChain.eqS = new Set;
//# sourceMappingURL=GameplayCueTrailChain.js.map
