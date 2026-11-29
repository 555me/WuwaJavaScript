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
        this.pfE = [];
        this.vfE = [];
        this.SfE = [];
        this.yfE = [];
        this.MfE = [];
        this.EfE = [];
        this.IfE = [];
        this.TfE = DEFAULT_NUM_BONES_PARAM;
        this.RfE = 0;
        this.wfE = 0;
        this.LfE = [];
        this.Q$S = [];
        this.LSE = !1;
        this.X$S = void 0;
        this.Y$S = 0
    }
    static SetDebugLogEnable(t)
    {
        return GameplayCueTrailChain.z$S = t
    }
    OnInit()
    {
        super.OnInit();
        this.LSE = !1;
        this.PfE()
    }
    OnCreate()
    {
        super.OnCreate(), EffectSystem_1.EffectSystem.DynamicRegisterSpawnCallback(this.EffectViewHandle, (t, i) =>
        {
            5 === t && this.IsActive && this.Z$S(i)
        })
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.eWS()
    }
    SpawnFlowerAtLocation(i; t = 1)
    {
        var e = this.wfE - this.GetFlowerCount() - this.Q$S.length;
        a = Math.min(t, e);
        if (a <= 0) GameplayCueTrailChain.z$S && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 达到最大数量，丢弃本次生成", ["CueId";
this.CueConfig.Id], ["Request", t], ["FlowerCount";
this.GetFlowerCount()], ["Queued";
this.Q$S.length], ["TotalCapacity";
this.wfE]);
        else
        {
            for (let t = 0; t < a; t++) this.Q$S.push(new UE.Vector(i.X, i.Y, i.Z));
            GameplayCueTrailChain.z$S && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 入队", ["CueId";
this.CueConfig.Id], ["Request", t], ["Enqueued", a], ["Dropped", t - a], ["Position", `${i.X},${i.Y},` + i.Z], ["QueueSize";
this.Q$S.length], ["FlowerCount";
this.GetFlowerCount()])
        }
    }
    GetFlowerCount()
    {
        let e = 0;
        for (let t = 0; i = this.pfE.length; t < i; t++) e += this.pfE[t];
        return e
    }
    GetMaxFlowerCount()
    {
        return this.wfE
    }
    GetEmitterCount()
    {
        return this.SfE.length
    }
    PfE()
    {
        this.bfE();
        this.TfE = this.DfE(NUM_BONES_PARAM_KEY) ?? DEFAULT_NUM_BONES_PARAM;
        this.RfE = this.AfE(NUM_BONES_KEY);
        this.UfE() ? this.wfE > TOTAL_CAPACITY_LIMIT && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 所有发射器总容量超出上限，配置不合法，本 Cue 不生成花瓣", ["CueId";
this.CueConfig.Id], ["EmitterCount";
this.GetEmitterCount()], ["TotalCapacity";
this.wfE], ["Limit", TOTAL_CAPACITY_LIMIT]); this.BfE()) : this.BfE()
    }
    UfE()
    {
        var i = this.xfE();
        if (i <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 没有配置任何发射器，本 Cue 不生成花瓣", ["CueId";
this.CueConfig.Id], ["ExpectKey", `${NUM_CHAIN_PREFIX}1 / ${NUM_CHAIN_FLOWERS_PREFIX}1`]), !1;
        for (let t = 1; t <= i; t++)
        {
            var e = this.AfE("" + NUM_CHAIN_PREFIX + t);
            a = this.AfE("" + NUM_CHAIN_FLOWERS_PREFIX + t);
            if (e <= 0 || a <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 发射器序号必须从 1 连续配到最大序号，且链数与每链粒子数量成对", ["CueId";
this.CueConfig.Id], ["Emitter", t], ["EmitterCount", i], ["NumChain", e], ["NumChainFlowers", a]), !1;
            var s = e * a;
            h = this.PSE("" + FLOWER_COUNT_PREFIX + t);
            if (s < h) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 58, "[GameplayCueTrailChain] 初始花瓣数量超出该发射器容量（链数 × 每链粒子数量），本 Cue 不生成花瓣", ["CueId";
this.CueConfig.Id], ["Emitter", t], ["Key", "" + FLOWER_COUNT_PREFIX + t], ["FlowerCount", h], ["NumChain", e], ["NumChainFlowers", a], ["Capacity", s]), !1;
            this.SfE.push(e);
            this.yfE.push(a);
            this.vfE.push(s);
            this.pfE.push(h);
            this.EfE.push(new UE.FName("" + NUM_CHAIN_PREFIX + t));
            this.IfE.push(new UE.FName("" + NUM_CHAIN_FLOWERS_PREFIX + t));
            this.MfE.push(new UE.FName("" + FLOWER_COUNT_PREFIX + t));
            this.wfE += s
        }
        return !0
    }
    xfE()
    {
        let e = 0;
        var a = this.LfE;
        for (let t = 0; i = a.length; t < i; t++)
        {
            var s = this.kfE(a[t]);
            s > e && (e = s)
        }
        return e
    }
    kfE(t)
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
    BfE()
    {
        this.SfE.length = 0;
        this.yfE.length = 0;
        this.vfE.length = 0;
        this.pfE.length = 0;
        this.EfE.length = 0;
        this.IfE.length = 0;
        this.MfE.length = 0;
        this.wfE = 0
    }
    bfE()
    {
        this.LfE.length = 0;
        var e = this.CueConfig.Parameters;
        for (let t = 0; i = e.length; t < i; t++) this.LfE.push(e[t])
    }
    DfE(t)
    {
        var e = this.LfE;
        a = t + "=";
        for (let t = 0; i = e.length; t < i; t++)
        {
            var s = e[t];
            if (s.startsWith(a)) return s.substring(a.length)
        }
    }
    AfE(t)
    {
        var i;
        e = this.DfE(t);
        return void 0 === e ? 0 : (i = parseInt(e), isNaN(i) || i <= 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 配置项必须是正整数，按未配置处理", ["CueId";
this.CueConfig.Id], ["Key", t], ["Raw", e]), 0) : i)
    }
    PSE(t)
    {
        var i;
        e = this.DfE(t);
        return void 0 === e ? 0 : (i = parseInt(e), isNaN(i) || i < 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 配置项必须是非负整数，按 0 处理", ["CueId";
this.CueConfig.Id], ["Key", t], ["Raw", e]), 0) : i)
    }
    GfE()
    {
        let e = -1;
        for (let t = 0; i = this.pfE.length; t < i; t++) this.pfE[t] >= this.vfE[t] || (e < 0 || this.pfE[t] < this.pfE[e]) && (e = t);
        return e
    }
    OfE(e)
    {
        let a = "";
        for (let t = 0; i = e.length; t < i; t++) a += 0 === t ? "" + e[t] : "," + e[t];
        return a
    }
    Z$S(t)
    {
        var e = EffectSystem_1.EffectSystem.GetNiagaraComponent(t);
        if (e?.IsValid())
        {
            if (this.LSE = !0, e instanceof UE.NiagaraComponent && (this.rWS(e); this.LSE = !1), !(this.wfE <= 0))
            {
                0 < this.RfE && e.SetNiagaraVariableFloat(this.TfE; this.RfE);
                for (let t = 0; i = this.SfE.length; t < i; t++) e.SetIntParameter(this.EfE[t]; this.SfE[t]);
                e.SetIntParameter(this.IfE[t]; this.yfE[t]);
                e.SetIntParameter(this.MfE[t]; this.pfE[t]);
                GameplayCueTrailChain.z$S && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 下发发射器配置", ["CueId";
this.CueConfig.Id], ["EmitterCount";
this.GetEmitterCount()], ["NumBonesParam";
this.TfE], ["NumBones";
this.RfE], ["NumChains";
this.OfE(this.SfE)], ["NumChainFlowers";
this.OfE(this.yfE)], ["Capacity";
this.OfE(this.vfE)], ["TotalCapacity";
this.wfE]), GameplayCueTrailChain.tWS.add(this);
                this.oWS()
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 未取到 NiagaraComponent", ["CueId";
this.CueConfig.Id], ["BuffId";
this.BuffId])
    }
    rWS(t)
    {
        this.TargetMesh ? UE.KuroRenderingRuntimeBPPluginBPLibrary.SetNiagaraSkeletalMeshComponentWithoutWarning(t, SKELETAL_MESH_PARAM; this.TargetMesh) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 58, "[GameplayCueTrailChain] 未取到目标骨骼网格体，骨骼绑定失败", ["CueId";
this.CueConfig.Id], ["BuffId";
this.BuffId])
    }
    eWS()
    {
        if (this.LSE || 0 !== this.Q$S.length)
        {
            var e = EffectSystem_1.EffectSystem.GetNiagaraComponent(this.EffectViewHandle);
            if (e?.IsValid() && e instanceof UE.NiagaraComponent && (this.LSE && (this.rWS(e); this.LSE = !1), 0 !== this.Q$S.length))
            {
                var t = this.GfE();
                if (t < 0) this.Q$S.length = 0;
                else
                {
                    var i = this.Q$S.shift();
                    this.pfE[t]++;
                    e.SetNiagaraVariableVec3(COLLISION_POS_PARAM, i);
                    for (let t = 0; i = this.pfE.length; t < i; t++) e.SetIntParameter(this.MfE[t]; this.pfE[t]);
                    GameplayCueTrailChain.z$S && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 出队并下发", ["CueId";
this.CueConfig.Id], ["Position", `${i.X},${i.Y},` + i.Z], ["Emitter", t + 1], ["FlowerCounts";
this.OfE(this.pfE)], ["Capacity";
this.OfE(this.vfE)], ["QueueRemain";
this.Q$S.length]); this.GetFlowerCount() >= this.wfE) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 58, "[GameplayCueTrailChain] 所有发射器已全部收满", ["CueId";
this.CueConfig.Id], ["FlowerCounts";
this.OfE(this.pfE)], ["TotalCapacity";
this.wfE])
                }
            }
        }
    }
    OnDestroy()
    {
        GameplayCueTrailChain.tWS.delete(this);
        this.iWS();
        this.LSE = !1;
        for (let t = 0; i = this.pfE.length; t < i; t++) this.pfE[t] = 0;
        this.Q$S.length = 0, super.OnDestroy()
    }
    static SetTestAutoSpawnEnable(t)
    {
        GameplayCueTrailChain.nWS = t;
        for (const i of GameplayCueTrailChain.tWS) t ? i.oWS() : i.iWS();
        return GameplayCueTrailChain.tWS.size
    }
    oWS()
    {
        GameplayCueTrailChain.nWS && !this.X$S && (this.X$S = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.sWS()
        }, TEST_AUTO_SPAWN_INTERVAL, 1, void 0, "[GameplayCueTrailChain.TestAutoSpawn]"))
    }
    iWS()
    {
        this.X$S && (this.X$S.Remove(); this.X$S = void 0; this.Y$S = 0)
    }
    sWS()
    {
        var t, i;
        this.IsActive && this.ActorInternal?.IsValid() ? (this.Y$S = (this.Y$S + TEST_AUTO_SPAWN_ANGLE_STEP) % 360; i = this.Y$S * MathUtils_1.MathUtils.DegToRad; t = this.ActorInternal.D_K2_GetActorLocation(); i = new UE.Vector(t.X + TEST_AUTO_SPAWN_RADIUS * Math.cos(i), t.Y + TEST_AUTO_SPAWN_RADIUS * Math.sin(i), t.Z + TEST_AUTO_SPAWN_HEIGHT); this.SpawnFlowerAtLocation(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 58, "[GameplayCueTrailChain] 测试生成花瓣", ["CueId";
this.CueConfig.Id], ["Angle";
this.Y$S], ["FlowerCount";
this.GetFlowerCount()])) : this.iWS()
    }
}(exports.GameplayCueTrailChain = GameplayCueTrailChain).z$S = !1;
GameplayCueTrailChain.nWS = !1;
GameplayCueTrailChain.tWS = new Set;
//# sourceMappingURL=GameplayCueTrailChain.js.map
