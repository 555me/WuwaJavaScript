"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    TsTaskAbortImmediatelyBase_1 = require("./../TsTaskAbortImmediatelyBase");
class TsTaskKeepFollowing extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.DataAssetPath = void 0, this.IsInitTsVariables = !1, this.TsDataAssetPath =
            "", this.HasStarted = !1, this.MoveComp = void 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsDataAssetPath = "", this.HasStarted = !1, this
            .MoveComp = void 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsDataAssetPath = this.DataAssetPath?.ToAssetPathName() ?? "")
    }
    ReceiveExecuteAI(e, s) {
        this.InitTsVariables();
        var t, o, i = e.AiController;
        i ? (t = this.TsDataAssetPath) ? (o = Global_1.Global.BaseCharacter?.CharacterActorComponent) ? (this
            .MoveComp = i?.CharActorComp?.Entity?.GetComponent(50), (i = this.MoveComp?.MoveController) ?
            this.HasStarted || (this.HasStarted = !0, i.StartKeepFollowingWithDataAssetPath(o, t)) : (Log_1
                .Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 42, "MoveController无效，无法启动持续跟随"), this
                .FinishExecute(!1))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 42,
            "不存在玩家CharacterActorComponent，无法启动持续跟随"), this.FinishExecute(!1)) : (Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("BehaviorTree", 42, "DataAssetPath为空，无法启动持续跟随"), this.FinishExecute(!1)) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("BehaviorTree", 42, "错误的Controller类型", ["Type", e
                ?.GetClass()
                ?.GetName() ?? "Unknown"
            ]), this.FinishExecute(!1))
    }
    OnClear() {
        this.HasStarted && (this.HasStarted = !1, this.MoveComp?.MoveController?.StopKeepHoldingHands())
    }
}
exports.default = TsTaskKeepFollowing;
//# sourceMappingURL=TsTaskKeepFollowing.js.map
