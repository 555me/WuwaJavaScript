"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    KeepFollowingMoveLogic_1 = require("../../../../NewWorld/Character/Common/Component/Move/KeepFollowingMoveLogic"),
    TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskKeepFollowingGuideSpline extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.DataAssetPath = void 0, this.SplinePbdataId = 0, this.WaitingRange = 0, this
            .SingleLane = !1, this.IsInitTsVariables = !1, this.TsDataAssetPath = "", this.TsSplinePbdataId = 0,
            this.TsWaitingRange = 0, this.TsSingleLane = !1, this.HasStarted = !1, this.MoveComp = void 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsDataAssetPath = "", this.TsSplinePbdataId = 0,
            this.TsWaitingRange = 0, this.TsSingleLane = !1, this.HasStarted = !1, this.MoveComp = void 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsDataAssetPath = this.DataAssetPath?.ToAssetPathName() ?? "", this.TsSplinePbdataId = this
            .SplinePbdataId, this.TsWaitingRange = this.WaitingRange, this.TsSingleLane = this.SingleLane)
    }
    ReceiveExecuteAI(e, i) {
        this.InitTsVariables();
        var t, s, o = e.AiController;
        o ? (t = this.TsDataAssetPath) ? (s = Global_1.Global.BaseCharacter?.CharacterActorComponent) ? (this
            .MoveComp = o?.CharActorComp?.Entity?.GetComponent(50), (o = this.MoveComp?.MoveController) ?
            this.HasStarted || (this.HasStarted = !0, o.StartSplineKeepFollowingWithDataAssetPath(s, t,
                new KeepFollowingMoveLogic_1.SplineDistanceParams(this.TsSplinePbdataId, 0, 0, this
                    .TsWaitingRange, this.TsSingleLane), () => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 42, "样条移动完成"), this
                        .HasStarted && (this.HasStarted = !1, this.FinishExecute(!0))
                })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 42,
                "MoveController无效，无法启动持续跟随"), this.FinishExecute(!1))) : (Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("BehaviorTree", 42, "不存在玩家CharacterActorComponent，无法启动持续跟随"), this.FinishExecute(!1)) : (
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 42, "DataAssetPath为空，无法启动持续跟随"), this
            .FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 42,
            "错误的Controller类型 ", ["Type", e?.GetClass()
                ?.GetName() ?? "Unknown"
            ]), this.FinishExecute(!1))
    }
    OnClear() {
        this.HasStarted && (this.HasStarted = !1, this.MoveComp?.MoveController?.StopKeepHoldingHands())
    }
}
exports.default = TsTaskKeepFollowingGuideSpline;
//# sourceMappingURL=TsTaskKeepFollowingGuideSpline.js.map
