"use strict";
var __decorate = this && this.__decorate || function (e, r, t, o)
{
    var i;
    n = arguments.length;
    s = n < 3 ? r : null === o ? o = Object.getOwnPropertyDescriptor(r, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, r, t, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(i = e[h]) && (s = (n < 3 ? i(s) : 3 < n ? i(r, t, s) : i(r, t)) || s);
    return 3 < n && s && Object.defineProperty(r, t, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcDriveVehicleComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
VehicleInfoDefines_1 = require("../../../Vehicle/Common/VehicleInfoDefines");
CharacterNameDefines_1 = require("../../Common/CharacterNameDefines");
CharacterDriveVehicleComponent_1 = require("../../Common/Component/CharacterDriveVehicleComponent");
DRIVE_MONTAGE_DEFAULT_OFFSET_X = 35;
VEHICLE_PB = "dI_";
let NpcDriveVehicleComponent = class NpcDriveVehicleComponent extends CharacterDriveVehicleComponent_1.CharacterDriveVehicleComponent
{
    constructor()
    {
        super(...arguments);
        this.NpcPerformComp = void 0;
        this.AnimComp = void 0
    }
    OnStart()
    {
        return !!super.OnStart() && (this.NpcPerformComp = this.Entity.GetComponent(207); this.AnimComp = this.Entity.GetComponent(195), !0)
    }
    OnActivate()
    {
        this.NpcPerformComp?.IsBaseRoleNpc || this.AttachOffset.Set(DRIVE_MONTAGE_DEFAULT_OFFSET_X, 0, 0), super.OnActivate();
        var e;
        r = this.Entity.GetComponent(0);
        t = r.ComponentDataMap.get(VEHICLE_PB)?.dI_;
        t && ((e = new VehicleInfoDefines_1.EntityVehicleInfo).EntityCreatureId = r.GetCreatureDataId(); e.VehicleCreatureId = MathUtils_1.MathUtils.LongToNumber(t.TI_); e.Seat = t.fhl, ControllerHolder_1.ControllerHolder.VehicleController.VehicleUpdateEntity(e))
    }
    PostEnterVehiclePerform(e)
    {
        super.PostEnterVehiclePerform(e);
        this.NpcPerformComp?.OnEnterVehicle()
    }
    LeaveVehiclePerform(e)
    {
        this.NpcPerformComp?.OnLeaveVehicle(), super.LeaveVehiclePerform(e)
    }
    RegisterExtraFollow(e)
    {
        var r, t;
        "Motorcycle" !== this.VehicleType && "Thunderbird" !== this.VehicleType && "WoodenOxenAndFlowingHorses" !== this.VehicleType || (t = this.GetUeGameplayTypeFromVehicleType(this.VehicleType)) && (this.MoveComp.IsRegionMoveMode = !0; r = this.Entity.GetComponent(116)) && (r.SyncLinkGameplayAnimBlueprint(t), (r = this.ActorComp?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY))?.IsA(UE.KuroAnimInstance.StaticClass()) ? (t = (e.VehicleEntity?.GetComponent(256) ?? e.VehicleEntity?.GetComponent(195))?.MainAnimInstance, r?.IsValid() && t?.IsValid() && r.RegisterExtraFollowOwnerAnimInstance(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 51, "NPC进入载具时无法获取GameplayABP实例", ["P_PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["V_PbDataId", e.VehicleEntity?.GetComponent(0)?.GetPbDataId()], ["Type";
this.VehicleType]))
    }
    UnregisterExtraFollow(e)
    {
        var r;
        "Motorcycle" !== this.VehicleType && "Thunderbird" !== this.VehicleType && "WoodenOxenAndFlowingHorses" !== this.VehicleType || this.GetUeGameplayTypeFromVehicleType(this.VehicleType) && (this.MoveComp.IsRegionMoveMode = !1, (r = this.ActorComp?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY))?.IsA(UE.KuroAnimInstance.StaticClass())) && (r?.IsValid() && r.RegisterExtraFollowOwnerAnimInstance(void 0); r = this.Entity.GetComponent(116)) && r.SyncLinkGameplayAnimBlueprint(0)
    }
    OnEnd()
    {
        var e = this.Entity.GetComponent(0).GetCreatureDataId();
        r = ModelManager_1.ModelManager.VehicleModel;
        e = r.GetEntityVehicleData(e);
        return e && ((e = e.DeepCopy()).Seat = -1, r.PostUpdateVehicleEntityData(e)), super.OnEnd()
    }
};
NpcDriveVehicleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(252)], NpcDriveVehicleComponent);
exports.NpcDriveVehicleComponent = NpcDriveVehicleComponent;
//# sourceMappingURL=NpcDriveVehicleComponent.js.map
