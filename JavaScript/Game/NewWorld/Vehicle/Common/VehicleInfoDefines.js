"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehiclePassengerInfo = exports.VehicleRideSharingInfo = exports.ScenePlayerVehicleInfo = exports.EntityVehicleInfo = exports.VehicleInfoDefines = exports.INVALID_SEAT = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
exports.INVALID_SEAT = 999;
class VehicleInfoDefines
{
    static GetSeatSocketName(e)
    {
        let t = this.Drl;
        return e < 9 && (t += "0"), t += (e + 1).toString(), new UE.FName(t)
    }
    static ConvertToVehicleTypeInt(e)
    {
        switch (e)
        {
            case "Gongduola":
                return 1;
            case "AutoMoveGongduola":
                return 2;
            case "NpcVehicle":
                return 3;
            case "FishingBoat":
                return 4;
            case "SceneItemAutoMoveVehicle":
                return 5;
            case "Motorcycle":
                return 6;
            case "CoBathingEmptyVehicle":
                return 7;
            case "Thunderbird":
                return 8;
            case "CyberpunkShareEmptyVehicle":
                return 9;
            case "WoodenOxenAndFlowingHorses":
                return 10
        }
        return 0
    }
}(exports.VehicleInfoDefines = VehicleInfoDefines).Drl = "SeatProp";
class EntityVehicleInfo
{
    constructor()
    {
        this.EntityCreatureId = 0;
        this.VehicleCreatureId = 0;
        this.Seat = -1;
        this.ExitType = 0
    }
    DeepCopy()
    {
        var e = new EntityVehicleInfo;
        return e.EntityCreatureId = this.EntityCreatureId;
        e.VehicleCreatureId = this.VehicleCreatureId;
        e.Seat = this.Seat, e
    }
    Equals(e)
    {
        return this.EntityCreatureId === e.EntityCreatureId && this.VehicleCreatureId === e.VehicleCreatureId && this.Seat === e.Seat
    }
}
class ScenePlayerVehicleInfo extends(exports.EntityVehicleInfo = EntityVehicleInfo)
{
    constructor()
    {
        super(...arguments);
        this.PlayerId = 0
    }
    DeepCopy()
    {
        var e = new ScenePlayerVehicleInfo;
        return e.PlayerId = this.PlayerId;
        e.EntityCreatureId = this.EntityCreatureId;
        e.VehicleCreatureId = this.VehicleCreatureId;
        e.Seat = this.Seat, e
    }
    Equals(e)
    {
        return this.PlayerId === e.PlayerId && super.Equals(e)
    }
}
exports.ScenePlayerVehicleInfo = ScenePlayerVehicleInfo;
class VehicleRideSharingInfo
{
    constructor(e)
    {
        this.PlayerId = 0;
        this.RoleId = 0;
        this.RoleCreatureId = 0;
        this.Seat = -1;
        this.PlayerId = e.W5n;
        this.RoleId = e.Q6n;
        this.RoleCreatureId = MathUtils_1.MathUtils.LongToNumber(e.F4n);
        this.Seat = e.fhl
    }
}
exports.VehicleRideSharingInfo = VehicleRideSharingInfo;
class VehiclePassengerInfo
{
    constructor()
    {
        this.VehicleEntity = void 0;
        this.PassengerEntity = void 0;
        this.VehicleType = "Gongduola";
        this.IsDriver = !1;
        this.Seat = -1;
        this.ExitType = 0;
        this.IsLeaving = !1
    }
    IsRolePassenger(e = !1)
    {
        var t = this.PassengerEntity?.GetComponent(3);
        return e ? !!t?.IsRoleAndCtrlByMe : !!t?.CreatureData.IsRole()
    }
    IsNpcPassenger()
    {
        return (this.PassengerEntity?.GetComponent(3))?.CreatureData.IsNpc() ?? !1
    }
    DeepCopy()
    {
        var e = new VehiclePassengerInfo;
        return e.VehicleEntity = this.VehicleEntity;
        e.PassengerEntity = this.PassengerEntity;
        e.VehicleType = this.VehicleType;
        e.IsDriver = this.IsDriver;
        e.Seat = this.Seat;
        e.ExitType = this.ExitType, e
    }
}
exports.VehiclePassengerInfo = VehiclePassengerInfo;
//# sourceMappingURL=VehicleInfoDefines.js.map
