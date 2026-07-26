"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r)
{
    var o;
    a = arguments.length;
    n = a < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var _ = e.length - 1; 0 <= _; _--)(o = e[_]) && (n = (a < 3 ? o(n) : 3 < a ? o(t, i, n) : o(t, i)) || n);
    return 3 < a && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcVehiclePerformComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ModelManager_1 = require("../../../../Manager/ModelManager");
BaseVehiclePerformComponent_1 = require("../../../Vehicle/Common/BaseVehiclePerformComponent");
VehicleConfig_1 = require("../../../Vehicle/Common/VehicleConfig");
NpcVehicleRiderController_1 = require("../Controller/NpcVehicleRiderController");
let NpcVehiclePerformComponent = class NpcVehiclePerformComponent extends BaseVehiclePerformComponent_1.BaseVehiclePerformComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.tty = new Map([[!1,
        {
            Left: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Up_Left_MaleM_Montage.Gameplay_Horse_Ride_Up_Left_MaleM_Montage",
            Right: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Up_Right_MaleM_Montage.Gameplay_Horse_Ride_Up_Right_MaleM_Montage"
        }], [!0,
        {
            Left: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Up_Left_FemaleM_Montage.Gameplay_Horse_Ride_Up_Left_FemaleM_Montage",
            Right: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Up_Right_FemaleM_Montage.Gameplay_Horse_Ride_Up_Right_FemaleM_Montage"
        }]]);
        this.ity = new Map([[!1,
        {
            Left: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Down_Left_MaleM_Montage.Gameplay_Horse_Ride_Down_Left_MaleM_Montage",
            Right: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Down_Right_MaleM_Montage.Gameplay_Horse_Ride_Down_Right_MaleM_Montage"
        }], [!0,
        {
            Left: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Down_Left_FemaleM.Gameplay_Horse_Ride_Down_Left_FemaleM",
            Right: "/Game/Aki/Character/NPC/AlienNPC/Level_A/SA1MuNiuLiuMa/CommonAnim/Montage/Gameplay_Horse_Ride_Down_Right_FemaleM_Montage.Gameplay_Horse_Ride_Down_Right_FemaleM_Montage"
        }]])
    }
    GetEnterVehicleHorseMontage(e, t)
    {
        t = this.tty.get(t);
        return t ? 1 === e ? t.Right : t.Left : ""
    }
    GetLeaveVehicleHorseMontage(e, t)
    {
        t = this.ity.get(t);
        return t ? 1 === e ? t.Right : t.Left : ""
    }
    OnStart()
    {
        return !!super.OnStart() && (this.ActorComp = this.Entity.GetComponent(3); this.CanBeenManipulated = !1, !!this.InitVehicleConfig())
    }
    OnPostActivate()
    {
        super.OnPostActivate(), NpcVehicleRiderController_1.NpcVehicleRiderController.TryRegisterNpcVehicle(this.Entity)
    }
    OnEnd()
    {
        return !!super.OnEnd() && (NpcVehicleRiderController_1.NpcVehicleRiderController.TryUnregisterNpcVehicle(this.Entity), !0)
    }
    InitVehicleConfig()
    {
        var e = this.LoadVehicleConfigAsset();
        return this.Config = new VehicleConfig_1.VehicleConfig(this.Entity, e);
        this.ConfigInternal = this.Config.DeepCopy();
        this.Config.Init()
    }
    TryEnter(e, t)
    {
        return "Thunderbird" === this.VehicleType ? super.TryEnter(e, t) : !!this.EnterConditionCheck(e, t) && (this.Enter(e, t), !0)
    }
    TryEnterAtOnce(e, t; i = 0, r)
    {
        return this.EnterConditionCheck(e, t) ? (this.Enter(e, t), BaseVehiclePerformComponent_1.ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE) : 0
    }
    Enter(e, t; i = !1)
    {
        if ("Thunderbird" !== this.VehicleType)
        {
            var r = e.GetComponent(0);
            if (r?.IsRole())
            {
                var o = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(r.GetPlayerId());
                if (!o) return;
                o = o.DeepCopy();
                o.EntityCreatureId = r.GetCreatureDataId();
                o.VehicleCreatureId = this.ActorComp.CreatureData.GetCreatureDataId();
                o.Seat = t, ModelManager_1.ModelManager.VehicleModel.UpdatePlayerVehicleData(o)
            }
        }
        super.Enter(e, t, i)
    }
    TryLeave(e; t = 0)
    {
        return "Thunderbird" === this.VehicleType ? super.TryLeave(e, t) : !!this.LeaveConditionCheck(e) && (this.Leave(e, t), !0)
    }
    TryLeaveAtOnce(e; t = 0, i, r)
    {
        return this.LeaveConditionCheck(e) ? (this.Leave(e, t), BaseVehiclePerformComponent_1.ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE) : 0
    }
    Leave(e; t = 0; i = !1)
    {
        if ("Thunderbird" !== this.VehicleType)
        {
            var r = e.GetComponent(0);
            if (r?.IsRole())
            {
                r = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(r.GetPlayerId());
                if (!r) return;
                r = r.DeepCopy();
                r.VehicleCreatureId = 0;
                r.ExitType = t, ModelManager_1.ModelManager.VehicleModel.UpdatePlayerVehicleData(r)
            }
        }
        super.Leave(e, t, i)
    }
    GetVehicleVelocity(e)
    {
        this.ActorComp && e.DeepCopy(this.ActorComp.ActorVelocityProxy)
    }
};
NpcVehiclePerformComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(250)], NpcVehiclePerformComponent);
exports.NpcVehiclePerformComponent = NpcVehiclePerformComponent;
//# sourceMappingURL=NpcVehiclePerformComponent.js.map
