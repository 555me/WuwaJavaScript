"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log"),
    GlobalData_1 = require("../../../GlobalData"),
    PlayMontageUtils_1 = require("../../../NewWorld/Character/Npc/Logics/PlayMontageUtils"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskPlayWalkingOverlayMontage extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.MontageId = 0, this.LoopDuration = 0, this.RepeatTimes = 0, this
            .IsInitTsVariables = !1, this.TsMontageId = 0, this.TsLoopDuration = 0, this.TsRepeatTimes = 0, this
            .AnimComp = void 0, this.PlayingMontageId = 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsMontageId = 0, this.TsLoopDuration = 0, this
            .TsRepeatTimes = 0, this.AnimComp = void 0, this.PlayingMontageId = 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsMontageId = this.MontageId, this.TsLoopDuration = this.LoopDuration, this.TsRepeatTimes =
            this.RepeatTimes)
    }
    ReceiveExecuteAI(t, s) {
        this.InitTsVariables();
        var i = t.AiController;
        i ? (this.AnimComp = i.CharActorComp.Entity?.GetComponent(191), this.AnimComp && (i =
                new PlayMontageUtils_1.PlayMontageConfig(this.TsRepeatTimes, this.TsLoopDuration), this
                .PlayingMontageId && PlayMontageUtils_1.PlayMontageUtils.ClearAndEndMontage(this
                    .PlayingMontageId), this.PlayingMontageId = PlayMontageUtils_1.PlayMontageUtils
                .LoadAndPlayMontageByOverlapId(this.AnimComp, this.TsMontageId, i))) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("BehaviorTree", 29, "错误的Controller类型", ["Type", t.GetClass()
                .GetName()
            ]), this.FinishExecute(!0)
    }
}
exports.default = TsTaskPlayWalkingOverlayMontage;
//# sourceMappingURL=TsTaskPlayWalkingOverlayMontage.js.map
