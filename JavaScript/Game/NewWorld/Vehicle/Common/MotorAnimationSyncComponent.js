"use strict";
var MotorAnimationSyncComponent_1, __decorate = this && this.__decorate || function (t, o, e, n) {
    var i, r = arguments.length,
        s = r < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, e) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, o, e, n);
    else
        for (var a = t.length - 1; 0 <= a; a--)(i = t[a]) && (s = (r < 3 ? i(s) : 3 < r ? i(o, e, s) : i(o, e)) ||
            s);
    return 3 < r && s && Object.defineProperty(o, e, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorAnimationSyncComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Deque_1 = require("../../../../Core/Container/Deque"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../Core/Net/Net"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterAnimationSyncComponent_1 = require("../../Character/Common/Component/CharacterAnimationSyncComponent"),
    ANIMSYNCUDPSENDINTERVAL = .1,
    COLLISIONANIMSYNCUDPSENDINTERVAL = 1,
    ANIM_SYNC_IMPACT_INTERVAL = .1;
let MotorAnimationSyncComponent = MotorAnimationSyncComponent_1 =
    class MotorAnimationSyncComponent extends CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent {
        constructor() {
            super(...arguments), this.VehicleMovement = void 0, this.Vog = void 0, this.PendingAnimInfos = [], this
                .ZHr = new Deque_1.Deque, this.Hog = void 0, this.jog = 0, this.yxg = 0, this.$og = 0, this.Wog = !1
        }
        OnActivate() {
            var t = super.OnActivate();
            return this.Vog = this.Entity.CheckGetComponent(254), this.VehicleMovement = this.ActorComp.Owner
                .GetComponentByClass(UE.KuroVehicleMovementComponent.StaticClass()), t
        }
        AfterTickInner(t) {
            super.AfterTickInner(t), this.Qog(), this.Kog()
        }
        OnTick(t) {
            this.Xog()
        }
        Qog() {
            var t, o, e, n;
            return !!(ModelManager_1.ModelManager.GameModeModel.IsMulti && this.ActorComp?.IsMoveAutonomousProxy &&
                this.VehicleMovement) && !((!(t = this.Vog?.IsBeingImpacted ?? !1) || Time_1.Time.NowSeconds -
                    this.yxg < ANIM_SYNC_IMPACT_INTERVAL) && Time_1.Time.NowSeconds - this.jog <
                ANIMSYNCUDPSENDINTERVAL || !t && 0 === this.VehicleMovement.MotorSubState || (o = Protocol_1.Aki
                    .Protocol.Pog.create(), (e = this.VehicleMovement.WheelDisplayInfosObj) ? ((n = e
                        .DisplayInfos.Get(0)) && (o.vog = {
                        Cog: n.WheelAccel,
                        pog: n.WheelSpeed,
                        P5n: n.WheelLocation
                    }), (n = e.DisplayInfos.Get(1)) && (o.yog = {
                        Cog: n.WheelAccel,
                        pog: n.WheelSpeed,
                        P5n: n.WheelLocation
                    })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 35,
                        "MotorAnimParam NoWheelInfoObj"), this.Vog && t !== this.Wog && (this.Wog = t, e = this
                        .Vog, o.Sog = t) && (o.Mog = {
                        X: e.ImpactedVelocity.X,
                        Y: e.ImpactedVelocity.Y,
                        Z: e.ImpactedVelocity.Z
                    }, e.CacheImpactHitResult && (n = Vector_1.Vector.Create(e.CacheImpactHitResult.Normal),
                        o.Eog = {
                            X: n.X,
                            Y: n.Y,
                            Z: n.Z
                        }), this.yxg = Time_1.Time.NowSeconds), this.Hog || (this.Hog = this.MainAnimInstance),
                    this.Hog && (o.Iog = {
                        X: this.Hog.移动混合.X,
                        Y: this.Hog.移动混合.Y,
                        Z: 0
                    }), this.PendingAnimInfos.push(o), 0))
        }
        Kog() {
            var t, o;
            0 !== this.PendingAnimInfos.length && ((t = Protocol_1.Aki.Protocol.Aog.create())
                .F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData.GetCreatureDataId()), t
                .Tog = this.PendingAnimInfos, (o = Protocol_1.Aki.Protocol.dog.create())
                .bog.push(t), o.uhh = ModelManager_1.ModelManager.OnlineModel.OwnerId, Net_1.Net.Send(26931, o),
                this.jog = Time_1.Time.NowSeconds, this.PendingAnimInfos = [])
        }
        ReceiveMotorAnimSample(t) {
            for (const o of t) this.ZHr.AddRear(o)
        }
        Xog() {
            if (ModelManager_1.ModelManager.GameModeModel.IsMulti && !this.ActorComp?.IsMoveAutonomousProxy && this
                .Vog && this.VehicleMovement && !this.ZHr.Empty)
                for (; !this.ZHr.Empty;) {
                    var t, o, e = this.ZHr.RemoveFront(),
                        n = (MotorAnimationSyncComponent_1.Yog || (MotorAnimationSyncComponent_1.Yog = UE.NewArray(
                            UE.MotorWheelDisplayInfo), MotorAnimationSyncComponent_1.Yog.Add(new UE
                            .MotorWheelDisplayInfo), MotorAnimationSyncComponent_1.Yog.Add(new UE
                            .MotorWheelDisplayInfo)), MotorAnimationSyncComponent_1.Yog.Get(0)),
                        n = (n && (t = e.vog, n.WheelSpeed = t.pog, n.WheelAccel = t.Cog, t = t.P5n, n
                                .WheelLocation = new UE.Vector(t.X, t.Y, t.Z)), MotorAnimationSyncComponent_1.Yog
                            .Get(1)),
                        n = (n && (t = e.yog, n.WheelSpeed = t.pog ?? 0, n.WheelAccel = t.Cog ?? 0, o = t.P5n, n
                                .WheelLocation = new UE.Vector(o.X, o.Y, o.Z)), MotorAnimationSyncComponent_1.zog =
                            (0, puerts_1.$ref)(MotorAnimationSyncComponent_1.Yog), this.VehicleMovement
                            .SetSimulatedMotorWheelInfos(MotorAnimationSyncComponent_1.zog), (0, puerts_1.$unref)(
                                MotorAnimationSyncComponent_1.zog), this.Vog);
                    n.IsBeingImpacted = e.Sog ?? !1, e.Sog && Time_1.Time.NowSeconds - this.$og >=
                        COLLISIONANIMSYNCUDPSENDINTERVAL && (this.$og = Time_1.Time.NowSeconds, n
                            .SimulatedImpactInfo(e.Mog?.X ?? 0, e.Mog?.Y ?? 0, e.Mog?.Z ?? 0, e.Eog?.X ?? 0, e.Eog
                                ?.Y ?? 0, e.Eog?.Z ?? 0)), this.Hog || (this.Hog = this.MainAnimInstance), this
                        .Hog && e.Iog && (this.Hog.移动混合 = new UE.Vector2D(e.Iog.X, e.Iog.Y))
                }
        }
    };
MotorAnimationSyncComponent.zog = (0, puerts_1.$ref)(void 0), MotorAnimationSyncComponent.Yog = void 0,
    MotorAnimationSyncComponent = MotorAnimationSyncComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)
        (277)
    ], MotorAnimationSyncComponent), exports.MotorAnimationSyncComponent = MotorAnimationSyncComponent;
//# sourceMappingURL=MotorAnimationSyncComponent.js.map
