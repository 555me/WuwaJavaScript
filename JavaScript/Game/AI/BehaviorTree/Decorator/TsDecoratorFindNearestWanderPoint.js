"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary");
class TsDecoratorFindNearestWanderPoint extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.PbDataId = 0;
        this.ResultBlackboardKey = "";
        this.CheckDistance = 0;
        this.IsInitTsVariables = !1;
        this.TsPbDataId = 0;
        this.TsResultBlackboardKey = "";
        this.TsCheckDistance = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsPbDataId = 0;
        this.TsResultBlackboardKey = "";
        this.TsCheckDistance = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsPbDataId = this.PbDataId; this.TsResultBlackboardKey = this.ResultBlackboardKey; this.TsCheckDistance = this.CheckDistance)
    }
    PerformConditionCheckAI(r, t)
    {
        var e = r.AiController;
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
r.GetClass().GetName()]), !1;
        if (this.InitTsVariables(), !this.TsResultBlackboardKey) return !1;
        e = e.CharActorComp;
        if (!e?.Valid) return !1;
        var i = [];
        if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(this.TsPbDataId, i); 0 === i.length) return !1;
        var o, s;
        a = e.Entity.Id;
        l = e.ActorLocation;
        n = this.TsCheckDistance * this.TsCheckDistance;
        let h = 0;
        u = MathUtils_1.MathUtils.MaxFloat;
        for (const _ of i) _.Valid && _.Id !== a && (o = _.Entity.GetComponent(1))?.Valid && (o = o.ActorLocation, n < (s = UE.VectorDouble.DistSquared(l, o)) || s >= u || AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(r, l, o, void 0, !0, !0) && (u = s; h = _.Id));
        return ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(a; this.TsResultBlackboardKey, h), 0 !== h
    }
}
exports.default = TsDecoratorFindNearestWanderPoint;
//# sourceMappingURL=TsDecoratorFindNearestWanderPoint.js.map
