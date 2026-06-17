"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ElevatorSequenceMoveStrategy = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IElevatorMoveStrategy_1 = require("./IElevatorMoveStrategy"),
    ELEVATOR_SEQUENCE_TAG = new UE.FName("Elevator"),
    SEQUENCE_TIME_EPSILON = .001;
class ElevatorSequenceMoveStrategy extends IElevatorMoveStrategy_1.ElevatorMoveStrategyBase {
    constructor() {
        super(...arguments), this.Pv0 = void 0, this.Av0 = void 0, this.Uv0 = 0, this.Dv0 = 0, this.xv0 = UE
            .NewArray(UE.Actor), this.qv0 = void 0, this.Gv0 = [], this.Ov0 = 0, this.Nv0 = !1, this.Vv0 = 0
    }
    InitFromConfig(e, t, i, o, r) {
        this.Ctx = t, e.StayPositions && 0 < e.StayPositions.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "SceneItem", 79, "Sequence电梯不应配置StayPositions, 已跳过", ["EntityConfigId", t.EntityConfigId])
    }
    OnInit() {
        this.jv0()
    }
    OnStart(e) {
        this.$v0(() => {
            e()
        })
    }
    OnClear() {
        super.OnClear(), this.Kv0()
    }
    TickMove(e) {
        this.Xv0(e)
    }
    CheckAndFinishMove(e) {
        this.Zv0(this.Uv0, this.Dv0) && this.ey0(e)
    }
    PrepareMoveToFloor(e) {
        this.Rb0(this.Ctx.TargetFloor, e)
    }
    GetFloorCount() {
        return this.Gv0.length
    }
    GetMoveDuration() {
        var e = Math.abs(this.Dv0 - this.Uv0);
        return e > CommonDefine_1.THOUSAND ? CommonDefine_1.THOUSAND : e
    }
    Xv0(e) {
        var t;
        this.Pv0 && this.Av0 ? (e = e * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || (t = Math.abs(this
            .Dv0 - this.Uv0), e + SEQUENCE_TIME_EPSILON >= t ? this.Uv0 = this.Dv0 : (t = this.Dv0 >
            this.Uv0 ? 1 : -1, this.Uv0 += e * t), this.Pv0.SequencePlayer?.PlayToSeconds(this.Uv0)) : (this
            .Uv0 = this.Dv0, Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "TickSequenceMove: ElevatorSequenceActor 或 ElevatorSequence 异常丢失", ["EntityConfigId", this
                    .Ctx.EntityConfigId
                ]))
    }
    ey0(e) {
        var t;
        this.Uv0 = this.Dv0, this.Pv0?.SequencePlayer?.PlayToSeconds(this.Dv0), this.Nv0 && (this.Nv0 = !1, t =
            this.ry0(), this.Uv0 = t, this.Dv0 = this.Vv0, this.Pv0?.SequencePlayer?.PlayToSeconds(t), !this
            .Zv0(this.Uv0, this.Dv0)) || e()
    }
    ny0(e) {
        var t;
        return this.Pv0 && this.Av0 ? void 0 === (t = this.sy0(this.Av0, e)) ? (Log_1.Log.CheckError() && Log_1
            .Log.Error("SceneItem", 79, "PlayElevatorSequence Mark配置非法", ["EntityConfigId", this.Ctx
                    .EntityConfigId
                ], ["CurFloor", this.Ctx.CurFloor], ["TargetFloor", this.Ctx.TargetFloor], ["TargetMark",
                e], ["SeqPlayedTime", this.Uv0], ["SeqTargetTime", this.Dv0]), !1) : (this.Ctx.IsAnnular &&
            this.Pv0 && t < this.Uv0 - SEQUENCE_TIME_EPSILON ? (this.Nv0 = !0, this.Vv0 = t, this.Dv0 = this
                .ay0()) : (this.Nv0 = !1, this.Dv0 = t), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "SceneItem", 79, "PlayElevatorSequence ElevatorSequenceActor未就绪", ["EntityConfigId", this
                .Ctx.EntityConfigId
            ], ["CurFloor", this.Ctx.CurFloor], ["TargetFloor", this.Ctx.TargetFloor], ["TargetMark",
            e], ["SeqPlayedTime", this.Uv0], ["SeqTargetTime", this.Dv0]), !1)
    }
    sy0(e, t) {
        var i = e.GetMovieScene();
        if (i) {
            var o = i.TickResolution;
            if (o.Numerator)
                for (let e = 0; e < i.MarkedFrames.Num(); e++) {
                    var r = i.MarkedFrames.Get(e);
                    if (r.Label === t) return r.FrameNumber.Value * o.Denominator / o.Numerator
                }
        }
    }
    ry0() {
        var e;
        return this.Pv0?.SequencePlayer ? ((e = this.Pv0.SequencePlayer.GetStartTime())
            .Time.FrameNumber.Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator : 0
    }
    ay0() {
        var e;
        return this.Pv0?.SequencePlayer ? ((e = this.Pv0.SequencePlayer.GetEndTime())
            .Time.FrameNumber.Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator : 0
    }
    hy0(e) {
        var t = this.Gv0[this.Ctx.CurFloor - 1];
        if (t) return this.sy0(e, t)
    }
    ly0() {
        if (this.Pv0) {
            let e = new UE.VectorDouble;
            var t = (0, puerts_1.$ref)(e);
            this.Pv0.GetSequence()
                ?.D_GetCenterOffset(t) ? e = (0, puerts_1.$unref)(t) : e.Set(0, 0, 0), this.Pv0
                .bOverrideInstanceData = !0, this.Pv0.DefaultInstanceData?.IsA(UE
                    .DefaultLevelSequenceInstanceData.StaticClass()) && (this.Pv0.DefaultInstanceData
                    .TransformOrigin = new UE.Transform(e.op_ToVector()))
        }
    }
    Zv0(e, t) {
        return Math.abs(e - t) <= SEQUENCE_TIME_EPSILON
    }
    Kv0() {
        if (this.Ov0 += 1, this.Pv0) {
            this.Pv0.SequencePlayer?.Stop();
            const e = this.Pv0;
            TimerSystem_1.TimerSystem.Next(() => {
                ActorSystem_1.ActorSystem.Put("GamePlayElevatorComponent.ReleaseElevatorSequenceActor",
                    e)
            }), this.Pv0 = void 0
        }
        this.Av0 = void 0, this.xv0.Empty()
    }
    _y0(t) {
        const i = this.qv0?.SequencePath;
        if (i) {
            const o = ++this.Ov0;
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LevelSequence, e => {
                o === this.Ov0 && (e?.IsValid() ? t(e) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SceneItem", 79, "Sequence异步加载失败", ["EntityConfigId", this.Ctx
                        .EntityConfigId
                    ], ["SequencePath", i]))
            })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79, "LoadSequenceAsync 缺少SequencePath", [
            "EntityConfigId", this.Ctx.EntityConfigId
        ])
    }
    uy0(e) {
        if (!this.Pv0) {
            if (this.Kv0(), this.Av0 = e, this.Pv0 = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor
                    .StaticClass(), new UE.TransformDouble, void 0, !1), !this.Pv0) return Log_1.Log
            .CheckError() && Log_1.Log.Error("SceneItem", 79, "获取LevelSequenceActor失败", [
                "EntityConfigId", this.Ctx.EntityConfigId
            ]), !1;
            this.Pv0.SetSequence(e), this.ly0(), this.xv0.Add(this.Ctx.ActorComp.Owner), this.Pv0
                .SetBindingByTag(ELEVATOR_SEQUENCE_TAG, this.xv0, !1), this.xv0.Empty(), this.Uv0 = this.hy0(
                e) ?? this.ry0(), this.Pv0.SequencePlayer?.PlayToSeconds(this.Uv0)
        }
        return !0
    }
    jv0() {
        this.Gv0 = [];
        var e = this.Ctx.Entity.GetComponent(177);
        if (this.qv0 = e?.GetLiftFloorSeqMarkConfig?.(), this.qv0?.SequencePath && this.qv0.FloorMarks
            ?.length) {
            var t = [...this.qv0.FloorMarks].filter(e => e?.Floor && e.Mark)
                .sort((e, t) => e.Floor - t.Floor);
            if (0 === t.length) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "FloorSeqMarkConfig中无有效楼层配置", ["EntityConfigId", this.Ctx.EntityConfigId]);
            else {
                for (let e = 0; e < t.length; e++) {
                    var i = e + 1;
                    if (t[e].Floor !== i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                        "FloorSeqMarkConfig楼层配置非法, Floor必须从1开始且连续递增", ["EntityConfigId", this.Ctx
                            .EntityConfigId
                        ], ["ExpectedFloor", i], ["ActualFloor", t[e].Floor]))
                }
                this.Gv0 = t.map(e => e.Mark)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
            "UseFloorSeqMarkMapping开启但SceneItemReferenceComponent映射配置缺失", ["EntityConfigId", this.Ctx
                .EntityConfigId
            ])
    }
    $v0(t) {
        const i = this.Ctx.CurFloor,
            o = this.Gv0[i - 1];
        o ? this._y0(e => {
            this.uy0(e) && (void 0 === (e = this.sy0(e, o)) ? Log_1.Log.CheckError() && Log_1.Log.Error(
                "SceneItem", 79, "JumpElevatorSequenceToInitFloor Mark配置非法", ["EntityConfigId",
                    this.Ctx.EntityConfigId
                ], ["Mark", o]) : (this.Uv0 = e, this.Dv0 = e, this.Pv0.SequencePlayer
                ?.PlayToSeconds(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79,
                    "JumpElevatorSequenceToInitFloor 完成", ["EntityConfigId", this.Ctx
                        .EntityConfigId
                    ], ["InitFloor", i], ["TargetTime", e]))), t?.()
        }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 79,
            "JumpElevatorSequenceToInitFloor 找不到初始楼层对应Mark", ["EntityConfigId", this.Ctx
            .EntityConfigId], ["InitFloor", i]), t?.())
    }
    Rb0(e, t) {
        this.Gv0[e - 1] ? this._y0(e => {
            this.uy0(e) && t()
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79, "电梯楼层-SeqMark映射缺少目标楼层Mark", [
            "EntityConfigId", this.Ctx.EntityConfigId
        ], ["CurFloor", this.Ctx.CurFloor], ["TargetFloor", e], ["FloorSeqMarkCount", this.Gv0.length])
    }
    OnBeforeEnterMoving() {
        var e = this.Ctx.TargetFloor,
            t = this.Gv0[e - 1];
        return t ? this.ny0(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
            "OnBeforeEnterMoving Failed, Missing Target Mark", ["EntityConfigId", this.Ctx
                .EntityConfigId
            ], ["CurFloor", this.Ctx.CurFloor], ["TargetFloor", e], ["FloorSeqMarkCount", this.Gv0
                .length
            ]), !1)
    }
}
exports.ElevatorSequenceMoveStrategy = ElevatorSequenceMoveStrategy;
//# sourceMappingURL=ElevatorSequenceMoveStrategy.js.map
