"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowExecClientBattleAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    LevelEventExecClientBattleAction_1 = require("../../LevelGamePlay/LevelEvents/LevelEventExecClientBattleAction"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowExecClientBattleAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.pDe = void 0
    }
    Init(e) {
        return this.pDe = e, this
    }
    OnExecute() {
        if (this.pDe) switch (this.pDe.ClientBattleOption.Type) {
            case "SendTagEventToControlCharacter":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction.HandleSendTagEvent(this
                    .pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1)
                    });
                break;
            case "TriggerHookPointSkill":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction.HandleHookPointSkill(
                    this.pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent",
                            79, "[LevelFlowExecClientBattleAction] HandleHookPointSkill执行失败", [
                                "ActionId", this.ActionId
                            ])
                    });
                break;
            case "TriggerMotorSkill":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction.HandleMotorSkill(this
                    .pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1), Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent",
                            79, "[LevelFlowExecClientBattleAction] HandleHookPointSkill执行失败", [
                                "ActionId", this.ActionId
                            ])
                    });
                break;
            case "FollowShooterSkill":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction
                    .HandleFollowShooterSkill(this.pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1)
                    });
                break;
            case "GroupAiCommunicate":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction
                    .HandleGroupAiCommunicate(this.pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1)
                    });
                break;
            case "MonsterNpcInteract":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction
                    .HandleMonsterNpcInteract(this.pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1)
                    });
                break;
            case "ChangeAnimalEmotionBubble":
                LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction
                    .HandleChangeAnimalEmotionBubble(this.pDe.ClientBattleOption, () => {
                        this.FinishExecute(!0)
                    }, () => {
                        this.FinishExecute(!1)
                    })
        } else this.FinishExecute(!1)
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["Param", this.pDe])
    }
}
exports.LevelFlowExecClientBattleAction = LevelFlowExecClientBattleAction;
//# sourceMappingURL=LevelFlowExecClientBattleAction.js.map
