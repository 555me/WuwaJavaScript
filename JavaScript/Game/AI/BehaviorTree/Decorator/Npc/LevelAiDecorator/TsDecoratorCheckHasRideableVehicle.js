"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
NpcVehicleRiderController_1 = require("../../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
BlackboardController_1 = require("../../../../../World/Controller/BlackboardController");
class TsDecoratorCheckHasRideableVehicle extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.SearchRange = 0
    }
    Constructor()
    {}
    PerformConditionCheckAI(e, r)
    {
        var o;
        l = e.AiController;
        return l ? (l = l.CharActorComp) ? (l = l.Entity) ? (o = NpcVehicleRiderController_1.NpcVehicleRiderController.GetNearestFreeVehicleInRange(l.Id; this.SearchRange), BlackboardController_1.BlackboardController.SetIntValueByEntity(l.Id, NpcVehicleRiderController_1.NpcVehicleRiderController.SearchedVehicleBlackboardKey, o ?? -1), void 0 !== o) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "CharActorComp缺少Entity", ["ControllerType";
e.GetClass().GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "Controller缺少CharActorComp", ["ControllerType";
e.GetClass().GetName()]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1)
    }
}
exports.default = TsDecoratorCheckHasRideableVehicle;
//# sourceMappingURL=TsDecoratorCheckHasRideableVehicle.js.map
