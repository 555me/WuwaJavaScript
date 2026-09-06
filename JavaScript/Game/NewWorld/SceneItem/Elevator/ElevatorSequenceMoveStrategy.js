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
Global_1 = require("../../../Global");
SequenceDriveHelper_1 = require("../RefCompController/SequenceDriveHelper");
IElevatorMoveStrategy_1 = require("./IElevatorMoveStrategy");
class ElevatorSequenceMoveStrategy extends IElevatorMoveStrategy_1.ElevatorMoveStrategyBase
{
    constructor()
    {
        super(...arguments);
        this.qv0 = void 0;
        this.Gv0 = void 0;
        this.Ov0 = 0;
        this.Fv0 = 0;
        this.IDy = 0;
        this.jv0 = void 0;
        this.$v0 = [];
        this.Wv0 = 0;
        this.Wyy = void 0;
        this.Qv0 = !1;
        this.Xv0 = 0;
        this.nBy = !1;
        this.sBy = [];
        this.aBy = new Map;
        this.SNy = !1
    }
    get IsInitializing()
    {
        return this.SNy
    }
    InitFromConfig(e, t, i, r, o)
    {
        this.Ctx = t, e.StayPositions && 0 < e.StayPositions.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "Sequence电梯不应配置StayPositions, 已跳过", ["EntityConfigId", t.EntityConfigId])
    }
    OnInit()
    {
        this.zv0()
    }
    OnStart(e)
    {
        this.SNy = !0;
        this.Jv0(() =>
        {
            this.SNy = !1, e()
        })
    }
    OnClear()
    {
        super.OnClear();
        this.SNy = !1;
        this.hBy();
        this.sBy.length = 0;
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
    GetPlayingSequenceActor()
    {
        return this.qv0
    }
    $Iy(e)
    {
        var t;
        i = this.qv0?.SequencePlayer;
        i && ((t = new UE.MovieSceneSequencePlaybackParams).Time = e; t.PositionType = 1; t.UpdateMethod = 1; i.SetPlaybackPosition(t))
    }
    TDy(e)
    {
        var t = this.qv0?.SequencePlayer;
        t && t.PlayToSeconds(e)
    }
    WIy(e)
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
    iy0(e)
    {
        var t;
        this.qv0 && this.Gv0 ? (e = e * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || (t = Math.abs(this.Fv0 - this.Ov0), e + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? (this.Ov0 = this.Fv0; this.IDy = 0; this.TDy(this.Ov0)) : (e = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(e; this.IDy, t); this.IDy = e.NextAccumulated, void 0 !== e.Step && (e.Step + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? this.Ov0 = this.Fv0 : (t = this.Fv0 > this.Ov0 ? 1 : -1; this.Ov0 += e.Step * t); this.TDy(this.Ov0)))) : (this.Ov0 = this.Fv0, Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "TickSequenceMove: ElevatorSequenceActor 或 ElevatorSequence 异常丢失", ["EntityConfigId";
this.Ctx.EntityConfigId]))
    }
    ay0(e)
    {
        var t;
        this.Ov0 = this.Fv0;
        this.TDy(this.Fv0);
        this.Qv0 && (this.Qv0 = !1; t = this._y0(); this.Ov0 = t; this.Fv0 = this.Xv0; this.IDy = 0; this.$Iy(t), !this.sy0(this.Ov0; this.Fv0)) || (this.hBy(), e())
    }
    cy0(e)
    {
        var t;
        return this.qv0 && this.Gv0 ? void 0 === (t = SequenceDriveHelper_1.SequenceDriveHelper.GetMarkTimeInSeconds(this.Gv0, e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "PlayElevatorSequence Mark配置非法", ["EntityConfigId";
this.Ctx.EntityConfigId], ["CurFloor";
this.Ctx.CurFloor], ["TargetFloor";
this.Ctx.TargetFloor], ["TargetMark", e], ["SeqPlayedTime";
this.Ov0], ["SeqTargetTime";
this.Fv0]), !1) : (this.Ctx.IsAnnular && this.qv0 && t < this.Ov0 - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? (this.Qv0 = !0; this.Xv0 = t; this.Fv0 = this.my0()) : (this.Qv0 = !1; this.Fv0 = t), !(this.IDy = 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "PlayElevatorSequence ElevatorSequenceActor未就绪", ["EntityConfigId";
this.Ctx.EntityConfigId], ["CurFloor";
this.Ctx.CurFloor], ["TargetFloor";
this.Ctx.TargetFloor], ["TargetMark", e], ["SeqPlayedTime";
this.Ov0], ["SeqTargetTime";
this.Fv0]), !1)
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
        return Math.abs(e - t) <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON
    }
    lBy()
    {
        this.sBy.length = 0;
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
            r = e.GetAllSpawnedObjects();
            if (r)
                for (let e = 0; e < r.Num(); e++) i(r.Get(e));
            t = this.Ctx.Entity.GetComponent(181)?.GetAllRefActors();
            if (t)
                for (const s of t) i(s);
            for (const n of o) n.SetTickGroup(5);
            this.sBy.push(n)
        }
    }
    _By()
    {
        if (!this.nBy)
        {
            this.nBy = !0;
            this.aBy.clear();
            for (const e of this.sBy) e?.IsValid() && (this.aBy.set(e, e.VisibilityBasedAnimTickOption); e.VisibilityBasedAnimTickOption = 0)
        }
    }
    hBy()
    {
        if (this.nBy)
        {
            this.nBy = !1;
            for (var [e, t] of this.aBy) e?.IsValid() && (e.VisibilityBasedAnimTickOption = t);
            this.aBy.clear()
        }
    }
    ey0()
    {
        if (this.Kyy(); this.Wv0 += 1; this.qv0)
        {
            var e = this.qv0.SequencePlayer;
            e?.Stop();
            this.WIy(e);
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
            const r = ++this.Wv0;
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LevelSequence; e =>
            {
                r === this.Wv0 && (e?.IsValid() ? t(e) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "Sequence异步加载失败", ["EntityConfigId";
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
            this.lBy()
        }
        return !0
    }
    Qyy(e)
    {
        this.Kyy();
        const t = this.Ctx.Entity.GetComponent(181);
        var i;
        t ? t.AllActorReady ? e() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "Sequence电梯引用Actor未全部就绪, 等待加载完成", ["EntityConfigId";
this.Ctx.EntityConfigId]); this.Wyy = i = () =>
        {
            t.AllActorReady && (this.Kyy(), e())
        }, t.AddOnRefActorReadyCallback(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "Sequence电梯不存在SceneItemReferenceComponent", ["EntityConfigId";
this.Ctx.EntityConfigId])
    }
    Kyy()
    {
        this.Wyy && (this.Ctx.Entity.GetComponent(181)?.RemoveOnRefActorReadyCallback(this.Wyy); this.Wyy = void 0)
    }
    zv0()
    {
        this.$v0 = [];
        var e = this.Ctx.Entity.GetComponent(181);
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
        const r = this.Ctx.CurFloor;
        o = this.$v0[r - 1];
        o ? this.Cy0(t =>
        {
            this.Qyy(() =>
            {
                var e;
                this.py0(t) && (void 0 === (e = SequenceDriveHelper_1.SequenceDriveHelper.GetMarkTimeInSeconds(t, o)) ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "JumpElevatorSequenceToInitFloor Mark配置非法", ["EntityConfigId";
this.Ctx.EntityConfigId], ["Mark", o]) : (this.Ov0 = e; this.Fv0 = e; this.TDy(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "JumpElevatorSequenceToInitFloor 完成", ["EntityConfigId";
this.Ctx.EntityConfigId], ["InitFloor", r], ["TargetTime", e]); 688751696 === this.Ctx.EntityConfigId && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "JumpElevatorSequenceToInitFloor 完成", ["EntityConfigId";
this.Ctx.EntityConfigId], ["InitFloor", r], ["TargetTime", e], ["实体坐标", Vector_1.Vector.Create(this.Ctx.ActorComp?.Owner?.D_K2_GetActorLocation())], ["角色坐标", Vector_1.Vector.Create(Global_1.Global.BaseCharacter?.D_K2_GetActorLocation())]))), i?.()
            })
        }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "JumpElevatorSequenceToInitFloor 找不到初始楼层对应Mark", ["EntityConfigId";
this.Ctx.EntityConfigId], ["InitFloor", r]), i?.())
    }
    oP0(e, t)
    {
        this.$v0[e - 1] ? this.Cy0(e =>
        {
            this.Qyy(() =>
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
        this._By()
    }
}
exports.ElevatorSequenceMoveStrategy = ElevatorSequenceMoveStrategy;
//# sourceMappingURL=ElevatorSequenceMoveStrategy.js.map
