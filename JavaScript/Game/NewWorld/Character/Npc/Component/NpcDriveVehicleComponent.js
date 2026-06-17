"use strict";
var __decorate = this && this.__decorate || function (e, t, r, i) {
    var o, s = arguments.length,
        n = s < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, i);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, r, n) : o(t, r)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, r, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NpcDriveVehicleComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    VehicleInfoDefines_1 = require("../../../Vehicle/Common/VehicleInfoDefines"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    CharacterDriveVehicleComponent_1 = require("../../Common/Component/CharacterDriveVehicleComponent"),
    DRIVE_MONTAGE_DEFAULT_OFFSET_X = 35,
    VEHICLE_PB = "dI_";
let NpcDriveVehicleComponent = class NpcDriveVehicleComponent extends CharacterDriveVehicleComponent_1
    .CharacterDriveVehicleComponent {
        constructor() {
            super(...arguments), this.NpcPerformComp = void 0, this.AnimComp = void 0
        }
        OnStart() {
            return !!super.OnStart() && (this.NpcPerformComp = this.Entity.GetComponent(203), this.AnimComp = this
                .Entity.GetComponent(191), !0)
        }
        OnActivate() {
            this.NpcPerformComp?.IsBaseRoleNpc || this.AttachOffset.Set(DRIVE_MONTAGE_DEFAULT_OFFSET_X, 0, 0), super
                .OnActivate();
            var e, t = this.Entity.GetComponent(0),
                r = t.ComponentDataMap.get(VEHICLE_PB)
                ?.dI_;
            r && ((e = new VehicleInfoDefines_1.EntityVehicleInfo)
                .EntityCreatureId = t.GetCreatureDataId(), e.VehicleCreatureId = MathUtils_1.MathUtils
                .LongToNumber(r.TI_), e.Seat = r.fhl, ControllerHolder_1.ControllerHolder.VehicleController
                .VehicleUpdateEntity(e))
        }
        PostEnterVehiclePerform(e) {
            super.PostEnterVehiclePerform(e), this.NpcPerformComp?.OnEnterVehicle()
        }
        LeaveVehiclePerform(e) {
            this.NpcPerformComp?.OnLeaveVehicle(), super.LeaveVehiclePerform(e)
        }
        RegisterExtraFollow(e) {
            var t, r;
            "Motorcycle" !== this.VehicleType && "Thunderbird" !== this.VehicleType || (r = this
                .GetUeGameplayTypeFromVehicleType(this.VehicleType)) && (this.MoveComp.IsRegionMoveMode = !0,
                t = this.Entity.GetComponent(113)) && (t.SyncLinkGameplayAnimBlueprint(r), (t = this.ActorComp
                    ?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines
                        .ABP_GAMEPLAY))
                ?.IsA(UE.KuroAnimInstance.StaticClass()) ? (r = (e.VehicleEntity?.GetComponent(252) ?? e
                        .VehicleEntity?.GetComponent(191))
                    ?.MainAnimInstance, t?.IsValid() && r?.IsValid() && t.RegisterExtraFollowOwnerAnimInstance(
                        r)) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50,
                    "NPC进入载具时无法获取GameplayABP实例", ["P_PbDataId", this.ActorComp?.CreatureData.GetPbDataId()], [
                        "V_PbDataId", e.VehicleEntity?.GetComponent(0)
                        ?.GetPbDataId()
                    ], ["Type", this.VehicleType]))
        }
        UnregisterExtraFollow(e) {
            var t;
            "Motorcycle" !== this.VehicleType && "Thunderbird" !== this.VehicleType || this
                .GetUeGameplayTypeFromVehicleType(this.VehicleType) && (this.MoveComp.IsRegionMoveMode = !1, (t =
                        this.ActorComp?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1
                            .CharacterNameDefines.ABP_GAMEPLAY))
                    ?.IsA(UE.KuroAnimInstance.StaticClass())) && (t?.IsValid() && t
                    .RegisterExtraFollowOwnerAnimInstance(void 0), t = this.Entity.GetComponent(113)) && t
                .SyncLinkGameplayAnimBlueprint(0)
        }
    };
NpcDriveVehicleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(248)], NpcDriveVehicleComponent),
    exports.NpcDriveVehicleComponent = NpcDriveVehicleComponent;
//# sourceMappingURL=NpcDriveVehicleComponent.js.map
