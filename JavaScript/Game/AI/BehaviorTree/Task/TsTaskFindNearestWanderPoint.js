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
class TsTaskFindNearestWanderPoint extends UE.BTTask_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.PbDataIds = new UE.TArray;
        this.ResultBlackboardKey = "";
        this.ResultIndexKey = "";
        this.CheckDistance = 0;
        this.IsResetSearchedWanderPointCount = !1;
        this.IsInitTsVariables = !1;
        this.TsPbDataIds = new Map;
        this.TsResultBlackboardKey = "";
        this.TsResultIndexKey = "";
        this.TsCheckDistance = 0;
        this.TsIsResetSearchedWanderPointCount = !1;
        this.EntityList = [];
        this.TempEntityList = []
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsPbDataIds = new Map;
        this.TsResultBlackboardKey = "";
        this.TsResultIndexKey = "";
        this.TsCheckDistance = 0;
        this.TsIsResetSearchedWanderPointCount = !1;
        this.EntityList = [];
        this.TempEntityList = []
    }
    InitTsVariables()
    {
        if (!this.IsInitTsVariables || GlobalData_1.GlobalData.IsPlayInEditor)
        {
            this.IsInitTsVariables = !0;
            this.TsPbDataIds.clear();
            for (let t = 0; i = this.PbDataIds.Num(); t < i; t++)
            {
                var s = this.PbDataIds.Get(t);
                this.TsPbDataIds.set(s, t)
            }
            this.TsResultBlackboardKey = this.ResultBlackboardKey;
            this.TsCheckDistance = this.CheckDistance;
            this.TsResultIndexKey = this.ResultIndexKey;
            this.TsIsResetSearchedWanderPointCount = this.IsResetSearchedWanderPointCount
        }
    }
    ReceiveExecuteAI(r, t)
    {
        var o = r.AiController;
        if (o)
            if (this.InitTsVariables(); this.TsResultBlackboardKey)
            {
                o = o.CharActorComp;
                if (o?.Valid)
                {
                    var h = o.Entity.Id;
                    let t = this.EntityList.length = 0;
                    for (const i of this.TsPbDataIds.keys())
                        if (ModelManager_1.ModelManager.IdlePerformModel.HasAiSearchedWanderPointId(h, i)) t++;
                        else
                        {
                            this.TempEntityList.length = 0, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(i; this.TempEntityList);
                            for (const s of this.TempEntityList) s.Valid && this.EntityList.push(s)
                        } if (0 === this.EntityList.length) this.TsIsResetSearchedWanderPointCount && t >= this.TsPbDataIds.size && ModelManager_1.ModelManager.IdlePerformModel.ClearAiSearchedWanderPointIdSet(h);
                    this.FinishExecute(!1);
                    else
                    {
                        var l, a, n;
                        _ = o.ActorLocation;
                        M = this.TsCheckDistance * this.TsCheckDistance;
                        let t = 0;
                        i = 0;
                        s = MathUtils_1.MathUtils.MaxFloat;
                        e = !1;
                        for (const d of this.EntityList) d.Valid && d.Id !== h && (l = d.Entity.GetComponent(1))?.Valid && (l = l.ActorLocation, M < (a = UE.VectorDouble.DistSquared(_, l)) || a >= s || (n = d.Entity.GetComponent(0)?.GetPbDataId() ?? 0, AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(r, _, l, void 0, !0, !0) && (s = a; t = d.Id; i = n; e = !0)));
                        e ? (ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(h; this.TsResultIndexKey; this.TsPbDataIds.get(i) ?? -1), ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(h; this.TsResultBlackboardKey, t), ModelManager_1.ModelManager.IdlePerformModel.AddAiSearchedWanderPointId(h, i); this.FinishExecute(!0)) : (ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(h; this.TsResultIndexKey, -1), ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(h; this.TsResultBlackboardKey, 0); this.FinishExecute(!1))
                    }
                }
                else this.FinishExecute(!1)
            }
        else this.FinishExecute(!1);
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
r.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
}
exports.default = TsTaskFindNearestWanderPoint;
//# sourceMappingURL=TsTaskFindNearestWanderPoint.js.map
