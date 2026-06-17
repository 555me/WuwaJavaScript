"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillBehaviorBatchBulletTask = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletPool_1 = require("../Model/BulletPool");
class BatchBulletPositionCircle {
    constructor() {
        this.AngleInterval = 0, this.Center = void 0, this.Clockwise = !0, this.Forward = Vector_1.Vector.Create(),
            this.Radius = 0, this.BeginAngle = 0, this.BeginRotator = 1, this.DistToTarget = 0, this.StartPos =
            void 0
    }
    IsDestroyOnEnd() {
        return !1
    }
    IsSummonChildBullet() {
        return !1
    }
    GetDelay() {
        return 0
    }
    OnBreak() {}
    OnEnd() {}
    async Load() {}
    static Create(t, i) {
        var s = new BatchBulletPositionCircle;
        return s.FromUeConfig(t, i), s
    }
    FromUeConfig(t, i) {
        this.AngleInterval = t.GetBlackboard(i.AngleIntervalKey, 0), this.Center = t.GetBlackboard(i.CenterKey),
            this.Clockwise = i.Clockwise, t.GetBlackboard(i.ForwardKey)
            .Vector(this.Forward), this.Radius = t.GetBlackboard(i.RadiusKey), this.BeginAngle = i.BeginAngle, this
            .BeginRotator = i.BeginRotator, this.DistToTarget = t.GetBlackboard(i.DistToTarget, 0), this.StartPos =
            t.GetBlackboard(i.StartPosKey)
    }
    ToTransform(t) {
        var i = Transform_1.Transform.Create(),
            s = (i.SetLocation(this.Center), Vector_1.Vector.Create()),
            t = this.BeginAngle + t * this.AngleInterval * (this.Clockwise ? 1 : -1);
        return this.Forward.RotateAngleAxis(t, Vector_1.Vector.UpVectorProxy, s), s.MultiplyEqual(this.Radius), i
            .GetLocation()
            .AdditionEqual(s), 1 === this.BeginRotator ? (this.Forward.RotateAngleAxis(t + 90, Vector_1.Vector
                    .UpVectorProxy, s), t = Rotator_1.Rotator.Create(), s.Rotation(t), t.Quaternion(i
            .GetRotation())) : 2 === this.BeginRotator && (t = Rotator_1.Rotator.Create(), s.Normalize(), s
                .Rotation(t), t.Quaternion(i.GetRotation())), i
    }
    ToTargetLocation(t) {
        var i;
        if (t && this.DistToTarget) return i = Vector_1.Vector.Create(), t.GetRotation()
            .GetForwardVector(i), i.MultiplyEqual(this.DistToTarget), this.StartPos ? i.AdditionEqual(this
                .StartPos) : i.AdditionEqual(t.GetLocation()), i
    }
}
class BatchBulletPositionDotMatrix {
    constructor() {
        this.Center = void 0, this.PositionOffset = void 0, this.PositionOffsetScale = 0, this.Rotator = void 0,
            this.RotatorOffset = void 0, this.BeginRotator = 1
    }
    OnBreak() {}
    OnEnd() {}
    async Load() {}
    GetDelay() {
        return 0
    }
    IsDestroyOnEnd() {
        return !1
    }
    IsSummonChildBullet() {
        return !1
    }
    static Create(t, i) {
        var s = new BatchBulletPositionDotMatrix;
        return s.FromUeConfig(t, i), s
    }
    FromUeConfig(t, i) {
        this.Center = t.GetBlackboard(i.CenterKey), this.PositionOffset = new Array;
        var s = i.PositionOffset,
            e = s.Num();
        for (let t = 0; t < e; t++) this.PositionOffset.push(Vector_1.Vector.Create(s.Get(t)));
        this.PositionOffsetScale = i.PositionOffsetScale, this.Rotator = t.GetBlackboard(i.RotatorKey), this
            .RotatorOffset = Rotator_1.Rotator.Create(i.RotatorOffset), this.BeginRotator = i.BeginRotator
    }
    ToTransform(t) {
        var i, s;
        if (!(this.PositionOffset.length <= t)) return (i = Transform_1.Transform.Create())
            .SetLocation(this.Center), i.SetRotation(this.Rotator.Quaternion()), t = this.PositionOffset[t], s =
            Vector_1.Vector.Create(), t.Multiply(this.PositionOffsetScale, s), i.TransformPosition(s, s), i
            .SetLocation(s), 1 === this.BeginRotator && (s.SubtractionEqual(this.Center), s.Normalize(), t =
                Rotator_1.Rotator.Create(), s.Rotation(t), MathUtils_1.MathUtils.ComposeRotator(t, this
                    .RotatorOffset, i.GetRotation())), i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "批量生成子弹失败，生成子弹数量超出 位置偏移 数量")
    }
    ToTargetLocation(t) {}
}
class BatchBulletPositionSpline {
    constructor() {
        this.lcu = void 0, this.md = void 0, this.zie = void 0, this.il = void 0, this.wXt = void 0, this.hwe =
            void 0, this.r1t = 0, this._cu = 0, this.ucu = 0, this.W0d = void 0, this.Q0d = void 0, this.K0d =
            void 0, this.X0d = void 0, this.nx = void 0, this.mcu = !1, this.zDl = !1
    }
    static Create(t, i, s) {
        var e = new BatchBulletPositionSpline;
        return e.fcu(t, i), e.ucu = s.GetInterval(), e.nx = s, e
    }
    fcu(t, i) {
        this.lcu = i.SplineClass.ToAssetPathName(), this.il = t.GetBlackboard(i.StartKey), StringUtils_1.StringUtils
            .IsBlank(i.EndKey) ? this.hwe = t.GetBlackboard(i.RotatorKey) : this.wXt = t.GetBlackboard(i.EndKey),
            this.r1t = t.GetBlackboard(i.DurationKey), this._cu = i.Delay, this.W0d = i.EffectOfEnd
            .ToAssetPathName(), this.Q0d = i.BulletIdOfEnd, this.mcu = i.DestroyAllOnEnd, this.X0d = i
            .BulletIdOnBreak, this.K0d = i.EffectOnBreak.ToAssetPathName(), this.zDl = i.DestroySummonBullet
    }
    async Load() {
        return new Promise(e => {
            ResourceSystem_1.ResourceSystem.LoadAsync(this.lcu, UE.Class, t => {
                var i = Transform_1.Transform.Create(),
                    s = BulletPool_1.BulletPool.CreateVector();
                this.wXt ? (this.wXt.Subtraction(this.il, s), MathUtils_1.MathUtils
                        .LookRotationForwardFirst(s, Vector_1.Vector.UpVectorProxy, i.GetRotation())
                        ) : i.SetRotation(this.hwe.Quaternion()), i.SetLocation(this.il), this.md =
                    ActorSystem_1.ActorSystem.Get(t, i.ToUeTransform()), this.zie = this.md.Spline,
                    this.wXt && (t = this.zie.GetNumberOfSplinePoints() - 1, i = this.zie
                        .D_GetLocationAtSplinePoint(t, 0)
                        .SizeSquared(), t = Vector_1.Vector.DistSquared(this.il, this.wXt), t = Math
                        .sqrt(t / i), s.FromUeVector(Vector_1.Vector.OneVectorProxy), s
                        .MultiplyEqual(t), this.md.D_SetActorScale3D(s.ToUeVector())), BulletPool_1
                    .BulletPool.RecycleVector(s), this.zie.Duration = this.r1t, e()
            })
        })
    }
    OnBreak() {
        this.Y0d(this.K0d, this.X0d)
    }
    OnEnd() {
        this.Y0d(this.W0d, this.Q0d)
    }
    Y0d(t, i) {
        var s, e = StringUtils_1.StringUtils.IsBlank(t),
            r = StringUtils_1.StringUtils.IsBlank(i);
        e && r || (s = this.zie?.D_GetTransformAtTime(this.r1t, 1, !0), e || (e = EffectSystem_1.EffectSystem
            .SpawnEffect(GlobalData_1.GlobalData.World, s, t, "样条批量子弹末尾特效"), EffectSystem_1.EffectSystem
            .SetAdditionTimeScale(15, e, ModelManager_1.ModelManager.CharacterModel
                .InverseSelfCenteredTimeDilation)), r) || (t = this.nx.GetOwner(), e = this.nx.GetSkillId(), r =
            (r = this.nx.GetSkillComponent()
                ?.GetSkill(e))
            ?.SkillBehaviorAnimNotifyMessageId || r?.MNc, BulletUtil_1.BulletUtil.CreateBulletFromAN(t, i, s, e,
                !1, r)), ActorSystem_1.ActorSystem.Put("样条曲线批量子弹", this.md), this.md = void 0, this.zie = void 0
    }
    ToTransform(t) {
        t = this._cu + this.ucu * t, t = this.zie.D_GetTransformAtTime(t, 1, !0, !0);
        return Transform_1.Transform.Create(t)
    }
    ToTargetLocation(t) {}
    GetDelay() {
        return this._cu
    }
    IsDestroyOnEnd() {
        return this.mcu
    }
    IsSummonChildBullet() {
        return this.zDl
    }
}
class SkillBehaviorBatchBulletTask {
    constructor() {
        this.xe = void 0, this.ZZt = 0, this.Vso = 0, this.bjo = void 0, this.EQ_ = !1, this.IQ_ = 0, this.Xte =
            void 0, this.tRr = void 0, this.OQt = void 0, this.wmo = 0, this.Hhc = !1, this.B7o = 0, this.TQ_ =
            void 0, this.TDe = void 0, this.IO = (t = 0) => {
                if (this.bQ_()) {
                    var i = this.oZo(this.B7o);
                    if (i ? (this.TQ_.push(i), this.EQ_ && (ControllerHolder_1.ControllerHolder.BulletController
                            .SetBulletSpeedRatio(i, 0), ControllerHolder_1.ControllerHolder.BulletController
                            .SetBulletLiveRatio(i, 0))) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20,
                            "批量生成子弹失败"), this.B7o++, this.EQ_ && this.B7o >= this.Vso) {
                        for (let t = 0; t < this.Vso; t++) {
                            var s = this.TQ_[t];
                            ControllerHolder_1.ControllerHolder.BulletController.SetBulletSpeedRatio(s, 1),
                                ControllerHolder_1.ControllerHolder.BulletController.SetBulletLiveRatio(s, 1)
                        }
                        this.bjo.OnEnd()
                    }
                } else if (this.TDe?.Remove() || Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20,
                        "停止批量生成子弹失败"), this.bjo.OnBreak(), this.bjo.IsDestroyOnEnd())
                    for (let t = 0; t < this.Vso; t++) ControllerHolder_1.ControllerHolder.BulletController
                        .DestroyBullet(this.TQ_[t], this.bjo.IsSummonChildBullet());
                else if (this.EQ_)
                    for (let t = 0; t < this.Vso; t++) ControllerHolder_1.ControllerHolder.BulletController
                        .SetBulletSpeedRatio(this.TQ_[t], 1)
            }
    }
    GetInterval() {
        return this.ZZt
    }
    GetSkillComponent() {
        return this.tRr
    }
    GetOwner() {
        return this.OQt
    }
    GetSkillId() {
        return this.wmo
    }
    static Create(t, i, s) {
        var i = ResourceSystem_1.ResourceSystem.Load(i.ToAssetPathName(), UE.DAC_BatchCreateBullet_C),
            e = i.Base,
            r = new SkillBehaviorBatchBulletTask,
            s = (r.wmo = s, r.OQt = t.GetComponent(3)
                ?.Actor, StringUtils_1.NONE_STRING !== e.ContinueWithTag.TagName && (r.Xte = t.GetComponent(221)), r
                .tRr = t.GetComponent(44), r.Hhc = e.StopOnSkillEnd, t.GetComponent(315)),
            h = (r.IQ_ = e.ContinueWithTag.TagId, r.xe = new Array, e.Id.Num());
        for (let t = 0; t < h; t++) r.xe.push(e.Id.Get(t));
        return r.ZZt = e.Interval, r.Vso = e.Number, 0 === i.BeginPos ? (t = i, r.bjo = BatchBulletPositionDotMatrix
                .Create(s, t.Shape)) : 1 === i.BeginPos ? (t = i, r.bjo = BatchBulletPositionCircle.Create(s, t
                    .Shape), 0 === (t = r.bjo)
                .AngleInterval && (t.AngleInterval = MathCommon_1.MathCommon.RoundAngle / r.Vso)) : 2 === i
            .BeginPos && (t = i, r.bjo = BatchBulletPositionSpline.Create(s, t.Shape, r)), r.EQ_ = 1 === e
            .StartMoving, r
    }
    async StartAsync() {
        var t = new Array,
            i = (t.push(this.bjo.Load()), this.bjo.GetDelay() * MathUtils_1.MathUtils.SecondToMillisecond);
        0 < i && t.push(this.Delay(i)), await Promise.all(t), this.il()
    }
    async Delay(i) {
        return new Promise(t => {
            TimerSystem_1.TimerSystem.Delay(() => {
                t()
            }, i)
        })
    }
    il() {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20, "开始批量生成子弹"), 0 < this.bjo.GetDelay() && !this
            .bQ_()) this.bjo.OnBreak();
        else if (this.TQ_ = new Array, 0 < this.ZZt) this.IO(), this.TDe = TimerSystem_1.TimerSystem.Loop(this.IO,
            this.ZZt * MathUtils_1.MathUtils.SecondToMillisecond, this.Vso - 1, 1, void 0, "[批量生成子弹]");
        else
            for (let t = 0; t < this.Vso && (!this.Xte || this.Xte.HasTag(this.IQ_)) && (0 === this.wmo || !this
                    .Hhc || this.tRr.CurrentSkill && this.tRr.CurrentSkill.SkillId === this.wmo); t++) {
                var i = this.oZo(t);
                i && this.TQ_.push(i)
            }
    }
    oZo(t) {
        var i, s, e = this.xe[t % this.xe.length],
            t = this.bjo.ToTransform(t);
        return t ? (i = (i = this.tRr?.GetSkill(this.wmo))
                ?.SkillBehaviorAnimNotifyMessageId || i?.MNc, s = this.bjo.ToTargetLocation(t), BulletUtil_1
                .BulletUtil.CreateBulletFromAN(this.OQt, e, t.ToUeTransform(), this.wmo, !1, i, s?.ToUeVector())) :
            0
    }
    bQ_() {
        return !(this.Xte && !this.Xte.HasTag(this.IQ_) || this.Hhc && (!this.tRr.CurrentSkill || this.tRr
            .CurrentSkill.SkillId !== this.wmo))
    }
}
exports.SkillBehaviorBatchBulletTask = SkillBehaviorBatchBulletTask;
//# sourceMappingURL=SkillBehaviorBatchBulletTask.js.map
