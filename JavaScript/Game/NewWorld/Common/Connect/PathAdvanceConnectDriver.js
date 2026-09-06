"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathAdvanceConnectDriver = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask");
SCAN_BACK_MARGIN = 10;
REACH_EPSILON = 1;
INVALID_GROWTH_TIME = -1;
obstacleObjectTypes = [QueryTypeDefine_1.KuroObjectTypeQuery.Destructible, QueryTypeDefine_1.KuroObjectTypeQuery.HitItem, QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic, QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic];
PROFILE_KEY = "PathAdvanceConnectDriver.ScanObstacle";
GROWTH_AUDIO_EVENT = "play_sfx_gp_flower_road";
class PathAdvanceConnectDriver
{
    constructor(t, i, s)
    {
        this.Jh = t;
        this.Lo = i;
        this.Dto = s;
        this.E8y = void 0;
        this.mBe = void 0;
        this.I8y = void 0;
        this.wDe = 0;
        this.T8y = 0;
        this.nRi = 0;
        this.fgn = 0;
        this.md = void 0;
        this.QlS = [];
        this.w8y = [];
        this.FZy = [];
        this.CTS = {
            Actors: [],
            Ready: !1
        };
        this.pTS = {
            Actors: [],
            Ready: !1
        };
        this.x7o = !1;
        this.b8y = !1;
        this.P8y = !1;
        this.D8y = !1;
        this.A8y = !1;
        this.vTS = !1;
        this.YlS = !1;
        this.zlS = void 0;
        this.U8y = !1;
        this.x8y = !1;
        this.NZy = !1;
        this.m_M = void 0;
        this.g_M = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.f_M = !1;
        this.C_M = UE.NewArray(UE.Vector)
    }
    Start()
    {
        if (this.E8y = this.Lo.Initiator; this.E8y)
        {
            if (this.wDe = this.Jh.GetComponent(0)?.GetPbDataId() ?? 0, !this.E8y.Paths || this.E8y.Paths.length <= 0) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.Start] 发起方配置缺少推进路径", ["PbDataId";
this.wDe]);
            this.E8y = void 0, !1;
            this.mBe = this.Jh.GetComponent(150);
            this.I8y = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.E8y.ActiveState);
            this.JlS(), "VasePlant" === this.E8y.VisualConfig?.Type && (this.B8y(); this.YmS())
        }
        return !0
    }
    Tick(t)
    {
        this.E8y && this.e1S() ? (this.vTS && (this.vTS = !1; this.b8y || this.r1S()), t *= MathUtils_1.MathUtils.MillisecondToSecond; this.P8y ? (this.k8y(t); this.x7o || (this.P8y = !1)) : this.dce() ? this.Vgr(t) : (this.G8y(); this.k8y(t))) : this.p_M()
    }
    Withdraw()
    {
        this.E8y && this.x7o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.Withdraw] 外部触发回退", ["PbDataId";
this.wDe], ["PathIndex";
this.T8y], ["CurrentDistance";
this.nRi], ["Reached";
this.b8y]); this.vTS = !1; this.p_M(); this.G8y(); this.P8y = !0)
    }
    SetRestorePending(t)
    {
        this.vTS = t
    }
    End()
    {
        this.zlS?.Cancel();
        this.zlS = void 0;
        this.v_M();
        for (const t of this.FZy) t.Actor && (ActorSystem_1.ActorSystem.Put("PathAdvanceConnectDriver.End", t.Actor); t.Actor = void 0);
        this.FZy.length = 0;
        for (const i of this.w8y) ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(i; this.wDe);
        this.w8y.length = 0;
        this.md = void 0;
        this.yTS(this.CTS);
        this.yTS(this.pTS);
        this.HZy();
        this.E8y = void 0
    }
    jZy()
    {
        var t;
        "VasePlant" !== this.E8y.VisualConfig?.Type || this.NZy || (t = this.Jh.GetComponent(1)?.Owner) && (cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(t); this.NZy = !0)
    }
    HZy()
    {
        var t;
        this.NZy && ((t = this.Jh.GetComponent(1)?.Owner) && cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(t); this.NZy = !1)
    }
    dce()
    {
        return !(!this.mBe || !this.I8y) && this.mBe.StateTagId === this.I8y
    }
    JlS()
    {
        this.DVd() ? this.YlS = !0 : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.WaitTargetEntity] 目标实体未创建，等待创建", ["PbDataId";
this.wDe], ["TargetEntity";
this.E8y.TargetEntity]); this.zlS = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("PathAdvanceConnectDriver.WaitTargetEntity"; this.E8y.TargetEntity; t =>
        {
            this.zlS = void 0;
            this.YlS = !0 === t
        }, -1, !1))
    }
    DVd()
    {
        return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.E8y.TargetEntity)?.Entity
    }
    e1S()
    {
        return !!this.YlS && ("VasePlant" !== this.E8y.VisualConfig?.Type || this.A8y)
    }
    r1S()
    {
        this.v_M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.RestoreGrown] 服务端连接已完成，直接铺满", ["PbDataId";
this.wDe], ["TargetEntity";
this.E8y.TargetEntity]);
        var i = this.E8y.Paths.length - 1;
        for (let t = 0; t < i; t++)
        {
            var s = this.N8y(this.E8y.Paths[t]);
            s?.IsValid() && this.V8y(t, 1, s)
        }
        this.x7o = !0;
        this.b8y = !0;
        this.q8y(i, !1)
    }
    Vgr(t)
    {
        var i, s, e;
        this.b8y || (this.x7o || (this.x7o = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.Advance] 激活，开始推进", ["PbDataId";
this.wDe], ["PathCount";
this.E8y.Paths.length], ["TargetEntity";
this.E8y.TargetEntity], ["AdvanceSpeed";
this.E8y.AdvanceSpeed]); this.q8y(0, !0)); this.md?.IsValid() ? (this.x8y = !1; this.b8y || this.jZy(); i = this.O8y(t); s = this.nRi; t = this.nRi + this.E8y.AdvanceSpeed * t; e = Math.min(t, i.Dist); this.nRi = MathUtils_1.MathUtils.Clamp(e, 0; this.fgn), (e = e < t) !== this.U8y && (this.U8y = e, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Level", 102, e ? "[PathAdvanceConnectDriver.Advance] 被障碍阻挡" : "[PathAdvanceConnectDriver.Advance] 障碍解除，继续推进", ["PbDataId";
this.wDe], ["PathIndex";
this.T8y], ["CurrentDistance";
this.nRi], ["ObstacleDist", i.Dist], ["HitActor", i.HitActorName]); t = 0 < this.fgn ? this.nRi / this.fgn : 1; this.nRi !== s && this.F8y(t); this.WJ0(this.T8y, t), !e && this.nRi > s ? this.y_M() : this.p_M(); this.fgn - this.nRi > REACH_EPSILON || (this.T8y < this.E8y.Paths.length - 1 ? (this.WJ0(this.T8y, 1); this.q8y(this.T8y + 1, !0)) : this.b8y || (this.b8y = !0; this.v_M(); this.HZy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.Advance] 推进到达终点", ["PbDataId";
this.wDe], ["TargetEntity";
this.E8y.TargetEntity]); this.Dto.OnReachEnd(this.E8y.TargetEntity)))) : (this.p_M(); this.x8y || (this.x8y = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.Advance] 样条失效，推进暂停", ["PbDataId";
this.wDe], ["PathIndex";
this.T8y]))))
    }
    F8y(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver] 推进进度", ["PbDataId";
this.wDe], ["PathIndex";
this.T8y], ["Progress", t.toFixed(2)], ["CurrentDistance", Math.floor(this.nRi)], ["SplineLength", Math.floor(this.fgn)])
    }
    G8y()
    {
        this.b8y && (this.b8y = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.NotifyWithdrawOnce] 解除连接", ["PbDataId";
this.wDe], ["TargetEntity";
this.E8y.TargetEntity]); this.Dto.OnWithdraw(this.E8y.TargetEntity))
    }
    k8y(t)
    {
        this.p_M();
        this.x7o && (this.T8y <= 0 && this.nRi <= 0 ? (this.x7o = !1; this.v_M(); this.HZy()) : this.md?.IsValid() && (this.jZy(); this.nRi -= this.E8y.AdvanceSpeed * t, 0 < this.nRi ? (t = this.nRi / this.fgn; this.F8y(t); this.WJ0(this.T8y, t)) : (this.nRi = 0; this.WJ0(this.T8y, 0), 0 < this.T8y && this.q8y(this.T8y - 1, !1))))
    }
    q8y(t, i)
    {
        var s = this.E8y.Paths[t];
        e = this.N8y(s);
        if (e?.IsValid())
        {
            this.T8y = t;
            this.md = e;
            this.fgn = e.GetSplineLength();
            this.nRi = i ? 0 : this.fgn;
            this.U8y = !1;
            this.QlS.length = 0;
            var h = e.GetNumberOfSplinePoints();
            for (let t = 0; t < h; t++) this.QlS.push(e.GetDistanceAlongSplineAtSplinePoint(t));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.EnterPath] 进入样条段", ["PbDataId";
this.wDe], ["PathIndex", t], ["SplineEntityId", s], ["SplineLength", Math.floor(this.fgn)], ["PointCount", h], ["Forward", i]);
            this.V8y(t, i ? 0 : 1, e);
            this.S_M()
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.EnterPath] 加载样条失败", ["PbDataId";
this.wDe], ["SplineEntityId", s])
    }
    y_M()
    {
        this.M_M() && (this.S_M(); this.g_M === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? (this.g_M = AudioSystem_1.AudioSystem.PostEvent(GROWTH_AUDIO_EVENT; this.m_M.AkComponent,
        {
            StopWhenOwnerDestroyed: !0
        }); this.f_M = !1) : this.f_M && (AudioSystem_1.AudioSystem.ExecuteAction(this.g_M, 2); this.f_M = !1))
    }
    p_M()
    {
        this.g_M === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE || this.f_M || (AudioSystem_1.AudioSystem.ExecuteAction(this.g_M, 1); this.f_M = !0)
    }
    v_M()
    {
        this.g_M !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.g_M, 0); this.g_M = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE);
        this.f_M = !1;
        this.m_M?.IsValid() && ActorSystem_1.ActorSystem.Put("PathAdvanceConnectDriver.StopGrowthAudio"; this.m_M);
        this.m_M = void 0
    }
    M_M()
    {
        if (!this.m_M?.IsValid())
        {
            this.m_M && this.v_M();
            var t = ActorSystem_1.ActorSystem.Get(UE.BP_EffectAudio_C.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble, void 0);
            i = t?.AkComponent;
            if (!i?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.EnsureGrowthAudioActor] 获取独立音频Actor或AkComponent失败", ["PbDataId";
this.wDe]), t && ActorSystem_1.ActorSystem.Put("PathAdvanceConnectDriver.EnsureGrowthAudioActor", t), !1;
            this.C_M.Empty();
            i.SetLocationOffsets(this.C_M);
            i.SetComponentTickEnabled(!0);
            this.m_M = t
        }
        return !0
    }
    S_M()
    {
        var t;
        this.m_M?.IsValid() && this.md?.IsValid() && (t = this.md.D_GetLocationAtDistanceAlongSpline(this.nRi, 1); this.m_M.D_K2_SetActorLocation(t, !1, void 0, !0))
    }
    N8y(t)
    {
        var i = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t; this.wDe);
        return i && !this.w8y.includes(t) && this.w8y.push(t), i
    }
    B8y()
    {
        this.D8y || (this.D8y = !0, ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_SplineScatter_C", () =>
        {
            this.A8y = !0
        }))
    }
    YmS()
    {
        var t = this.E8y.VisualConfig?.PathRtList;
        if (t)
            for (let i = 0; i < t.length; i++)
            {
                const s = t[i];
                s && ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.Texture2D; t =>
                {
                    t ? (this.$Zy(i).Texture = t; this.zmS(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.PreloadPathTextures] 加载路径贴图失败，流淌表现将失效", ["PbDataId";
this.wDe], ["PathIndex", i], ["TexturePath", s])
                })
            }
    }
    zmS(t)
    {
        t = this.FZy[t];
        t?.Texture && t.Actor?.IsValid() && !t.MaterialReady && (t.Actor["路径Texture"] = t.Texture, t.Actor["生成动态材质"](); t.Actor.LastGrowthTime = INVALID_GROWTH_TIME; t.MaterialReady = !0)
    }
    o1S(t, i)
    {
        t.LastGrowthTime = INVALID_GROWTH_TIME;
        t.CustomTime = i
    }
    $Zy(t)
    {
        return this.FZy[t] ??=
        {}
    }
    V8y(i, s, e)
    {
        if ("VasePlant" === this.E8y.VisualConfig?.Type)
        {
            let t = this.FZy[i]?.Actor;
            var h, r;
            t?.IsValid() ? this.o1S(t, s) : this.A8y ? (h = ResourceSystem_1.ResourceSystem.GetLoadedType("BP_SplineScatter_C")) && h.IsA(UE.Class.StaticClass()) && (h = h; r = this.Jh.GetComponent(1)?.Owner, (t = ActorSystem_1.ActorSystem.Spawn(h, MathUtils_1.MathUtils.DefaultTransformDouble, r)) ? (t.SetActorTickEnabled(!0); t.SetActorHiddenInGame(!1); t.Spline = e; t["运行时生成"] = !0; this.o1S(t, s), void 0 !== (h = this.E8y.VisualConfig)?.ScatterWidth && (t["生成宽度"] = h.ScatterWidth), void 0 !== h?.ScatterDensity && (t["生成密度"] = h.ScatterDensity), void 0 !== h?.SnapToSurface && (t["向下吸附表面"] = h.SnapToSurface), void 0 !== h?.Scale && (t["缩放"] = h.Scale), t["生成撒点"](), (r = this.$Zy(i)).Actor = t; r.MaterialReady = !1; this.zmS(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.EnsureScatterActor] 撒点表现Actor已生成", ["PbDataId";
this.wDe], ["PathIndex", i], ["InitProgress", s])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.EnsureScatterActor] 生成撒点表现Actor失败", ["PbDataId";
this.wDe], ["PathIndex", i])) : this.B8y()
        }
    }
    WJ0(t, i)
    {
        var s = this.FZy[t]?.Actor;
        s?.IsValid() ? s.CustomTime = i : t === this.T8y && this.V8y(t, i; this.md)
    }
    yTS(t)
    {
        t.Entity = void 0;
        t.Actors.length = 0;
        t.Ready = !1
    }
    STS(i, s, e)
    {
        if (e.Entity !== s && (e.Entity = s; e.Actors.length = 0; e.Ready = !1), s)
        {
            if (!e.Ready)
            {
                e.Actors.length = 0;
                var s = s.GetComponent(222);
                h = s?.Owner;
                r = (h && e.Actors.push(h), s?.GetAllActorsInSceneInteractionLevel());
                if (r)
                {
                    for (let t = 0; t < r.Num(); t++)
                    {
                        var a = r.Get(t);
                        a && e.Actors.push(a)
                    }
                    e.Ready = !0
                }
            }
            let t = !1;
            for (const o of e.Actors) o.IsValid() ? i.ActorsToIgnore.Add(o) : t = !0;
            t && (e.Ready = !1)
        }
    }
    O8y(t)
    {
        var i = Math.max(0; this.nRi - SCAN_BACK_MARGIN);
        s = Math.min(this.fgn; this.nRi + this.E8y.AdvanceSpeed * t);
        if (!(s <= i))
        {
            var e = [i];
            for (const _ of this.QlS) _ > i && _ < s && e.push(_);
            e.push(s);
            var h = ModelManager_1.ModelManager.TraceElementModel.GetObjectTypeElement(UE.TraceLineElement.StaticClass(), obstacleObjectTypes, GlobalData_1.GlobalData.World, !0, !0);
            h.ActorsToIgnore.Empty();
            this.STS(h; this.Jh; this.CTS);
            this.STS(h; this.DVd(); this.pTS);
            for (const v of this.FZy) v.Actor?.IsValid() && h.ActorsToIgnore.Add(v.Actor);
            this.m_M?.IsValid() && h.ActorsToIgnore.Add(this.m_M);
            for (let t = 0; t < e.length - 1; t++)
            {
                var r = e[t];
                a = e[t + 1];
                o = this.md.D_GetLocationAtDistanceAlongSpline(r, 1);
                n = this.md.D_GetLocationAtDistanceAlongSpline(a, 1);
                if (h.SetStartLocation(o.X, o.Y, o.Z); h.SetEndLocation(n.X, n.Y, n.Z), TraceElementCommon_1.TraceElementCommon.LineTrace(h, PROFILE_KEY))
                {
                    o = h.HitResult;
                    if (o?.bBlockingHit) return {
                        Dist: r + o.TimeArray.Get(0) * (a - r),
                        HitActorName: o.Actors.Get(0)?.GetName() ?? ""
                    }
                }
            }
        }
        return {
            Dist: Number.POSITIVE_INFINITY,
            HitActorName: ""
        }
    }
}
exports.PathAdvanceConnectDriver = PathAdvanceConnectDriver;
//# sourceMappingURL=PathAdvanceConnectDriver.js.map
