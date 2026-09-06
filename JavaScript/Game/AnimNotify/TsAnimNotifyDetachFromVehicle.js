"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
NpcVehicleRiderController_1 = require("../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyDetachFromVehicle extends TsAnimNotifyBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, r)
    {
        var t, i;
        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(e = e.CharacterActorComponent)?.Valid && void 0 !== (t = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(e.Entity.Id)) && !!(t = EntitySystem_1.EntitySystem.GetComponent(t, 253))?.Valid && ((i = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 225))?.Valid && i.RemoveTag(170413930), NpcVehicleRiderController_1.NpcVehicleRiderController.SetNpcVehicleRideState(e.Entity.Id, 5), t.TryLeave(e.Entity, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "AN提前下载具", ["EntityId", e.Entity.Id]), !0)
    }
    GetNotifyName()
    {
        return "下载具时从载具解绑"
    }
}
exports.default = TsAnimNotifyDetachFromVehicle;
//# sourceMappingURL=TsAnimNotifyDetachFromVehicle.js.map
