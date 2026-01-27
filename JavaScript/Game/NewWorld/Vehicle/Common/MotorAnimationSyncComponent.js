"use strict";
var MotorAnimationSyncComponent_1, __decorate = this && this.__decorate || function(o, t, e, n) {
    var i, r = arguments.length,
        s = r < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, e) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(o, t, e, n);
    else
        for (var a = o.length - 1; 0 <= a; a--)(i = o[a]) && (s = (r < 3 ? i(s) : 3 < r ? i(t, e, s) : i(t, e)) || s);
    return 3 < r && s && Object.defineProperty(t, e, s), s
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
    ANIMSYNCUDPSENDINTERVAL = .03,
    COLLISIONANIMSYNCUDPSENDINTERVAL = 1;
let MotorAnimationSyncComponent = MotorAnimationSyncComponent_1 = class MotorAnimationSyncComponent extends CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent {
    constructor() {
        super(...arguments), this.VehicleMovement = void 0, this.sWf = void 0, this.PendingAnimInfos = [], this.ZHr = new Deque_1.Deque, this.aWf = void 0, this.hWf = 0, this.lWf = 0, this._Wf = !1
    }
    OnActivate() {
        var o = super.OnActivate();
        return this.sWf = this.Entity.CheckGetComponent(250), this.VehicleMovement = this.ActorComp.Owner.GetComponentByClass(UE.KuroVehicleMovementComponent.StaticClass()), o
    }
    AfterTickInner(o) {
        super.AfterTickInner(o), this.uWf(), this.cWf()
    }
    OnTick(o) {
        this.dWf()
    }
    uWf() {
        var o, t, e;
        !ModelManager_1.ModelManager.GameModeModel.IsMulti || Time_1.Time.NowSeconds - this.hWf < ANIMSYNCUDPSENDINTERVAL || this.ActorComp?.IsMoveAutonomousProxy && this.VehicleMovement && 0 !== this.VehicleMovement.MotorSubState && (o = Protocol_1.Aki.Protocol.Q$f.create(), (e = this.VehicleMovement.WheelDisplayInfosObj) ? ((t = e.DisplayInfos.Get(0)) && (o.O$f = {
            k$f: t.WheelAccel,
            q$f: t.WheelSpeed,
            P5n: t.WheelLocation
        }), (t = e.DisplayInfos.Get(1)) && (o.G$f = {
            k$f: t.WheelAccel,
            q$f: t.WheelSpeed,
            P5n: t.WheelLocation
        })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 35, "MotorAnimParam NoWheelInfoObj"), e = this.sWf?.IsBeingImpacted ?? !1, this.sWf && e !== this._Wf && (this._Wf = e, t = this.sWf, o.F$f = e) && (o.N$f = {
            X: t.ImpactedVelocity.X,
            Y: t.ImpactedVelocity.Y,
            Z: t.ImpactedVelocity.Z
        }, t.CacheImpactHitResult) && (e = Vector_1.Vector.Create(t.CacheImpactHitResult.Normal), o.V$f = {
            X: e.X,
            Y: e.Y,
            Z: e.Z
        }), this.aWf || (this.aWf = this.MainAnimInstance), this.aWf && (o.H$f = {
            X: this.aWf.移动混合.X,
            Y: this.aWf.移动混合.Y,
            Z: 0
        }), this.PendingAnimInfos.push(o))
    }
    cWf() {
        var o, t;
        0 !== this.PendingAnimInfos.length && ((o = Protocol_1.Aki.Protocol.K$f.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData.GetCreatureDataId()), o.j$f = this.PendingAnimInfos, (t = Protocol_1.Aki.Protocol.X$f.create()).$$f.push(o), t.uhh = ModelManager_1.ModelManager.OnlineModel.OwnerId, Net_1.Net.Send(26931, t), this.hWf = Time_1.Time.NowSeconds, this.PendingAnimInfos = [])
    }
    ReceiveMotorAnimSample(o) {
        for (const t of o) this.ZHr.AddRear(t)
    }
    dWf() {
        if (ModelManager_1.ModelManager.GameModeModel.IsMulti && !this.ActorComp?.IsMoveAutonomousProxy && this.sWf && this.VehicleMovement && !this.ZHr.Empty)
            for (; !this.ZHr.Empty;) {
                var o, t, e = this.ZHr.RemoveFront(),
                    n = (MotorAnimationSyncComponent_1.mWf || (MotorAnimationSyncComponent_1.mWf = UE.NewArray(UE.MotorWheelDisplayInfo), MotorAnimationSyncComponent_1.mWf.Add(new UE.MotorWheelDisplayInfo), MotorAnimationSyncComponent_1.mWf.Add(new UE.MotorWheelDisplayInfo)), MotorAnimationSyncComponent_1.mWf.Get(0)),
                    n = (n && (o = e.O$f, n.WheelSpeed = o.q$f, n.WheelAccel = o.k$f, o = o.P5n, n.WheelLocation = new UE.Vector(o.X, o.Y, o.Z)), MotorAnimationSyncComponent_1.mWf.Get(1)),
                    n = (n && (o = e.G$f, n.WheelSpeed = o.q$f ?? 0, n.WheelAccel = o.k$f ?? 0, t = o.P5n, n.WheelLocation = new UE.Vector(t.X, t.Y, t.Z)), MotorAnimationSyncComponent_1.fWf = (0, puerts_1.$ref)(MotorAnimationSyncComponent_1.mWf), this.VehicleMovement.SetSimulatedMotorWheelInfos(MotorAnimationSyncComponent_1.fWf), (0, puerts_1.$unref)(MotorAnimationSyncComponent_1.fWf), this.sWf);
                n.IsBeingImpacted = e.F$f ?? !1, e.F$f && Time_1.Time.NowSeconds - this.lWf >= COLLISIONANIMSYNCUDPSENDINTERVAL && (this.lWf = Time_1.Time.NowSeconds, n.SimulatedImpactInfo(e.N$f?.X ?? 0, e.N$f?.Y ?? 0, e.N$f?.Z ?? 0, e.V$f?.X ?? 0, e.V$f?.Y ?? 0, e.V$f?.Z ?? 0)), this.aWf || (this.aWf = this.MainAnimInstance), this.aWf && e.H$f && (this.aWf.移动混合 = new UE.Vector2D(e.H$f.X, e.H$f.Y))
            }
    }
};
MotorAnimationSyncComponent.fWf = (0, puerts_1.$ref)(void 0), MotorAnimationSyncComponent.mWf = void 0, MotorAnimationSyncComponent = MotorAnimationSyncComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(272)], MotorAnimationSyncComponent), exports.MotorAnimationSyncComponent = MotorAnimationSyncComponent;
//# sourceMappingURL=MotorAnimationSyncComponent.js.map