"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerRoundPlayStage = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerAiCheckCardTask_1 = require("../../Data/Task/GuessJokerAiCheckCardTask"),
    GuessJokerAiDrawCardTask_1 = require("../../Data/Task/GuessJokerAiDrawCardTask"),
    GuessJokerAiPlayCardTask_1 = require("../../Data/Task/GuessJokerAiPlayCardTask"),
    GuessJokerAiSkillTriggerTask_1 = require("../../Data/Task/GuessJokerAiSkillTriggerTask"),
    GuessJokerPlayerDrawCardTask_1 = require("../../Data/Task/GuessJokerPlayerDrawCardTask"),
    GuessJokerPlayerPlayCardTask_1 = require("../../Data/Task/GuessJokerPlayerPlayCardTask"),
    GuessJokerPlayerSkillTriggerTask_1 = require("../../Data/Task/GuessJokerPlayerSkillTriggerTask"),
    GuessJokerRoundStartTask_1 = require("../../Data/Task/GuessJokerRoundStartTask"),
    GuessJokerSettleTask_1 = require("../../Data/Task/GuessJokerSettleTask"),
    GuessJokerSkillExecuteTask_1 = require("../../Data/Task/GuessJokerSkillExecuteTask"),
    GuessJokerUpdateHpTask_1 = require("../../Data/Task/GuessJokerUpdateHpTask"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerRoundPlayStage extends GuessJokerStageBase_1.GuessJokerStageBase {
    constructor() {
        super(...arguments), this.TaskList = [], this.CurrentTask = void 0, this.cLf = () => {
            this.coc(), this.g_u()
        }
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuessJokerCardUpdateTaskData, this.cLf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuessJokerCardUpdateTaskData, this.cLf)
    }
    OnEnter() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "RoundPlay Stage OnEnter"), this.dLf(),
            this.g_u()
    }
    OnTick(e) {
        this.CurrentTask && (this.CurrentTask.Tick(e), this.CurrentTask.IsFinished()) && (this.TaskList.shift(),
            this.CurrentTask = void 0, this.g_u())
    }
    dLf() {
        this.coc(), Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78,
            "RoundPlay Stage InitTaskList: " + this.TaskList.length)
    }
    coc() {
        for (const s of ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetTaskDataList()) {
            var e = this.CreateTaskData(s);
            e && this.TaskList.push(e)
        }
    }
    g_u() {
        var e;
        this.CurrentTask || (0 === this.TaskList.length ? Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "GuessJokerCard", 78, "RoundPlay Stage TryExecuteTask: No task") : (this.CurrentTask = this
            .TaskList[0], this.CurrentTask.Execute(), e = this.TaskList.map(e => e.constructor.name),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "猜鬼牌待执行Task列表: " + e.join(
                ", "))))
    }
    CreateTaskData(e) {
        let s = void 0;
        switch (e.nKn) {
            case Protocol_1.Aki.Protocol.Rvf.Proto_EnterNewRound:
                s = new GuessJokerRoundStartTask_1.GuessJokerRoundStartTask(e.Mvf);
                break;
            case Protocol_1.Aki.Protocol.Rvf.Cvf:
                s = this.mLf(e.yvf);
                break;
            case Protocol_1.Aki.Protocol.Rvf.OXm:
                s = this.fLf(e.Svf);
                break;
            case Protocol_1.Aki.Protocol.Rvf.Proto_TriggerSkill:
                s = this.gLf(e.Evf);
                break;
            case Protocol_1.Aki.Protocol.Rvf.Proto_ExecSkill:
                s = new GuessJokerSkillExecuteTask_1.GuessJokerSkillExecuteTask(e.Ivf);
                break;
            case Protocol_1.Aki.Protocol.Rvf.Proto_HealthHpRefresh:
                s = new GuessJokerUpdateHpTask_1.GuessJokerUpdateHpTask(e.Tvf);
                break;
            case Protocol_1.Aki.Protocol.Rvf.Proto_SettleResult:
                s = new GuessJokerSettleTask_1.GuessJokerSettleTask(e.qI_);
                break;
            case Protocol_1.Aki.Protocol.Rvf.Proto_DisPlayCard:
                s = new GuessJokerAiCheckCardTask_1.GuessJokerAiCheckCardTask(e.Jrg)
        }
        return s
    }
    mLf(e) {
        let s = void 0;
        var r = GuessJokerUtils_1.GuessJokerUtils.ServerPlayerTransToClient(e.gvf);
        return s = 0 === r ? new GuessJokerPlayerDrawCardTask_1.GuessJokerPlayerDrawCardTask :
            new GuessJokerAiDrawCardTask_1.GuessJokerAiDrawCardTask(e)
    }
    fLf(e) {
        let s = void 0;
        var r = GuessJokerUtils_1.GuessJokerUtils.ServerPlayerTransToClient(e.fvf);
        return s = 0 === r ? new GuessJokerPlayerPlayCardTask_1.GuessJokerPlayerPlayCardTask :
            new GuessJokerAiPlayCardTask_1.GuessJokerAiPlayCardTask(e)
    }
    gLf(e) {
        let s = void 0;
        var r = GuessJokerUtils_1.GuessJokerUtils.ServerPlayerTransToClient(e.PXm);
        return s = new(0 === r ? GuessJokerPlayerSkillTriggerTask_1.GuessJokerPlayerSkillTriggerTask :
            GuessJokerAiSkillTriggerTask_1.GuessJokerAiSkillTriggerTask)(e)
    }
}
exports.GuessJokerRoundPlayStage = GuessJokerRoundPlayStage;
//# sourceMappingURL=GuessJokerRoundPlayStage.js.map
