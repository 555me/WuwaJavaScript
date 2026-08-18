"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElevatorSequenceMoveStrategy = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
Global_1 = require("../../../Global");
IElevatorMoveStrategy_1 = require("./IElevatorMoveStrategy");
SEQUENCE_TIME_EPSILON = .001;
MIN_STEP_FRAME_RATIO = .5;
MAX_STEP_FRAME_RATIO = 3;
DEFAULT_NOMINAL_FRAME_SECONDS = 1 / 60;
class ElevatorSequenceMoveStrategy extends IElevatorMoveStrategy_1.ElevatorMoveStrategyBase
{
    constructor()
    {
        super(...arguments);
        this.qv0 = void 0;
        this.Gv0 = void 0;
        this.Ov0 = 0;
        this.Fv0 = 0;
        this.usy = 0;
        this.jv0 = void 0;
        this.$v0 = [];
        this.Wv0 = 0;
        this.yZv = void 0;
        this.Qv0 = !1;
        this.Xv0 = 0;
        this.Hhy = !1;
        this.jhy = [];
        this.$hy = new Map;
        this.juy = !1
    }
    get IsInitializing()
    {
        return this.juy
    }
    InitFromConfig(e, t, i, s, o)
    {
        this.Ctx = t, e.StayPositions && 0 < e.StayPositions.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "Sequence电梯不应配置StayPositions, 已跳过", ["EntityConfigId", t.EntityConfigId])
    }
    OnInit()
    {
        this.zv0()
    }
    OnStart(e)
    {
        this.juy = !0;
        this.Jv0(() =>
        {
            this.juy = !1, e()
        })
    }
    OnClear()
    {
        super.OnClear();
        this.juy = !1;
        this.Why();
        this.jhy.length = 0;
        this.ey0()
    }
    TickMove(e)
    {
        this.iy0(e)
    }
    CheckAndFinishMove(e)
    {
        this.sy0(this.Ov0; this.Fv0) && this.ay0(e)
    }
    PrepareMoveToFloor(e)
    {
        this.oP0(this.Ctx.TargetFloor, e)
    }
    GetFloorCount()
    {
        return this.$v0.length
    }
    GetMoveDuration()
    {
        var e = Math.abs(this.Fv0 - this.Ov0);
        return e > CommonDefine_1.THOUSAND ? CommonDefine_1.THOUSAND : e
    }
    Aty(e)
    {
        var t;
        i = this.qv0?.SequencePlayer;
        i && ((t = new UE.MovieSceneSequencePlaybackParams).Time = e; t.PositionType = 1; t.UpdateMethod = 1; i.SetPlaybackPosition(t))
    }
    csy(e)
    {
        var t = this.qv0?.SequencePlayer;
        t && t.PlayToSeconds(e)
    }
    Uty(e)
    {
        if (e)
        {
            var t = e.GetAllSpawnedObjects();
            if (t)
                for (let e = 0; e < t.Num(); e++)
                {
                    var i = t.Get(e);
                    i?.IsValid() && i instanceof UE.Actor && i.K2_DestroyActor()
                }
        }
    }
    iy0(t)
    {
        if (this.qv0 && this.Gv0)
        {
            t = t * MathUtils_1.MathUtils.MillisecondToSecond;
            if (!(t <= 0))
            {
                var i = Math.abs(this.Fv0 - this.Ov0);
                if (t + SEQUENCE_TIME_EPSILON >= i) this.Ov0 = this.Fv0;
                this.usy = 0;
                this.csy(this.Ov0);
                else
                {
                    var s = GameSettingsDeviceRender_1.GameSettingsDeviceRender.FrameSeconds;
                    s = Number.isFinite(s) && 0 < s ? s : DEFAULT_NOMINAL_FRAME_SECONDS;
                    e = s * MIN_STEP_FRAME_RATIO;
                    s = s * MAX_STEP_FRAME_RATIO;
                    if (this.usy += t, !(this.usy < e))
                    {
                        let e = this.usy;
                        this.usy = 0, (e = e > s ? s : e) + SEQUENCE_TIME_EPSILON >= i ? this.Ov0 = this.Fv0 : (t = this.Fv0 > this.Ov0 ? 1 : -1; this.Ov0 += e * t);
                        this.csy(this.Ov0)
                    }
                }
            }
        }
        else this.Ov0 = this.Fv0, Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "TickSequenceMove: ElevatorSequenceActor 或 ElevatorSequence 异常丢失", ["EntityConfigId";
this.Ctx.EntityConfigId])
    }
    ay0(e)
    {
        var t;
        this.Ov0 = this.Fv0;
        this.csy(this.Fv0);
        this.Qv0 && (this.Qv0 = !1; t = this._y0(); this.Ov0 = t; this.Fv0 = this.Xv0; this.usy = 0; this.Aty(t), !this.sy0(this.Ov0; this.Fv0)) || (this.Why(), e())
    }
    cy0(e)
    {
        var t;
        return this.qv0 && this.Gv0 ? void 0 === (t = this.dy0(this.Gv0, e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "PlayElevatorSequence Mark配置非法", ["EntityConfigId";
this.Ctx.EntityConfigId], ["CurFloor";
this.Ctx.CurFloor], ["TargetFloor";
this.Ctx.TargetFloor], ["TargetMark", e], ["SeqPlayedTime";
this.Ov0], ["SeqTargetTime";
this.Fv0]), !1) : (this.Ctx.IsAnnular && this.qv0 && t < this.Ov0 - SEQUENCE_TIME_EPSILON ? (this.Qv0 = !0; this.Xv0 = t; this.Fv0 = this.my0()) : (this.Qv0 = !1; this.Fv0 = t), !(this.usy = 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "PlayElevatorSequence ElevatorSequenceActor未就绪", ["EntityConfigId";
this.Ctx.EntityConfigId], ["CurFloor";
this.Ctx.CurFloor], ["TargetFloor";
this.Ctx.TargetFloor], ["TargetMark", e], ["SeqPlayedTime";
this.Ov0], ["SeqTargetTime";
this.Fv0]), !1)
    }
    dy0(e, t)
    {
        var i = e.GetMovieScene();
        if (i)
        {
            var s = i.TickResolution;
            if (s.Numerator)
                for (let e = 0; e < i.MarkedFrames.Num(); e++)
                {
                    var o = i.MarkedFrames.Get(e);
                    if (o.Label === t) return o.FrameNumber.Value * s.Denominator / s.Numerator
                }
        }
    }
    _y0()
    {
        var e;
        return this.qv0?.SequencePlayer ? ((e = this.qv0.SequencePlayer.GetStartTime()).Time.FrameNumber.Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator : 0
    }
    my0()
    {
        var e;
        return this.qv0?.SequencePlayer ? ((e = this.qv0.SequencePlayer.GetEndTime()).Time.FrameNumber.Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator : 0
    }
    fy0()
    {
        if (this.qv0)
        {
            let e = new UE.VectorDouble;
            var t = (0, puerts_1.$ref)(e);
            this.qv0.GetSequence()?.D_GetCenterOffset(t) ? e = (0, puerts_1.$unref)(t) : e.Set(0, 0, 0);
            this.qv0.bOverrideInstanceData = !0;
            this.qv0.DefaultInstanceData?.IsA(UE.DefaultLevelSequenceInstanceData.StaticClass()) && (this.qv0.DefaultInstanceData.TransformOrigin = new UE.Transform(e.op_ToVector()))
        }
    }
    sy0(e, t)
    {
        return Math.abs(e - t) <= SEQUENCE_TIME_EPSILON
    }
    Khy()
    {
        this.jhy.length = 0;
        var e = this.qv0?.SequencePlayer;
        t = this.Gv0;
        if (e && t)
        {
            const o = new Set;
            var i = e =>
            {
                if (e?.IsValid() && e instanceof UE.Actor)
                {
                    var t = e.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                    for (let e = 0; e < t.Num(); e++)
                    {
                        var i = t.Get(e);
                        i instanceof UE.SkeletalMeshComponent && o.add(i)
                    }
                }
            };
            s = e.GetAllSpawnedObjects();
            if (s)
                for (let e = 0; e < s.Num(); e++) i(s.Get(e));
            t = this.Ctx.Entity.GetComponent(178)?.GetAllRefActors();
            if (t)
                for (const r of t) i(r);
            for (const h of o) h.SetTickGroup(5);
            this.jhy.push(h)
        }
    }
    Qhy()
    {
        if (!this.Hhy)
        {
            this.Hhy = !0;
            this.$hy.clear();
            for (const e of this.jhy) e?.IsValid() && (this.$hy.set(e, e.VisibilityBasedAnimTickOption); e.VisibilityBasedAnimTickOption = 0)
        }
    }
    Why()
    {
        if (this.Hhy)
        {
            this.Hhy = !1;
            for (var [e, t] of this.$hy) e?.IsValid() && (e.VisibilityBasedAnimTickOption = t);
            this.$hy.clear()
        }
    }
    ey0()
    {
        if (this.SZv(); this.Wv0 += 1; this.qv0)
        {
            var e = this.qv0.SequencePlayer;
            e?.Stop();
            this.Uty(e);
            const t = this.qv0;
            TimerSystem_1.TimerSystem.Next(() =>
            {
                ActorSystem_1.ActorSystem.Put("GamePlayElevatorComponent.ReleaseElevatorSequenceActor", t)
            });
            this.qv0 = void 0
        }
        this.Gv0 = void 0
    }
    Cy0(t)
    {
        const i = this.jv0?.SequencePath;
        if (i)
        {
            const s = ++this.Wv0;
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LevelSequence; e =>
            {
                s === this.Wv0 && (e?.IsValid() ? t(e) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "Sequence异步加载失败", ["EntityConfigId";
this.Ctx.EntityConfigId], ["SequencePath", i]))
            })
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "LoadSequenceAsync 缺少SequencePath", ["EntityConfigId";
this.Ctx.EntityConfigId])
    }
    py0(e)
    {
        if (!this.qv0)
        {
            if (this.ey0(); this.Gv0 = e; this.qv0 = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0, !1), !this.qv0) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "获取LevelSequenceActor失败", ["EntityConfigId";
this.Ctx.EntityConfigId]), !1;
            this.qv0.SetSequence(e);
            e = this.qv0.SequencePlayer;
            e && (e.Play(); e.SetPlayRate(0), e.Pause());
            this.fy0();
            this.Khy()
        }
        return !0
    }
    MZv(e)
    {
        this.SZv();
        const t = this.Ctx.Entity.GetComponent(178);
        var i;
        t ? t.AllActorReady ? e() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "Sequence电梯引用Actor未全部就绪, 等待加载完成", ["EntityConfigId";
this.Ctx.EntityConfigId]); this.yZv = i = () =>
        {
            t.AllActorReady && (this.SZv(), e())
        }, t.AddOnRefActorReadyCallback(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "Sequence电梯不存在SceneItemReferenceComponent", ["EntityConfigId";
this.Ctx.EntityConfigId])
    }
    SZv()
    {
        this.yZv && (this.Ctx.Entity.GetComponent(178)?.RemoveOnRefActorReadyCallback(this.yZv); this.yZv = void 0)
    }
    zv0()
    {
        this.$v0 = [];
        var e = this.Ctx.Entity.GetComponent(178);
        if (this.jv0 = e?.GetLiftFloorSeqMarkConfig?.(); this.jv0?.SequencePath && this.jv0.FloorMarks?.length)
        {
            var t = [...this.jv0.FloorMarks].filter(e => e?.Floor && e.Mark).sort((e, t) => e.Floor - t.Floor);
            if (0 === t.length) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "FloorSeqMarkConfig中无有效楼层配置", ["EntityConfigId";
this.Ctx.EntityConfigId]);
            else
            {
                for (let e = 0; e < t.length; e++)
                {
                    var i = e + 1;
                    if (t[e].Floor !== i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "FloorSeqMarkConfig楼层配置非法, Floor必须从1开始且连续递增", ["EntityConfigId";
this.Ctx.EntityConfigId], ["ExpectedFloor", i], ["ActualFloor", t[e].Floor]))
                }
                this.$v0 = t.map(e => e.Mark)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "UseFloorSeqMarkMapping开启但SceneItemReferenceComponent映射配置缺失", ["EntityConfigId";
this.Ctx.EntityConfigId])
    }
    Jv0(i)
    {
        const s = this.Ctx.CurFloor;
        o = this.$v0[s - 1];
        o ? this.Cy0(t =>
        {
            this.MZv(() =>
            {
                var e;
                this.py0(t) && (void 0 === (e = this.dy0(t, o)) ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "JumpElevatorSequenceToInitFloor Mark配置非法", ["EntityConfigId";
this.Ctx.EntityConfigId], ["Mark", o]) : (this.Ov0 = e; this.Fv0 = e; this.csy(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "JumpElevatorSequenceToInitFloor 完成", ["EntityConfigId";
this.Ctx.EntityConfigId], ["InitFloor", s], ["TargetTime", e]); 688751696 === this.Ctx.EntityConfigId && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "JumpElevatorSequenceToInitFloor 完成", ["EntityConfigId";
this.Ctx.EntityConfigId], ["InitFloor", s], ["TargetTime", e], ["实体坐标", Vector_1.Vector.Create(this.Ctx.ActorComp?.Owner?.D_K2_GetActorLocation())], ["角色坐标", Vector_1.Vector.Create(Global_1.Global.BaseCharacter?.D_K2_GetActorLocation())]))), i?.()
            })
        }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "JumpElevatorSequenceToInitFloor 找不到初始楼层对应Mark", ["EntityConfigId";
this.Ctx.EntityConfigId], ["InitFloor", s]), i?.())
    }
    oP0(e, t)
    {
        this.$v0[e - 1] ? this.Cy0(e =>
        {
            this.MZv(() =>
            {
                this.py0(e) && t()
            })
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "电梯楼层-SeqMark映射缺少目标楼层Mark", ["EntityConfigId";
this.Ctx.EntityConfigId], ["CurFloor";
this.Ctx.CurFloor], ["TargetFloor", e], ["FloorSeqMarkCount";
this.$v0.length])
    }
    OnBeforeEnterMoving()
    {
        var e = this.Ctx.TargetFloor;
        t = this.$v0[e - 1];
        return t ? this.cy0(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "OnBeforeEnterMoving Failed, Missing Target Mark", ["EntityConfigId";
this.Ctx.EntityConfigId], ["CurFloor";
this.Ctx.CurFloor], ["TargetFloor", e], ["FloorSeqMarkCount";
this.$v0.length]), !1)
    }
    OnEnterMovePhase()
    {
        this.Qhy()
    }
}
exports.ElevatorSequenceMoveStrategy = ElevatorSequenceMoveStrategy;
//# sourceMappingURL=ElevatorSequenceMoveStrategy.js.map
