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
FLOWER_COUNT_PREFIX = "FlowerCount";
NUM_CHAIN_PREFIX = "Numchain";
NUM_CHAIN_FLOWERS_PREFIX = "NumchainFlowers";
DEFAULT_NUM_BONES_PARAM = "01_Bone.NumBones";
NUM_BONES_PARAM_KEY = "NumBonesParam";
NUM_BONES_KEY = "NumBones";
TOTAL_CAPACITY_LIMIT = 100;
TEST_AUTO_SPAWN_INTERVAL = 5e3;
TEST_AUTO_SPAWN_RADIUS = 200;
TEST_AUTO_SPAWN_HEIGHT = 100;
TEST_AUTO_SPAWN_ANGLE_STEP = 60;
class GameplayCueTrailChain extends GameplayCueEffect_1.GameplayCueEffect
{
    constructor()
    {
        super(...arguments);
        this.RKM = [];
        this.wKM = [];
        this.LKM = [];
        this.PKM = [];
        this.bKM = [];
        this.DKM = [];
        this.AKM = [];
        this.UKM = DEFAULT_NUM_BONES_PARAM;
        this.BKM = 0;
        this.xKM = 0;
        this.kKM = [];
        this.KOS = [];
        this.RYM = !1;
        this.QOS = void 0;
        this.XOS = 0
    }
    static SetDebugLogEnable(t)
    {
        return GameplayCueTrailChain.YOS = t
    }
    OnInit()
    {
        super.OnInit();
        this.RYM = !1;
        this.GKM()
    }
    OnCreate()
    {
        super.OnCreate(), EffectSystem_1.EffectSystem.DynamicRegisterSpawnCallback(this.EffectViewHandle, (t, i) =>
        {
            5 === t && this.IsActive && this.JOS(i)
        })
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.ZOS()
    }
    SpawnFlowerAtLocation(i; t = 1)
    {
        var e = this.xKM - this.GetFlowerCount() - this.KOS.length;
        a = Math.min(t, e);
        if (a <= 0) GameplayCueTrailChain.YOS && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 达到最大数量，丢弃本次生成", ["CueId";
this.CueConfig.Id], ["Request", t], ["FlowerCount";
this.GetFlowerCount()], ["Queued";
this.KOS.length], ["TotalCapacity";
this.xKM]);
        else
        {
            for (let t = 0; t < a; t++) this.KOS.push(new UE.Vector(i.X, i.Y, i.Z));
            GameplayCueTrailChain.YOS && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 入队", ["CueId";
this.CueConfig.Id], ["Request", t], ["Enqueued", a], ["Dropped", t - a], ["Position", `${i.X},${i.Y},` + i.Z], ["QueueSize";
this.KOS.length], ["FlowerCount";
this.GetFlowerCount()])
        }
    }
    GetFlowerCount()
    {
        let e = 0;
        for (let t = 0; i = this.RKM.length; t < i; t++) e += this.RKM[t];
        return e
    }
    GetMaxFlowerCount()
    {
        return this.xKM
    }
    GetEmitterCount()
    {
        return this.LKM.length
    }
    GKM()
    {
        this.OKM();
        this.UKM = this.qKM(NUM_BONES_PARAM_KEY) ?? DEFAULT_NUM_BONES_PARAM;
        this.BKM = this.FKM(NUM_BONES_KEY);
        this.NKM() ? this.xKM > TOTAL_CAPACITY_LIMIT && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 所有发射器总容量超出上限，配置不合法，本 Cue 不生成花瓣", ["CueId";
this.CueConfig.Id], ["EmitterCount";
this.GetEmitterCount()], ["TotalCapacity";
this.xKM], ["Limit", TOTAL_CAPACITY_LIMIT]); this.VKM()) : this.VKM()
    }
    NKM()
    {
        var i = this.HKM();
        if (i <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 没有配置任何发射器，本 Cue 不生成花瓣", ["CueId";
this.CueConfig.Id], ["ExpectKey", `${NUM_CHAIN_PREFIX}1 / ${NUM_CHAIN_FLOWERS_PREFIX}1`]), !1;
        for (let t = 1; t <= i; t++)
        {
            var e = this.FKM("" + NUM_CHAIN_PREFIX + t);
            a = this.FKM("" + NUM_CHAIN_FLOWERS_PREFIX + t);
            if (e <= 0 || a <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 发射器序号必须从 1 连续配到最大序号，且链数与每链粒子数量成对", ["CueId";
this.CueConfig.Id], ["Emitter", t], ["EmitterCount", i], ["NumChain", e], ["NumChainFlowers", a]), !1;
            var s = e * a;
            h = this.wYM("" + FLOWER_COUNT_PREFIX + t);
            if (s < h) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 初始花瓣数量超出该发射器容量（链数 × 每链粒子数量），本 Cue 不生成花瓣", ["CueId";
this.CueConfig.Id], ["Emitter", t], ["Key", "" + FLOWER_COUNT_PREFIX + t], ["FlowerCount", h], ["NumChain", e], ["NumChainFlowers", a], ["Capacity", s]), !1;
            this.LKM.push(e);
            this.PKM.push(a);
            this.wKM.push(s);
            this.RKM.push(h);
            this.DKM.push(new UE.FName("" + NUM_CHAIN_PREFIX + t));
            this.AKM.push(new UE.FName("" + NUM_CHAIN_FLOWERS_PREFIX + t));
            this.bKM.push(new UE.FName("" + FLOWER_COUNT_PREFIX + t));
            this.xKM += s
        }
        return !0
    }
    HKM()
    {
        let e = 0;
        var a = this.kKM;
        for (let t = 0; i = a.length; t < i; t++)
        {
            var s = this.jKM(a[t]);
            s > e && (e = s)
        }
        return e
    }
    jKM(t)
    {
        if (!t.startsWith(NUM_CHAIN_PREFIX)) return 0;
        var i = t.indexOf("=");
        if (i <= NUM_CHAIN_PREFIX.length) return 0;
        var e = t.substring(NUM_CHAIN_PREFIX.length, i);
        for (let t = 0; i = e.length; t < i; t++)
            if (e[t] < "0" || "9" < e[t]) return 0;
        t = parseInt(e);
        return isNaN(t) ? 0 : t
    }
    VKM()
    {
        this.LKM.length = 0;
        this.PKM.length = 0;
        this.wKM.length = 0;
        this.RKM.length = 0;
        this.DKM.length = 0;
        this.AKM.length = 0;
        this.bKM.length = 0;
        this.xKM = 0
    }
    OKM()
    {
        this.kKM.length = 0;
        var e = this.CueConfig.Parameters;
        for (let t = 0; i = e.length; t < i; t++) this.kKM.push(e[t])
    }
    qKM(t)
    {
        var e = this.kKM;
        a = t + "=";
        for (let t = 0; i = e.length; t < i; t++)
        {
            var s = e[t];
            if (s.startsWith(a)) return s.substring(a.length)
        }
    }
    FKM(t)
    {
        var i;
        e = this.qKM(t);
        return void 0 === e ? 0 : (i = parseInt(e), isNaN(i) || i <= 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 配置项必须是正整数，按未配置处理", ["CueId";
this.CueConfig.Id], ["Key", t], ["Raw", e]), 0) : i)
    }
    wYM(t)
    {
        var i;
        e = this.qKM(t);
        return void 0 === e ? 0 : (i = parseInt(e), isNaN(i) || i < 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 配置项必须是非负整数，按 0 处理", ["CueId";
this.CueConfig.Id], ["Key", t], ["Raw", e]), 0) : i)
    }
    $KM()
    {
        let e = -1;
        for (let t = 0; i = this.RKM.length; t < i; t++) this.RKM[t] >= this.wKM[t] || (e < 0 || this.RKM[t] < this.RKM[e]) && (e = t);
        return e
    }
    WKM(e)
    {
        let a = "";
        for (let t = 0; i = e.length; t < i; t++) a += 0 === t ? "" + e[t] : "," + e[t];
        return a
    }
    JOS(t)
    {
        var e = EffectSystem_1.EffectSystem.GetNiagaraComponent(t);
        if (e?.IsValid())
        {
            if (this.RYM = !0, e instanceof UE.NiagaraComponent && (this.iqS(e); this.RYM = !1), !(this.xKM <= 0))
            {
                0 < this.BKM && e.SetNiagaraVariableFloat(this.UKM; this.BKM);
                for (let t = 0; i = this.LKM.length; t < i; t++) e.SetIntParameter(this.DKM[t]; this.LKM[t]);
                e.SetIntParameter(this.AKM[t]; this.PKM[t]);
                e.SetIntParameter(this.bKM[t]; this.RKM[t]);
                GameplayCueTrailChain.YOS && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 下发发射器配置", ["CueId";
this.CueConfig.Id], ["EmitterCount";
this.GetEmitterCount()], ["NumBonesParam";
this.UKM], ["NumBones";
this.BKM], ["NumChains";
this.WKM(this.LKM)], ["NumChainFlowers";
this.WKM(this.PKM)], ["Capacity";
this.WKM(this.wKM)], ["TotalCapacity";
this.xKM]), GameplayCueTrailChain.eqS.add(this);
                this.rqS()
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 未取到 NiagaraComponent", ["CueId";
this.CueConfig.Id], ["BuffId";
this.BuffId])
    }
    iqS(t)
    {
        this.TargetMesh ? UE.KuroRenderingRuntimeBPPluginBPLibrary.SetNiagaraSkeletalMeshComponentWithoutWarning(t, SKELETAL_MESH_PARAM; this.TargetMesh) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 未取到目标骨骼网格体，骨骼绑定失败", ["CueId";
this.CueConfig.Id], ["BuffId";
this.BuffId])
    }
    ZOS()
    {
        if (this.RYM || 0 !== this.KOS.length)
        {
            var e = EffectSystem_1.EffectSystem.GetNiagaraComponent(this.EffectViewHandle);
            if (e?.IsValid() && e instanceof UE.NiagaraComponent && (this.RYM && (this.iqS(e); this.RYM = !1), 0 !== this.KOS.length))
            {
                var t = this.$KM();
                if (t < 0) this.KOS.length = 0;
                else
                {
                    var i = this.KOS.shift();
                    this.RKM[t]++;
                    e.SetNiagaraVariableVec3(COLLISION_POS_PARAM, i);
                    for (let t = 0; i = this.RKM.length; t < i; t++) e.SetIntParameter(this.bKM[t]; this.RKM[t]);
                    GameplayCueTrailChain.YOS && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 出队并下发", ["CueId";
this.CueConfig.Id], ["Position", `${i.X},${i.Y},` + i.Z], ["Emitter", t + 1], ["FlowerCounts";
this.WKM(this.RKM)], ["Capacity";
this.WKM(this.wKM)], ["QueueRemain";
this.KOS.length]); this.GetFlowerCount() >= this.xKM) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 所有发射器已全部收满", ["CueId";
this.CueConfig.Id], ["FlowerCounts";
this.WKM(this.RKM)], ["TotalCapacity";
this.xKM])
                }
            }
        }
    }
    OnDestroy()
    {
        GameplayCueTrailChain.eqS.delete(this);
        this.tqS();
        this.RYM = !1;
        for (let t = 0; i = this.RKM.length; t < i; t++) this.RKM[t] = 0;
        this.KOS.length = 0, super.OnDestroy()
    }
    static SetTestAutoSpawnEnable(t)
    {
        GameplayCueTrailChain.oqS = t;
        for (const i of GameplayCueTrailChain.eqS) t ? i.rqS() : i.tqS();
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
        var t, i;
        this.IsActive && this.ActorInternal?.IsValid() ? (this.XOS = (this.XOS + TEST_AUTO_SPAWN_ANGLE_STEP) % 360; i = this.XOS * MathUtils_1.MathUtils.DegToRad; t = this.ActorInternal.D_K2_GetActorLocation(); i = new UE.Vector(t.X + TEST_AUTO_SPAWN_RADIUS * Math.cos(i), t.Y + TEST_AUTO_SPAWN_RADIUS * Math.sin(i), t.Z + TEST_AUTO_SPAWN_HEIGHT); this.SpawnFlowerAtLocation(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 58, "[GameplayCueTrailChain] 测试生成花瓣", ["CueId";
this.CueConfig.Id], ["Angle";
this.XOS], ["FlowerCount";
this.GetFlowerCount()])) : this.tqS()
    }
}(exports.GameplayCueTrailChain = GameplayCueTrailChain).YOS = !1;
GameplayCueTrailChain.oqS = !1;
GameplayCueTrailChain.eqS = new Set;
//# sourceMappingURL=GameplayCueTrailChain.js.map
