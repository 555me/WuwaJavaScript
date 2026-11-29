"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsAiController_1 = require("../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
CURRENT_PLAYER = "_currentPlayer";
class TsTaskMoveToLocation extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MoveState = 0;
        this.BlackboardMoveState = "";
        this.NavigationOn = !1;
        this.BlackboardLocation = "";
        this.EndDistance = 0;
        this.TurnToSpeed = 0;
        this.OpenDebugNode = !1;
        this.LimitTime = 0;
        this.IsFly = !1;
        this.EndDistanceWhenAllPoints = !1;
        this.IsInitTsVariables = !1;
        this.TsMoveState = 0;
        this.TsBlackboardMoveState = "";
        this.TsNavigationOn = !1;
        this.TsBlackboardLocation = "";
        this.TsOpenDebugNode = !1;
        this.TsLimitTime = -0;
        this.TsIsFly = !1;
        this.TsEndDistanceWhenAllPoints = !1;
        this.TsTurnToSpeed = 0;
        this.EndTime = -0;
        this.MoveComp = void 0;
        this.TsMoveHandleId = 0;
        this.HandleMoveEnd = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMoveState = 0;
        this.TsBlackboardMoveState = "";
        this.TsNavigationOn = !1;
        this.TsBlackboardLocation = "";
        this.TsOpenDebugNode = !1;
        this.TsLimitTime = -0;
        this.TsIsFly = !1;
        this.TsEndDistanceWhenAllPoints = !1;
        this.TsTurnToSpeed = 0;
        this.EndTime = -0;
        this.MoveComp = void 0;
        this.TsMoveHandleId = 0;
        this.HandleMoveEnd = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMoveState = this.MoveState; this.TsNavigationOn = this.NavigationOn; this.TsBlackboardLocation = this.BlackboardLocation; this.TsBlackboardMoveState = this.BlackboardMoveState; this.TsOpenDebugNode = this.OpenDebugNode; this.TsLimitTime = this.LimitTime; this.TsIsFly = this.IsFly; this.TsEndDistanceWhenAllPoints = this.EndDistanceWhenAllPoints; this.TsTurnToSpeed = this.TurnToSpeed)
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s, e, h;
        o = t.AiController;
        o ? (h = (o = o.CharActorComp).Entity; s = Vector_1.Vector.Create(); this.TsBlackboardLocation === CURRENT_PLAYER ? (e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && s.DeepCopy(e) : (e = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(h.Id; this.TsBlackboardLocation)) && s.DeepCopy(e), s.IsNearlyZero() ? (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "TsTaskMoveToLocation没有获取到目标坐标", ["BehaviorTree";
this.TreeAsset.GetName()], ["BlackboardLocation";
this.TsBlackboardLocation]); this.Finish(!1)) : (this.HandleMoveEnd || (this.HandleMoveEnd = t =>
        {
            1 === t ? this.Finish(!0) : this.Finish(!1)
        }); e = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(h.Id; this.TsBlackboardMoveState) ?? this.TsMoveState; this.MoveComp = h.GetComponent(51); h = o.ScaledRadius; o = {
            Points: [
            {
                Index: 0,
                Position: s,
                MoveState: e
            }],
            Navigation: this.TsNavigationOn,
            IsFly: this.TsIsFly,
            DebugMode: this.TsOpenDebugNode,
            Loop: !1,
            Callback: this.HandleMoveEnd,
            ReturnFalseWhenNavigationFailed: !0,
            Distance: this.EndDistance + h,
            TurnSpeed: this.TsTurnToSpeed,
            EndDistanceAllPoints: this.TsEndDistanceWhenAllPoints
        }; this.TsMoveHandleId = this.MoveComp.MoveAlongPath(o, "TsTaskMoveToLocation.ReceiveExecuteAI"), -1 < this.TsLimitTime && (this.EndTime = Time_1.Time.WorldTime + this.TsLimitTime))) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!1))
    }
    ReceiveTickAI(t, i, s)
    {
        t instanceof TsAiController_1.default ? -1 < this.TsLimitTime && this.EndTime < Time_1.Time.WorldTime && this.Finish(!0) : this.Finish(!1)
    }
    OnClear()
    {
        this.MoveComp && (this.MoveComp.StopMoveByHandleId(this.TsMoveHandleId, "TsTaskMoveToLocation.OnClear"); this.MoveComp = void 0);
        this.EndTime = 0
    }
}
exports.default = TsTaskMoveToLocation;
//# sourceMappingURL=TsTaskMoveToLocation.js.map
