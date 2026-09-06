"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
NpcVehicleRiderController_1 = require("../../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
class TsDecoratorCheckVehicleWaiting extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.VehicleWaitState = 0
    }
    Constructor()
    {}
    PerformConditionCheckAI(e, r)
    {
        var o;
        return 0 !== this.VehicleWaitState && 1 !== this.VehicleWaitState ? (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的VehicleWaitState值", ["Value";
this.VehicleWaitState]), !1) : (o = e.AiController) ? !!(o = o.CharActorComp) && (o = o.Entity.Id, NpcVehicleRiderController_1.NpcVehicleRiderController.GetVehicleIsWaitingNpc(o; this.VehicleWaitState)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1)
    }
}
exports.default = TsDecoratorCheckVehicleWaiting;
//# sourceMappingURL=TsDecoratorCheckVehicleWaiting.js.map
