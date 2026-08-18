"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
NpcVehicleRiderController_1 = require("../../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
class TsDecoratorCheckVehicleHasRouteSpline extends UE.BTDecorator_BlueprintBase
{
    Constructor()
    {}
    PerformConditionCheckAI(e, r)
    {
        var o = e.AiController;
        return o ? !!(o = o.CharActorComp) && NpcVehicleRiderController_1.NpcVehicleRiderController.HasAvailableRouteSpline(o.Entity.Id) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1)
    }
}
exports.default = TsDecoratorCheckVehicleHasRouteSpline;
//# sourceMappingURL=TsDecoratorCheckVehicleHasRouteSpline.js.map
