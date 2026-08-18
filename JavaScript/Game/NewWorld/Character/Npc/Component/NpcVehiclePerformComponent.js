"use strict";
var NpcVehiclePerformComponent_1;
__decorate = this && this.__decorate || function (e, t, i, r)
{
    var o;
    s = arguments.length;
    n = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, i, n) : o(t, i)) || n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcVehiclePerformComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../GlobalData");
BaseVehiclePerformComponent_1 = require("../../../Vehicle/Common/BaseVehiclePerformComponent");
VehicleConfig_1 = require("../../../Vehicle/Common/VehicleConfig");
NpcVehicleRiderController_1 = require("../Controller/NpcVehicleRiderController");
DEFAULT_ROTATION_SPEED = 360;
let NpcVehiclePerformComponent = NpcVehiclePerformComponent_1 = class NpcVehiclePerformComponent extends BaseVehiclePerformComponent_1.BaseVehiclePerformComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComp = void 0;
        this.ObstacleHalfLength = 150;
        this.ObstacleHalfWidth = 80;
        this.WaypointHalfLength = 220;
        this.Roy = 0;
        this.bry = 0;
        this.Pry = 0;
        this.Ary = !1
    }
    OnStart()
    {
        return !!super.OnStart() && (this.ActorComp = this.Entity.GetComponent(3); this.MoveComp = this.Entity.GetComponent(50); this.CanBeenManipulated = !1, !!this.InitVehicleConfig()) && (this.EnableAdditiveTurn || this.Disable("NpcVehiclePerformComponent.NoTurnYawRate"), !0)
    }
    OnPostActivate()
    {
        super.OnPostActivate(), NpcVehicleRiderController_1.NpcVehicleRiderController.TryRegisterNpcVehicle(this.Entity)
    }
    OnEnd()
    {
        return !!super.OnEnd() && (NpcVehicleRiderController_1.NpcVehicleRiderController.TryUnregisterNpcVehicle(this.Entity), !0)
    }
    OnTick(e)
    {
        super.OnTick(e);
        this.Ury()
    }
    InitVehicleConfig()
    {
        var e = this.LoadVehicleConfigAsset();
        return this.Config = new VehicleConfig_1.VehicleConfig(this.Entity, e);
        this.ConfigInternal = this.Config.DeepCopy(), "WoodenOxenAndFlowingHorses" === this.VehicleType && (this.ObstacleHalfLength = e.ObstacleHalfLength; this.ObstacleHalfWidth = e.ObstacleHalfWidth; this.WaypointHalfLength = e.WaypointHalfLength);
        this.Config.Init()
    }
    TryEnter(e, t)
    {
        return 0 < super.TryEnterAtOnce(e, t)
    }
    TryLeave(e; t = 0)
    {
        return 0 < super.TryLeaveAtOnce(e, t)
    }
    get EnableAdditiveTurn()
    {
        return "WoodenOxenAndFlowingHorses" === this.VehicleType
    }
    get TurnYawRate()
    {
        return this.Roy
    }
    Ury()
    {
        if (this.EnableAdditiveTurn && this.ActorComp?.Valid)
        {
            var t = Time_1.Time.DeltaTimeSeconds;
            i = this.ActorComp.ActorRotationProxy.Yaw;
            if (!this.Ary || t <= 0) this.Ary = !0;
            this.bry = 0;
            else
            {
                let e = i - this.Pry;
                180 < e ? e -= 360 : e < -180 && (e += 360);
                var r = e / t;
                t = MathUtils_1.MathUtils.Clamp(8 * t, 0, 1);
                this.bry = MathUtils_1.MathUtils.Lerp(this.bry, r, t)
            }
            this.Pry = i;
            r = this.MoveComp.CurrentMovementRotationSetting.GetMaxSpeed();
            let e = DEFAULT_ROTATION_SPEED;
            MathUtils_1.MathUtils.IsNearlyZero(r) || (e = r);
            this.Roy = MathUtils_1.MathUtils.Clamp(MathUtils_1.MathUtils.Clamp(this.bry, -180, 180) / e, -1, 1), NpcVehiclePerformComponent_1.DebugRotationLog && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "[RotationSpeed]", ["Speed";
this.bry.toFixed(2)], ["MaxSpeed", e.toFixed(2)], ["Ratio";
this.Roy.toFixed(2)]); t = GlobalData_1.GlobalData.World.GetWorld()) && (i = `[RotationSpeed]Speed: ${this.bry.toFixed(2)}, MaxSpeed: ${e.toFixed(2)}, Ratio: ` + this.Roy.toFixed(2), UE.KismetSystemLibrary.PrintString(t, i, !0, !0, new UE.LinearColor(1, 0, 0, 1), 1))
        }
    }
    GetVehicleVelocity(e)
    {
        this.ActorComp && e.DeepCopy(this.ActorComp.ActorVelocityProxy)
    }
};
NpcVehiclePerformComponent.DebugRotationLog = !1;
NpcVehiclePerformComponent = NpcVehiclePerformComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(250)], NpcVehiclePerformComponent);
exports.NpcVehiclePerformComponent = NpcVehiclePerformComponent;
//# sourceMappingURL=NpcVehiclePerformComponent.js.map
