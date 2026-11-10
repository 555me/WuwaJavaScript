"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
GlobalData_1 = require("../../../../../GlobalData");
BehaviorTreeDefines_1 = require("../../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines");
CommonBtRuntimeHelper_1 = require("../../../../../LevelGamePlay/LevelAi/BehaviorTree/CommonBtRuntimeHelper");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
TsAiController_1 = require("../../../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
class TsTaskPatrolWithEvents extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.UseLastMoveIndex = !1;
        this.StartWithNearestPoint = !1;
        this.SplineId = 0;
        this.Version = 0;
        this.RandomDistanceMin = 0;
        this.RandomDistanceMax = 0;
        this.PerformComp = void 0;
        this.IsInitTsVariables = !1;
        this.TsStartWithNearestPoint = !1;
        this.TsSplineId = 0;
        this.TsRandomDistanceMin = 0;
        this.TsRandomDistanceMax = 0
    }
    Constructor()
    {
        super.Constructor();
        this.PerformComp = void 0;
        this.IsInitTsVariables = !1;
        this.TsStartWithNearestPoint = !1;
        this.TsSplineId = 0;
        this.TsRandomDistanceMin = 0;
        this.TsRandomDistanceMax = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsStartWithNearestPoint = this.StartWithNearestPoint; this.TsSplineId = this.SplineId; this.TsRandomDistanceMin = this.RandomDistanceMin; this.TsRandomDistanceMax = this.RandomDistanceMax)
    }
    ReceiveExecuteAI(e, r)
    {
        this.InitTsVariables();
        var i = e.AiController;
        if (i)
        {
            var t = i.CharAiDesignComp.Entity;
            if (this.PerformComp = t.GetComponent(53); this.PerformComp)
                if (t.GetComponent(55)) switch (this.Version)
                {
                    case 0:
                        this.ExecuteWithVersion0(t);
                        break;
                    case 1:
                        this.ExecuteWithVersion1(t);
                        break;
                    default:
                        this.FinishExecute(!1)
                }
            else this.FinishExecute(!1);
            else this.FinishExecute(!1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
e.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
    OnAbort()
    {
        this.PerformComp?.PerformStopMove(3,
        {
            SplineId: this.TsSplineId,
            Context: "PatrolWithEvents",
            Method: 0
        })
    }
    OnClear()
    {
        this.AIOwner instanceof TsAiController_1.default && (this.PerformComp = void 0)
    }
    ExecuteWithVersion0(r)
    {
        const i = r.GetComponent(55);
        var e = {
            SplineId: this.TsSplineId,
            Context: "PatrolWithEvents",
            DebugMode: !1,
            StartMode: this.TsStartWithNearestPoint ? 1 : 0,
            RandomDistanceRange: this.TsRandomDistanceMin || this.TsRandomDistanceMax ? [this.TsRandomDistanceMin;
this.TsRandomDistanceMax] : void 0,
            ReturnFalseWhenNavigationFailed: !1,
            OnArrivePointHandle: e =>
            {
                ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(r.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolPointIndexName, e)
            },
            OnTriggerActionsHandle: () =>
            {
                var e = i.GetLastPointRawIndex();
                e = BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolActionStateName(this.TsSplineId, e);
                ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(r.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, e)
            },
            OnPatrolEndHandle: e =>
            {
                ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(r.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, BehaviorTreeDefines_1.BehaviorTreeDefines.PatrolFinishName);
                this.Finish(1 === e)
            }
        };
        this.PerformComp.PerformStartMove(3, e)
    }
    ExecuteWithVersion1(i)
    {
        if (!this.TryResumeSplineActions(i))
        {
            const t = i.GetComponent(55);
            var e = {
                SplineId: this.TsSplineId,
                Context: "PatrolWithEvents",
                DebugMode: !1,
                StartMode: this.TsStartWithNearestPoint ? 1 : 0,
                ReturnFalseWhenNavigationFailed: !1,
                OnArrivePointHandle: e =>
                {
                    ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(i.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolPointIndexName, e)
                },
                OnTriggerActionsHandle: () =>
                {
                    var e = t.GetLastPointRawIndex();
                    r = t.GetPointActions(e);
                    ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(i.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolActionStateName(this.TsSplineId, e, !0)), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(i.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName, 1), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(i.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionTypeName, CommonBtRuntimeHelper_1.CommonBtRuntimeHelper.GetCommonActionNodeId(r[0].Name) ?? -1)
                },
                OnPatrolEndHandle: e =>
                {
                    ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(i.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, BehaviorTreeDefines_1.BehaviorTreeDefines.PatrolFinishName);
                    this.Finish(1 === e)
                }
            };
            this.PerformComp.PerformStartMove(3, e, () =>
            {
                ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(i.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName, 0)
            })
        }
    }
    TryResumeSplineActions(e)
    {
        var r, i;
        t = e.GetComponent(55);
        return !!t.HasPatrolRecord(this.TsSplineId) && (r = t.GetLastPointRawIndex(), 0 !== (i = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(e.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName) ?? 0)) && i < ((t = t.GetPointActions(r))?.length ?? 0) && (ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(e.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolStateName, BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolActionStateName(this.TsSplineId, r, !0)), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(e.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName, i + 1), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(e.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionTypeName, CommonBtRuntimeHelper_1.CommonBtRuntimeHelper.GetCommonActionNodeId(t[i].Name) ?? -1), !0)
    }
}
exports.default = TsTaskPatrolWithEvents;
//# sourceMappingURL=TsTaskPatrolWithEvents.js.map
