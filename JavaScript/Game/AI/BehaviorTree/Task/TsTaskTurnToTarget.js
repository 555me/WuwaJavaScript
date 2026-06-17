"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase"),
    CURRENT_PLAYER = "_currentPlayer";
class TsTaskTurnToTarget extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.BlackboardKeyActor = "", this.TurnSpeed = 0, this.IsInitTsVariables = !1, this
            .TsBlackboardKeyActor = "", this.TsTurnSpeed = 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsBlackboardKeyActor = "", this.TsTurnSpeed = 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsBlackboardKeyActor = this.BlackboardKeyActor, this.TsTurnSpeed = this.TurnSpeed)
    }
    ReceiveTickAI(e, r, t) {
        this.InitTsVariables();
        var s = e.AiController;
        if (s) {
            var i = s.CharActorComp;
            let e = s.AiHateList.GetCurrentTarget()
                ?.Entity?.GetComponent(3);
            if (this.TsBlackboardKeyActor === CURRENT_PLAYER) {
                var o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(3);
                if (!o) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "不存在玩家"));
                e = o
            } else this.TsBlackboardKeyActor && (o = ControllerHolder_1.ControllerHolder.BlackboardController
                .GetEntityIdByEntity(s.CharAiDesignComp.Entity.Id, this.TsBlackboardKeyActor)) && (e =
                EntitySystem_1.EntitySystem.GetComponent(o, 3));
            e ? (AiContollerLibrary_1.AiControllerLibrary.TurnToTarget(i, e.ActorLocationProxy, this
                .TsTurnSpeed), this.FinishExecute(!0)) : this.FinishExecute(!1)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type", e
            .GetClass()
            .GetName()
        ]), this.FinishExecute(!1)
    }
}
exports.default = TsTaskTurnToTarget;
//# sourceMappingURL=TsTaskTurnToTarget.js.map
