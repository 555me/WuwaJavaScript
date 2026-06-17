"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ElevatorNormalMoveStrategy = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    IElevatorMoveStrategy_1 = require("./IElevatorMoveStrategy"),
    MIN_SPEED = 1,
    NORMALIZE = .01,
    DELTATIMECHANGEVALUE = 10,
    ACCELERATETIMERADIO = 1.5;
class ElevatorNormalMoveStrategy extends IElevatorMoveStrategy_1.ElevatorMoveStrategyBase {
    constructor() {
        super(...arguments), this.mun = [], this.Igo = Vector_1.Vector.Create(0, 0, 0), this.J_n = Vector_1
            .Vector.Create(0, 0, 0), this.W1u = Vector_1.Vector.Create(0, 0, 0), this.Q1u = Vector_1.Vector
            .Create(0, 0, 0), this.K1u = Vector_1.Vector.Create(0, 0, 0), this.z_n = Vector_1.Vector.Create(0,
                0, 0), this.Z_n = Vector_1.Vector.Create(0, 0, 0), this.cz = Vector_1.Vector.Create(0, 0, 0),
            this.kRe = Vector_1.Vector.Create(0, 0, 0), this.iun = Vector_1.Vector.Create(0, 0, 0), this.run =
            Vector_1.Vector.Create(0, 0, 0), this.oun = Vector_1.Vector.Create(0, 0, 0), this.sun = -0, this
            .lun = -0, this.Y1u = "Default", this.X1u = !1, this.z1u = !1, this.J1u = !1, this.QEo = 0, this
            .Z1u = 0, this.euu = 0, this.Fid = void 0, this.Nid = 0, this.Vid = 0
    }
    InitFromConfig(t, i, s, e, h) {
        if (this.Ctx = i, t.StayPositions)
            for (const o of t.StayPositions) this.mun.push(Vector_1.Vector.Create(o.X ? s + o.X : s, o.Y ? e + o
                .Y : e, o.Z ? h + o.Z : h))
    }
    OnInit() {}
    OnStart(t) {
        t()
    }
    OnClear() {
        super.OnClear()
    }
    OnEnterMovePhase() {
        this.suu(), this.auu()
    }
    TickMove(t) {
        this.iuu(), this.Swr(t), this.ruu(() => this.z1u, () => this.K1u, "关卡.事件.电梯.开始传送", t => {
            this.z1u = t
        }), this.ruu(() => this.J1u, () => this.Q1u, "关卡.事件.电梯.传送结束", t => {
            this.J1u = t
        })
    }
    CheckAndFinishMove(t) {
        var i = this.luu(),
            s = this.Ctx.ActorComp.ActorLocationProxy;
        i.Subtraction(s, this.cz), !this.cz.IsNearlyZero(.01) && 0 < this.cz.DotProduct(this.iun) || this.ty0(t)
    }
    GetFloorCount() {
        return this.mun.length
    }
    GetMoveDuration() {
        this.Igo.Subtraction(this.J_n, this.cz);
        var t = this.cz.Size();
        let i = 0;
        return (i = "CustomSpeed" === this.Y1u ? this.Vid - UE.GameplayStatics.GetTimeSeconds(this.Ctx.ActorComp
                    .Owner) + this.Nid : this.Ctx.UniformMovement ? t / CommonDefine_1.MTOCM / this.Ctx
                .MaxSpeed : ACCELERATETIMERADIO * t / CommonDefine_1.MTOCM / this.Ctx.MaxSpeed) < 0 ? 0 : i >
            CommonDefine_1.THOUSAND ? CommonDefine_1.THOUSAND : i
    }
    GetMoveType() {
        return this.Y1u
    }
    GetTeleportEndPosition() {
        return this.Q1u
    }
    SetPathMoveStartTimeStamp(t) {
        this.Nid = t
    }
    StartMoveByDefault() {
        this.Tb0("Default")
    }
    StartMoveByTeleport(t, i, s, e) {
        this.Tb0("Teleport"), this.X1u = s, this.z1u = s, this.J1u = s, this.QEo = t, this.Z1u = i, this.euu = e
    }
    StartMoveByCurve(t, i) {
        this.Tb0("CustomSpeed"), StringUtils_1.StringUtils.IsBlank(t) || (this.Fid = ResourceSystem_1
            .ResourceSystem.Load(t, UE.CurveFloat)), this.Vid = i
    }
    Tb0(t) {
        this.Y1u = t, this.X1u = !1, this.z1u = !1, this.J1u = !1, this.QEo = 0, this.Z1u = 0, this.euu = 0,
            this.Fid = void 0, this.Vid = 0
    }
    luu() {
        return "Teleport" === this.Y1u && 1 === this.Ctx.State ? this.W1u : this.J_n
    }
    ty0(t) {
        var i = this.luu();
        this.oun.DeepCopy(Vector_1.Vector.ZeroVectorProxy), this.run.DeepCopy(Vector_1.Vector.ZeroVectorProxy),
            this.Ctx.ActorComp.SetActorLocation(i.ToUeVector()), this.lun = 0, t()
    }
    suu() {
        if (this.Igo.DeepCopy(this.mun[this.Ctx.CurFloor - 1]), this.J_n.DeepCopy(this.mun[this.Ctx
                .TargetFloor - 1]), this.J_n.Subtraction(this.Igo, this.iun), "Teleport" === this.Y1u && 2 !==
            this.Ctx.State) {
            var t = this.iun.Size(),
                i = t / 2;
            if (this.QEo > i || this.Z1u > i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                79, "传送电梯位置偏移配置非法, 偏移超过移动距离的一半", ["EntityConfigId", this.Ctx.EntityConfigId], [
                    "CurFloor", this.Ctx.CurFloor
                ], ["TargetFloor", this.Ctx.TargetFloor], ["State", this.Ctx.State], ["MoveType",
                    this.Y1u
                ], ["StartOffset", this.QEo], ["EndOffset", this.Z1u], ["MoveLength", this.iun
                .Size()]));
            this.iun.Multiply(this.QEo / t, this.W1u)
                .AdditionEqual(this.Igo), this.X1u && this.iun.Multiply(this.euu / t, this.K1u)
                .AdditionEqual(this.Igo), this.iun.Multiply(this.Z1u / t, this.Q1u)
                .SubtractionEqual(this.J_n)
                .MultiplyEqual(-1)
        }
        this.sun = this.iun.Size()
    }
    auu() {
        "CustomSpeed" !== this.Y1u && (this.cz.DeepCopy(this.iun), this.cz.Normalize(NORMALIZE), this.cz
            .Multiply(this.Ctx.MaxSpeed * CommonDefine_1.MTOCM, this.z_n), this.cz.Multiply(MIN_SPEED *
                CommonDefine_1.MTOCM, this.Z_n), this.Ctx.UniformMovement ? this.oun.DeepCopy(this.Wun()) :
            this.run.DeepCopy(this.jun()))
    }
    _uu() {
        var t = this.Igo,
            i = this.J_n,
            s = this.Ctx.ActorComp.ActorLocationProxy,
            e = this.sun;
        const h = Vector_1.Vector.DistSquared(s, t);
        t = MathUtils_1.MathUtils.Bisection(t => t * t > h, 0, h, 1);
        const o = Vector_1.Vector.DistSquared(s, i);
        s = MathUtils_1.MathUtils.Bisection(t => t * t > o, 0, o, 1);
        0 !== this.run.SizeSquared() && t > 1 / CommonDefine_1.FOUR * e && s > 1 / CommonDefine_1.FOUR * e &&
            this.run.DeepCopy(Vector_1.Vector.ZeroVectorProxy), 0 === this.run.SizeSquared() && s < 1 /
            CommonDefine_1.FOUR * e && this.run.DeepCopy(this.jun()
                .MultiplyEqual(CommonDefine_1.NEGATIVEONE))
    }
    iuu() {
        this.Ctx.UniformMovement || "CustomSpeed" === this.Y1u || this._uu()
    }
    Swr(t) {
        (!this.lun || Math.abs(t - this.lun) > DELTATIMECHANGEVALUE) && (this.lun = t);
        var i, s, t = this.Ctx.ActorComp,
            e = this.lun * MathUtils_1.MathUtils.MillisecondToSecond;
        "CustomSpeed" === this.Y1u ? (s = UE.GameplayStatics.GetTimeSeconds(this.Ctx.ActorComp.Owner) - this
            .Nid, s = MathUtils_1.MathUtils.Clamp(s / this.Vid, 0, 1), i = this.Fid ? this.Fid
            .GetFloatValue(s) : s, 1 <= s ? t.SetActorLocation(this.J_n.ToUeVector()) : (Vector_1.Vector
                .Lerp(this.Igo, this.J_n, i, this.kRe), t.SetActorLocation(this.kRe.ToUeVector()))) : (this
            .cz.DeepCopy(this.run), this.cz.MultiplyEqual(e), this.oun.Addition(this.cz, this.kRe), s = this
            .kRe, this.Z_n.SizeSquared() > s.SizeSquared() || s.DotProduct(this.oun) < 0 ? this.oun
            .DeepCopy(this.Z_n) : this.z_n.SizeSquared() < s.SizeSquared() ? this.oun.DeepCopy(this.z_n) :
            this.oun.AdditionEqual(this.cz), this.cz.DeepCopy(this.oun), this.cz.MultiplyEqual(e), this.kRe
            .DeepCopy(t.ActorLocationProxy), this.kRe.AdditionEqual(this.cz), t.SetActorLocation(this.kRe
                .ToUeVector()))
    }
    Wun() {
        return this.J_n.Subtraction(this.Igo, this.cz), this.cz.Normalize(NORMALIZE), this.cz.MultiplyEqual(this
            .Ctx.MaxSpeed * CommonDefine_1.MTOCM), this.cz
    }
    jun() {
        var t = this.Igo,
            t = (this.J_n.Subtraction(t, this.cz), this.cz.Size());
        return this.cz.Normalize(NORMALIZE), this.cz.MultiplyEqual(this.Ctx.MaxSpeed * CommonDefine_1.MTOCM *
            this.Ctx.MaxSpeed * CommonDefine_1.MTOCM * 2 / t), this.cz
    }
    ruu(t, i, s, e) {
        t() && (t = this.Ctx.ActorComp, i = i(), t = t.ActorLocationProxy, i.Subtraction(t, this.cz), this.cz
            .MultiplyEqual(this.iun), 0 <= this.cz.X && 0 <= this.cz.Y && 0 <= this.cz.Z || ((i =
                    GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(s)) && EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, i), e(!1)))
    }
}
exports.ElevatorNormalMoveStrategy = ElevatorNormalMoveStrategy;
//# sourceMappingURL=ElevatorNormalMoveStrategy.js.map
