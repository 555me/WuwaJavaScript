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
    constructor(t, i, e)
    {
        this.Jh = t;
        this.Lo = i;
        this.Dto = e;
        this.DYy = void 0;
        this.mBe = void 0;
        this.AYy = void 0;
        this.wDe = 0;
        this.UYy = 0;
        this.nRi = 0;
        this.fgn = 0;
        this.md = void 0;
        this.nvS = [];
        this.BYy = [];
        this.d1S = [];
        this.n3S = {
            Actors: [],
            Ready: !1
        };
        this.s3S = {
            Actors: [],
            Ready: !1
        };
        this.x7o = !1;
        this.GYy = !1;
        this.qYy = !1;
        this.OYy = !1;
        this.FYy = !1;
        this.a3S = !1;
        this.avS = !1;
        this.hvS = void 0;
        this.NYy = !1;
        this.VYy = !1;
        this.WNM = !1;
        this.KLM = void 0;
        this.QLM = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.XLM = !1;
        this.YLM = UE.NewArray(UE.Vector)
    }
    Start()
    {
        if (this.DYy = this.Lo.Initiator; this.DYy)
        {
            if (this.wDe = this.Jh.GetComponent(0)?.GetPbDataId() ?? 0, !this.DYy.Paths || this.DYy.Paths.length <= 0) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.Start] 发起方配置缺少推进路径", ["PbDataId";
this.wDe]);
            this.DYy = void 0, !1;
            this.mBe = this.Jh.GetComponent(151);
            this.AYy = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.DYy.ActiveState);
            this.lvS(), "VasePlant" === this.DYy.VisualConfig?.Type && (this.HYy(); this.xTS())
        }
        return !0
    }
    Tick(t)
    {
        this.DYy && this.uvS() ? (this.a3S && (this.a3S = !1; this.GYy || this.mvS()), t *= MathUtils_1.MathUtils.MillisecondToSecond; this.qYy ? (this.jYy(t); this.x7o || (this.qYy = !1)) : this.dce() ? this.Vgr(t) : (this.$Yy(); this.jYy(t))) : this.zLM()
    }
    Withdraw()
    {
        this.DYy && this.x7o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.Withdraw] 外部触发回退", ["PbDataId";
this.wDe], ["PathIndex";
this.UYy], ["CurrentDistance";
this.nRi], ["Reached";
this.GYy]); this.a3S = !1; this.zLM(); this.$Yy(); this.qYy = !0)
    }
    SetRestorePending(t)
    {
        this.a3S = t
    }
    End()
    {
        this.hvS?.Cancel();
        this.hvS = void 0;
        this.JLM();
        for (const t of this.d1S) t.Actor && (ActorSystem_1.ActorSystem.Put("PathAdvanceConnectDriver.End", t.Actor); t.Actor = void 0);
        this.d1S.length = 0;
        for (const i of this.BYy) ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(i; this.wDe);
        this.BYy.length = 0;
        this.md = void 0;
        this.h3S(this.n3S);
        this.h3S(this.s3S);
        this.KNM(!1);
        this.DYy = void 0
    }
    KNM(t)
    {
        var i, e;
        t && "VasePlant" !== this.DYy.VisualConfig?.Type || this.WNM !== t && (i = this.Jh.GameBudgetConfig; e = this.Jh.GameBudgetManagedToken, i && e ? (cpp_1.FKuroGameBudgetAllocatorInterface.SetConstantTick(i.GroupName, e, t, !1); this.WNM = t) : t || (this.WNM = !1))
    }
    dce()
    {
        return !(!this.mBe || !this.AYy) && this.mBe.StateTagId === this.AYy
    }
    lvS()
    {
        this.DVd() ? this.avS = !0 : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.WaitTargetEntity] 目标实体未创建，等待创建", ["PbDataId";
this.wDe], ["TargetEntity";
this.DYy.TargetEntity]); this.hvS = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("PathAdvanceConnectDriver.WaitTargetEntity"; this.DYy.TargetEntity; t =>
        {
            this.hvS = void 0;
            this.avS = !0 === t
        }, -1, !1))
    }
    DVd()
    {
        return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.DYy.TargetEntity)?.Entity
    }
    uvS()
    {
        return !!this.avS && ("VasePlant" !== this.DYy.VisualConfig?.Type || this.FYy)
    }
    mvS()
    {
        this.JLM(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.RestoreGrown] 服务端连接已完成，直接铺满", ["PbDataId";
this.wDe], ["TargetEntity";
this.DYy.TargetEntity]);
        var i = this.DYy.Paths.length - 1;
        for (let t = 0; t < i; t++)
        {
            var e = this.XYy(this.DYy.Paths[t]);
            e?.IsValid() && this.YYy(t, 1, e)
        }
        this.x7o = !0;
        this.GYy = !0;
        this.WYy(i, !1)
    }
    Vgr(t)
    {
        var i, e, s;
        this.GYy || (this.x7o || (this.x7o = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.Advance] 激活，开始推进", ["PbDataId";
this.wDe], ["PathCount";
this.DYy.Paths.length], ["TargetEntity";
this.DYy.TargetEntity], ["AdvanceSpeed";
this.DYy.AdvanceSpeed]); this.WYy(0, !0)); this.md?.IsValid() ? (this.VYy = !1; this.GYy || this.KNM(!0); i = this.KYy(t); e = this.nRi; t = this.nRi + this.DYy.AdvanceSpeed * t; s = Math.min(t, i.Dist); this.nRi = MathUtils_1.MathUtils.Clamp(s, 0; this.fgn), (s = s < t) !== this.NYy && (this.NYy = s, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Level", 102, s ? "[PathAdvanceConnectDriver.Advance] 被障碍阻挡" : "[PathAdvanceConnectDriver.Advance] 障碍解除，继续推进", ["PbDataId";
this.wDe], ["PathIndex";
this.UYy], ["CurrentDistance";
this.nRi], ["ObstacleDist", i.Dist], ["HitActor", i.HitActorName]); t = 0 < this.fgn ? this.nRi / this.fgn : 1; this.nRi !== e && this.QYy(t); this.WJ0(this.UYy, t), !s && this.nRi > e ? this.ZLM() : this.zLM(); this.fgn - this.nRi > REACH_EPSILON || (this.UYy < this.DYy.Paths.length - 1 ? (this.WJ0(this.UYy, 1); this.WYy(this.UYy + 1, !0)) : this.GYy || (this.GYy = !0; this.JLM(); this.KNM(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.Advance] 推进到达终点", ["PbDataId";
this.wDe], ["TargetEntity";
this.DYy.TargetEntity]); this.Dto.OnReachEnd(this.DYy.TargetEntity)))) : (this.zLM(); this.VYy || (this.VYy = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.Advance] 样条失效，推进暂停", ["PbDataId";
this.wDe], ["PathIndex";
this.UYy]))))
    }
    QYy(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver] 推进进度", ["PbDataId";
this.wDe], ["PathIndex";
this.UYy], ["Progress", t.toFixed(2)], ["CurrentDistance", Math.floor(this.nRi)], ["SplineLength", Math.floor(this.fgn)])
    }
    $Yy()
    {
        this.GYy && (this.GYy = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.NotifyWithdrawOnce] 解除连接", ["PbDataId";
this.wDe], ["TargetEntity";
this.DYy.TargetEntity]); this.Dto.OnWithdraw(this.DYy.TargetEntity))
    }
    jYy(t)
    {
        this.zLM();
        this.x7o && (this.UYy <= 0 && this.nRi <= 0 ? (this.x7o = !1; this.JLM(); this.KNM(!1)) : this.md?.IsValid() && (this.KNM(!0); this.nRi -= this.DYy.AdvanceSpeed * t, 0 < this.nRi ? (t = this.nRi / this.fgn; this.QYy(t); this.WJ0(this.UYy, t)) : (this.nRi = 0; this.WJ0(this.UYy, 0), 0 < this.UYy && this.WYy(this.UYy - 1, !1))))
    }
    WYy(t, i)
    {
        var e = this.DYy.Paths[t];
        s = this.XYy(e);
        if (s?.IsValid())
        {
            this.UYy = t;
            this.md = s;
            this.fgn = s.GetSplineLength();
            this.nRi = i ? 0 : this.fgn;
            this.NYy = !1;
            this.nvS.length = 0;
            var h = s.GetNumberOfSplinePoints();
            for (let t = 0; t < h; t++) this.nvS.push(s.GetDistanceAlongSplineAtSplinePoint(t));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.EnterPath] 进入样条段", ["PbDataId";
this.wDe], ["PathIndex", t], ["SplineEntityId", e], ["SplineLength", Math.floor(this.fgn)], ["PointCount", h], ["Forward", i]);
            this.YYy(t, i ? 0 : 1, s);
            this.ePM()
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.EnterPath] 加载样条失败", ["PbDataId";
this.wDe], ["SplineEntityId", e])
    }
    ZLM()
    {
        this.tPM() && (this.ePM(); this.QLM === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? (this.QLM = AudioSystem_1.AudioSystem.PostEvent(GROWTH_AUDIO_EVENT; this.KLM.AkComponent,
        {
            StopWhenOwnerDestroyed: !0
        }); this.XLM = !1) : this.XLM && (AudioSystem_1.AudioSystem.ExecuteAction(this.QLM, 2); this.XLM = !1))
    }
    zLM()
    {
        this.QLM === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE || this.XLM || (AudioSystem_1.AudioSystem.ExecuteAction(this.QLM, 1); this.XLM = !0)
    }
    JLM()
    {
        this.QLM !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.QLM, 0); this.QLM = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE);
        this.XLM = !1;
        this.KLM?.IsValid() && ActorSystem_1.ActorSystem.Put("PathAdvanceConnectDriver.StopGrowthAudio"; this.KLM);
        this.KLM = void 0
    }
    tPM()
    {
        if (!this.KLM?.IsValid())
        {
            this.KLM && this.JLM();
            var t = ActorSystem_1.ActorSystem.Get(UE.BP_EffectAudio_C.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble, void 0);
            i = t?.AkComponent;
            if (!i?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.EnsureGrowthAudioActor] 获取独立音频Actor或AkComponent失败", ["PbDataId";
this.wDe]), t && ActorSystem_1.ActorSystem.Put("PathAdvanceConnectDriver.EnsureGrowthAudioActor", t), !1;
            this.YLM.Empty();
            i.SetLocationOffsets(this.YLM);
            i.SetComponentTickEnabled(!0);
            this.KLM = t
        }
        return !0
    }
    ePM()
    {
        var t;
        this.KLM?.IsValid() && this.md?.IsValid() && (t = this.md.D_GetLocationAtDistanceAlongSpline(this.nRi, 1); this.KLM.D_K2_SetActorLocation(t, !1, void 0, !0))
    }
    XYy(t)
    {
        var i = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t; this.wDe);
        return i && !this.BYy.includes(t) && this.BYy.push(t), i
    }
    HYy()
    {
        this.OYy || (this.OYy = !0, ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_SplineScatter_C", () =>
        {
            this.FYy = !0
        }))
    }
    xTS()
    {
        var t = this.DYy.VisualConfig?.PathRtList;
        if (t)
            for (let i = 0; i < t.length; i++)
            {
                const e = t[i];
                e && ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture2D; t =>
                {
                    t ? (this.p1S(i).Texture = t; this.BTS(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.PreloadPathTextures] 加载路径贴图失败，流淌表现将失效", ["PbDataId";
this.wDe], ["PathIndex", i], ["TexturePath", e])
                })
            }
    }
    BTS(t)
    {
        t = this.d1S[t];
        t?.Texture && t.Actor?.IsValid() && !t.MaterialReady && (t.Actor["路径Texture"] = t.Texture, t.Actor["生成动态材质"](); t.Actor.LastGrowthTime = INVALID_GROWTH_TIME; t.MaterialReady = !0)
    }
    gvS(t, i)
    {
        t.LastGrowthTime = INVALID_GROWTH_TIME;
        t.CustomTime = i
    }
    p1S(t)
    {
        return this.d1S[t] ??=
        {}
    }
    YYy(i, e, s)
    {
        if ("VasePlant" === this.DYy.VisualConfig?.Type)
        {
            let t = this.d1S[i]?.Actor;
            var h, r;
            t?.IsValid() ? this.gvS(t, e) : this.FYy ? (h = ResourceSystem_1.ResourceSystem.GetLoadedType("BP_SplineScatter_C")) && h.IsA(UE.Class.StaticClass()) && (h = h; r = this.Jh.GetComponent(1)?.Owner, (t = ActorSystem_1.ActorSystem.Spawn(h, MathUtils_1.MathUtils.DefaultTransformDouble, r)) ? (t.SetActorTickEnabled(!0); t.SetActorHiddenInGame(!1); t.Spline = s; t["运行时生成"] = !0; this.gvS(t, e), void 0 !== (h = this.DYy.VisualConfig)?.ScatterWidth && (t["生成宽度"] = h.ScatterWidth), void 0 !== h?.ScatterDensity && (t["生成密度"] = h.ScatterDensity), void 0 !== h?.SnapToSurface && (t["向下吸附表面"] = h.SnapToSurface), void 0 !== h?.Scale && (t["缩放"] = h.Scale), t["生成撒点"](), (r = this.p1S(i)).Actor = t; r.MaterialReady = !1; this.BTS(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 102, "[PathAdvanceConnectDriver.EnsureScatterActor] 撒点表现Actor已生成", ["PbDataId";
this.wDe], ["PathIndex", i], ["InitProgress", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 102, "[PathAdvanceConnectDriver.EnsureScatterActor] 生成撒点表现Actor失败", ["PbDataId";
this.wDe], ["PathIndex", i])) : this.HYy()
        }
    }
    WJ0(t, i)
    {
        var e = this.d1S[t]?.Actor;
        e?.IsValid() ? e.CustomTime = i : t === this.UYy && this.YYy(t, i; this.md)
    }
    h3S(t)
    {
        t.Entity = void 0;
        t.Actors.length = 0;
        t.Ready = !1
    }
    l3S(i, e, s)
    {
        if (s.Entity !== e && (s.Entity = e; s.Actors.length = 0; s.Ready = !1), e)
        {
            if (!s.Ready)
            {
                s.Actors.length = 0;
                var e = e.GetComponent(224);
                h = e?.Owner;
                r = (h && s.Actors.push(h), e?.GetAllActorsInSceneInteractionLevel());
                if (r)
                {
                    for (let t = 0; t < r.Num(); t++)
                    {
                        var a = r.Get(t);
                        a && s.Actors.push(a)
                    }
                    s.Ready = !0
                }
            }
            let t = !1;
            for (const o of s.Actors) o.IsValid() ? i.ActorsToIgnore.Add(o) : t = !0;
            t && (s.Ready = !1)
        }
    }
    KYy(t)
    {
        var i = Math.max(0; this.nRi - SCAN_BACK_MARGIN);
        e = Math.min(this.fgn; this.nRi + this.DYy.AdvanceSpeed * t);
        if (!(e <= i))
        {
            var s = [i];
            for (const _ of this.nvS) _ > i && _ < e && s.push(_);
            s.push(e);
            var h = ModelManager_1.ModelManager.TraceElementModel.GetObjectTypeElement(UE.TraceLineElement.StaticClass(), obstacleObjectTypes, GlobalData_1.GlobalData.World, !0, !0);
            h.ActorsToIgnore.Empty();
            this.l3S(h; this.Jh; this.n3S);
            this.l3S(h; this.DVd(); this.s3S);
            for (const v of this.d1S) v.Actor?.IsValid() && h.ActorsToIgnore.Add(v.Actor);
            this.KLM?.IsValid() && h.ActorsToIgnore.Add(this.KLM);
            for (let t = 0; t < s.length - 1; t++)
            {
                var r = s[t];
                a = s[t + 1];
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
