"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskUseSkill extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.WaitingSkill = !1
    }
    Constructor() {
        super.Constructor(), this.WaitingSkill = !1
    }
    ReceiveExecuteAI(e, r) {
        this.WaitingSkill = !1
    }
    ReceiveTickAI(e, r, o) {
        const s = e.AiController;
        if (s) {
            const t = s.CharAiDesignComp.Entity.Id;
            var l = s.CharAiDesignComp.Entity.GetComponent(45);
            if (l.Valid) {
                let e = ControllerHolder_1.ControllerHolder.BlackboardController.GetStringValueByEntity(t,
                    "SkillId");
                e = e || "0", this.WaitingSkill || (this.WaitingSkill = !0, l.BeginSkillAsync(Number(e), {
                        Target: s.AiHateList.GetCurrentTarget()
                            ?.Entity,
                        Reason: "TsTaskUseSkill.ReceiveTickAI"
                    })
                    .then(e => {
                        this.FinishExecute(e), e && s.AiSkill && s.AiSkill.SetSkillCdFromNow(
                                ControllerHolder_1.ControllerHolder.BlackboardController
                                .GetIntValueByEntity(t, "SkillInfoId")), ControllerHolder_1
                            .ControllerHolder.BlackboardController.RemoveValueByEntity(t, "SkillId"),
                            ControllerHolder_1.ControllerHolder.BlackboardController
                            .RemoveValueByEntity(t, "SkillInfoId")
                    }))
            } else this.FinishExecute(!1)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type", e
            .GetClass()
            .GetName()
        ]), this.FinishExecute(!1)
    }
}
exports.default = TsTaskUseSkill;
//# sourceMappingURL=TsTaskUseSkill.js.map
