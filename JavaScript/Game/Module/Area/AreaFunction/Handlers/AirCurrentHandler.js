"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AirCurrentHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../../../Core/Net/Net"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ICommon_1 = require("../../../../../UniverseEditor/Interface/ICommon"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    BulletController_1 = require("../../../../NewWorld/Bullet/BulletController"),
    CharacterUnifiedStateTypes_1 = require(
        "../../../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    AreaFunctionTypes_1 = require("../AreaFunctionTypes");
var EAirCurrentState;
! function (t) {
    t[t.Free = 0] = "Free", t[t.InWind = 1] = "InWind"
}(EAirCurrentState = EAirCurrentState || {});
class AirCurrentInstance {
    constructor(t, r) {
        this.Lo = t, this.awi = r, this.ax0 = Vector_1.Vector.Create(0, 0, 0), this.hx0 = Vector_1.Vector.Create(0,
                0, 0), this.lx0 = Vector_1.Vector.Create(0, 0, 0), this._x0 = Transform_1.Transform.Create(), this
            .ux0 = Transform_1.Transform.Create(), this.ac = EAirCurrentState.Free, this.cx0 = 0, this.dx0 = !1,
            this.mx0 = 0, this.gx0 = void 0, this.fx0 = !1
    }
    OnEnter() {
        this.ac = EAirCurrentState.Free, this.fx0 = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100,
            "[AirCurrent] OnEnter", ["functionId", this.awi], ["ExitZ", this.Lo.ExitEffectHeight], ["EnterZ",
                this.Lo.EffectiveHeight
            ], ["FallZ", this.Lo.FallTeleportHeight], ["hasCharCfg", !!this.Lo.Character], ["hasMotorCfg", !!
                this.Lo.Motor
            ])
    }
    OnTick(t) {
        var r, e, i = (0, AreaFunctionTypes_1.getLocalRoleEntity)();
        i && (r = i.GetComponent(1)) && (r = r.ActorLocationProxy.Z, e = this.Cx0(i, r), this.px0(e, r), this.vx0(
            i))
    }
    OnLeave(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100, "[AirCurrent] OnLeave", ["functionId", this.awi], [
            "reason", t
        ], ["state", this.ac], ["hasBullet", 0 !== this.cx0], ["motorWindOn", this.dx0]), this.yx0(t)
    }
    Cx0(t, r) {
        if (r > this.Lo.FallTeleportHeight && (this.fx0 = !1), !(r >= this.Lo.ExitEffectHeight)) {
            if (r > this.Lo.EffectiveHeight) return this.ac === EAirCurrentState.InWind ? EAirCurrentState.InWind :
                EAirCurrentState.Free;
            if (r > this.Lo.FallTeleportHeight) return this.Sx0(t) || this.Mmp(t) ? EAirCurrentState.InWind :
                EAirCurrentState.Free;
            this.Mx0()
        }
        return EAirCurrentState.Free
    }
    px0(t, r) {
        t !== this.ac && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100, "[AirCurrent] Transit", [
                "functionId", this.awi
            ], ["from", EAirCurrentState[this.ac]], ["to", EAirCurrentState[t]], ["Z", r.toFixed(1)]), this
            .ac === EAirCurrentState.InWind && t === EAirCurrentState.Free && this.yx0("Transit"), this.ac = t)
    }
    vx0(t) {
        this.ac === EAirCurrentState.InWind && (this.Mmp(t) ? (this.Ex0(), this.Ix0(t)) : this.Sx0(t) ? (this.Tx0(),
            this.Rx0(t)) : this.yx0("NoCarrierState"))
    }
    Sx0(t) {
        return !!this.Lo.Character && t.GetComponent(189)
            ?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Glide
    }
    Mmp(t) {
        return !!this.Lo.Motor && !(!(t = t.GetComponent(246))
            ?.IsDriver || "Motorcycle" !== t.VehicleType || !(t = t.VehicleEntity) || 5 !== t.GetComponent(269)
            ?.MotorSubState)
    }
    Rx0(r) {
        if (0 !== this.cx0) {
            if (EntitySystem_1.EntitySystem.Get(this.cx0)
                ?.Valid) return;
            this.cx0 = 0
        }
        var e = this.Lo.Character;
        if (e) {
            var i = BulletController_1.BulletController.GetSceneBulletOwner();
            if (i?.Valid && i.Entity) {
                r = r.GetComponent(1);
                if (r) {
                    let t;
                    e.Range && (this.ax0.Set(e.Range.X ?? 0, e.Range.Y ?? 0, e.Range.Z ?? 0), t = this.ax0), this
                        .ux0.FromUeTransform(r.ActorTransform), e.Offset && (this.hx0.Set(e.Offset.X ?? 0, e.Offset
                                .Y ?? 0, e.Offset.Z ?? 0), this.ux0.TransformPositionNoScale(this.hx0, this.lx0),
                            this.ux0.SetLocation(this.lx0));
                    var o, n, i = BulletController_1.BulletController.CreateBulletCustomTarget(i.Entity, e.BulletId
                        .toString(), this.ux0.ToUeTransform(), t ? {
                            Size: t
                        } : void 0);
                    i ? (this.cx0 = i.Id, (o = i.GetComponent(183)
                                ?.Owner)
                            ?.IsValid() && r.Owner ? ((n = BulletController_1.BulletController.GetActionCenter()
                                    .CreateBulletActionInfo(14))
                                .IsParentActor = !0, n.Actor = r.Owner, n.LocationRule = 1, n.RotationRule = 1, n
                                .ScaleRule = 1, n.WeldSimulatedBodies = !1, BulletController_1.BulletController
                                .GetActionRunner()
                                .AddAction(i.GetBulletInfo(), n)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area",
                                100, "[AirCurrent] EnsureWindBullet AttachActor 跳过(bulletActor 或 playerActor 无效)", [
                                    "bulletEntityId", i.Id
                                ], ["hasBulletActor", !!o?.IsValid()], ["hasPlayerActor", !!r.Owner])) : Log_1.Log
                        .CheckWarn() && Log_1.Log.Warn("Area", 100, "[AirCurrent] 风场子弹创建失败", ["bulletId", e
                            .BulletId])
                }
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100, "[AirCurrent] SceneBulletOwner 不可用,本次跳过", [
                "functionId", this.awi
            ])
        }
    }
    Ex0() {
        0 !== this.cx0 && (BulletController_1.BulletController.DestroyBullet(this.cx0, !1), this.cx0 = 0)
    }
    Ix0(t) {
        var r, e, i, o;
        this.dx0 || (r = this.Lo.Motor) && (t = t.GetComponent(246)
            ?.VehicleEntity) && (e = t.GetComponent(281)) && (i = t.GetComponent(1)
            ?.Owner?.D_GetTransform()) && (this._x0.FromUeTransform(i), this._x0.GetLocation()
            .Z = this.Lo.FallTeleportHeight, i = this._x0.ToUeTransform(), o = {
                Type: 0,
                Direction: r.Direction,
                Offset: r.Offset,
                WindFieldDepth: r.WindFieldDepth,
                MaxAdditionalSpeed: r.MaxAdditionalSpeed,
                SpeedCurve: r.SpeedCurve,
                SpeedTolerance: r.SpeedTolerance
            }, e.StartWindField(t.Id, i, o), this.dx0 = !0, this.mx0 = t.Id, this.gx0 = e, Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("Area", 100, "[AirCurrent] EnsureMotorWindField StartWindField", [
            "functionId", this.awi
        ], ["motorEntityId", t.Id], ["depth", o.WindFieldDepth], ["maxAddSpeed", r.MaxAdditionalSpeed])
    }
    Tx0() {
        var t;
        this.dx0 && ((t = this.gx0)
            ?.Valid && t.EndWindField(this.mx0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100,
                "[AirCurrent] RemoveMotorWindField EndWindField", ["functionId", this.awi], ["motorEntityId",
                    this.mx0
                ], ["windCompValid", !!t?.Valid]), this.dx0 = !1, this.mx0 = 0, this.gx0 = void 0)
    }
    Mx0() {
        var t;
        this.fx0 || (this.fx0 = !0, t = (0, AreaFunctionTypes_1.getLocalRoleEntity)()
            ?.GetComponent(1)
            ?.ActorLocationProxy.Z, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100,
                "[AirCurrent] RequestTeleport 发起拉回请求", ["functionId", this.awi], ["playerZ", t?.toFixed(1) ??
                    "n/a"
                ], ["fallZ", this.Lo.FallTeleportHeight]), Net_1.Net.Call(16437, Protocol_1.Aki.Protocol.ECs
                .create(), t => {
                    t = t?.Q4n;
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 100, "[AirCurrent] RequestTeleport 回包", [
                            "functionId", this.awi
                        ], ["errorCode", t ?? "undefined"]), void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log
                        .Warn("Area", 100, "[AirCurrent] RequestTeleport 回包为空", ["functionId", this.awi]) :
                        t !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && t !==
                        Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(t, 26433)
                }))
    }
    yx0(t) {
        (0 !== this.cx0 || this.dx0) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Area", 100,
            "[AirCurrent] LeaveInWind", ["reason", t]), this.Ex0(), this.Tx0()
    }
}
class AirCurrentHandler {
    constructor() {
        this.Type = ICommon_1.EAreaFunctionType.AirCurrent
    }
    Create(t, r) {
        if (t.EffectiveHeight >= t.ExitEffectHeight) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100,
            "[AirCurrent] 配置非法:EffectiveHeight 必须小于 ExitEffectHeight", ["functionId", r]);
        else {
            if (!(t.FallTeleportHeight >= t.EffectiveHeight)) return new AirCurrentInstance(t, r);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 100,
                "[AirCurrent] 配置非法:FallTeleportHeight 必须小于 EffectiveHeight", ["functionId", r])
        }
    }
}
exports.AirCurrentHandler = AirCurrentHandler;
//# sourceMappingURL=AirCurrentHandler.js.map
