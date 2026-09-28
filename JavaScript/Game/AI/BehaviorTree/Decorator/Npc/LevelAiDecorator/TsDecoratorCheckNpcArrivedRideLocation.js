"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
GlobalData_1 = require("../../../../../GlobalData");
NpcVehicleRiderController_1 = require("../../../../../NewWorld/Character/Npc/Controller/NpcVehicleRiderController");
class TsDecoratorCheckNpcArrivedRideLocation extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.Tolerance = 100;
        this.IsInitTsVariables = !1;
        this.TsTolerance = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsTolerance = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTolerance = this.Tolerance)
    }
    PerformConditionCheckAI(e, r)
    {
        var o = e.AiController;
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1;
        e = o.CharActorComp;
        if (!e) return !1;
        this.InitTsVariables();
        o = e.Entity.Id;
        e = NpcVehicleRiderController_1.NpcVehicleRiderController.GetRidingVehicle(o);
        return void 0 !== e && NpcVehicleRiderController_1.NpcVehicleRiderController.IsNpcAtVehicleRideLocation(o, e; this.TsTolerance)
    }
}
exports.default = TsDecoratorCheckNpcArrivedRideLocation;
//# sourceMappingURL=TsDecoratorCheckNpcArrivedRideLocation.js.map
