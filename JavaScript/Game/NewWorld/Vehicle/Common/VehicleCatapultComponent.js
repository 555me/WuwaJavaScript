"use strict";
var VehicleCatapultComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{

    var n;
    s = arguments.length;
    a = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (a = (s < 3 ? n(a) : 3 < s ? n(e, i, a) : n(e, i)) || a);
    return 3 < s && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VehicleCatapultComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GravityUtils_1 = require("../../../Utils/GravityUtils");
BigJumpUnit_1 = require("../../Character/Common/Component/Move/BigJumpUnit");
let VehicleCatapultComponent = VehicleCatapultComponent_1 = class VehicleCatapultComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.RunTime = -0;
        this.CatapultUnit = void 0;
        this.DisableKey = void 0;
        this.DisableUeMovementKey = void 0;
        this.TakeOverMove = !1;
        this.Adp = !1;
        this.OnLeaveVehicleWrapper = (t, e) =>
        {

            e || this.StopCatapult()
        }
    }
    static get Dependencies()
    {

        return [250, 252]
    }
    OnInitData()
    {

        return this.CatapultUnit = new BigJumpUnit_1.BigJumpUnit, !0
    }
    OnStart()
    {

        return this.ActorComp = this.Entity.GetComponent(250);
        this.MoveComp = this.Entity.GetComponent(252);
        this.DisableKey = this.Disable("[VehicleCatapult.OnStart] 默认Disable"), "Motorcycle" === this.Entity?.GetComponent(249)?.VehicleType && EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved; this.OnLeaveVehicleWrapper), !0
    }
    OnEnd()
    {

        return "Motorcycle" === this.Entity?.GetComponent(249)?.VehicleType && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved; this.OnLeaveVehicleWrapper), !0
    }
    OnEnable()
    {

        super.OnEnable();
        this.MoveComp?.VehicleMovement?.EnableFixFlyMode(!0, 1)
    }
    OnDisable(t)
    {

        super.OnDisable(t);
        this.MoveComp?.VehicleMovement?.EnableFixFlyMode(!1, 1)
    }
    OnTick(t)
    {

        t < MathUtils_1.MathUtils.SmallNumber || (t = Math.min(50, t) * MathUtils_1.MathUtils.MillisecondToSecond; this.CatapultUnit.GetOffset(this.RunTime, t, VehicleCatapultComponent_1.TmpVector); this.TakeOverMove ? (this.CatapultUnit.GetQuatOffset(this.RunTime, t, VehicleCatapultComponent_1.TmpQuat); this.ActorComp.AddActorWorldOffsetAndQuat(VehicleCatapultComponent_1.TmpVector.ToUeVector(), VehicleCatapultComponent_1.TmpQuat.ToUeQuat(), "VehicleCatapult", !0)) : this.ActorComp.AddActorWorldOffset(VehicleCatapultComponent_1.TmpVector.ToUeVector(), "VehicleCatapult", !0); this.RunTime += t; this.TakeOverMove ? (this.CatapultUnit.GetSpeed(this.RunTime, VehicleCatapultComponent_1.TmpVector); this.MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector)) : this.Adp || (VehicleCatapultComponent_1.TmpVector.DeepCopy(this.ActorComp.ActorVelocityProxy), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector) < 0 && (GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector, 0); this.MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector))); this.RunTime > this.CatapultUnit.TimeLength && (this.DisableKey = this.Disable("[VehicleCatapult.OnTick] Catapult结束"), void 0 !== this.DisableUeMovementKey && (this.Entity.GetComponent(262)?.Enable(this.DisableUeMovementKey, "Catapult"); this.DisableUeMovementKey = void 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "StopCatapult", ["Actor";
this.ActorComp.Actor.GetName()], ["CatapultUnit";
this.CatapultUnit]))
    }
    SetConfig(t, e, i, o; n = ""; s = BigJumpUnit_1.DEFAULT_GRAVITY; a = void 0, h; l = "")
    {

        this.CatapultUnit.SetAll(t, e, i, o, n, s, a, h, l; this.ActorComp?.ActorQuatProxy)
    }
    StartCatapult(t = !1; e = !1)
    {

        this.Adp = e;
        this.CatapultUnit.SetStartPoint(this.ActorComp.ActorLocationProxy);
        this.CatapultUnit.Init();
        this.RunTime = 0;
        this.DisableKey && (this.Enable(this.DisableKey, "VehicleCatapult.StartCatapult"); this.DisableKey = void 0), (this.TakeOverMove = t) && void 0 === this.DisableUeMovementKey && (this.DisableUeMovementKey = this.Entity.GetComponent(262)?.Disable("Catapult")), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "StartCatapult", ["Actor";
this.ActorComp.Actor.GetName()], ["CatapultUnit";
this.CatapultUnit])
    }
    GetCatapultUnit()
    {

        return this.CatapultUnit
    }
    StopCatapult()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 6, "StopCatapult", ["Actor";
this.ActorComp.Actor.GetName()], ["CatapultUnit";
this.CatapultUnit]);
        this.CatapultUnit && (this.RunTime = this.CatapultUnit.TimeLength + 1);
        this.DisableKey || (this.DisableKey = this.Disable("[VehicleCatapult.OnTick] Catapult打断"))
    }
};
VehicleCatapultComponent.TmpVector = Vector_1.Vector.Create();
VehicleCatapultComponent.TmpQuat = Quat_1.Quat.Create();
VehicleCatapultComponent = VehicleCatapultComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(336)], VehicleCatapultComponent);
exports.VehicleCatapultComponent = VehicleCatapultComponent;
//# sourceMappingURL=VehicleCatapultComponent.js.map
