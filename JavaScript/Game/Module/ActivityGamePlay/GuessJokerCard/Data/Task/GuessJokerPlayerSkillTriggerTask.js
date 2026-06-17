"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerPlayerSkillTriggerTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerUtils_1 = require("../../GuessJokerUtils");
GuessJokerPlotAction_1 = require("../Action/GuessJokerPlotAction");
GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerPlayerSkillTriggerTask extends GuessJokerTaskBase_1.GuessJokerTaskBase
{

    constructor(e)
    {

        super();
        this.wmo = 0;
        this.aLf = 0;
        this.Q$f = !1;
        this.Z7g = !1;
        this.W$f = 0;
        this.TaskType = 1;
        this.wmo = e.wXm;
        this.aLf = e.AXm;
        this.Q$f = !1;
        this.FinishTime = GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerPlayerSkillConsiderTime")
    }
    OnExecute()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, `玩家技能触发：${

this.wmo
} 剩余次数：` + this.aLf);
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        if (s)
        {

            ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetNpcEnterInteractiveStage(!0);
            s.SetCurrentSkillInfo(this.wmo; this.aLf);
            s.ShowSkillInteractivePanel(!0);
            s.SetSkillProgress(0, 0);
            const r = ControllerHolder_1.ControllerHolder.GuessJokerController;
            s.SetPlayerSkillRequestCallback(e =>
            {

                this.IsFinished() || this.Z7g ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, "任务已完成或正在自动放弃，忽略玩家点击") : this.CanSendRequest() ? (this.SetRequestFinished(!0), r.JokerGuessUseSkillRequest(this.wmo, e, () =>
                {

                    this.Q$f = !0;
                    s.ShowSkillInteractivePanel(!1);
                    this.FinishTask()
                })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, "技能请求进行中，忽略重复点击")
            }), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([new GuessJokerPlotAction_1.GuessJokerPlotAction(0, 8)])
        }
        else this.FinishTask()
    }
    OnTick(e)
    {

        var s = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        !s || this.FinishTime <= 0 || (this.W$f += e; e = Math.min(1; this.W$f / this.FinishTime); s.SetSkillProgress(0, e))
    }
    OnComplete()
    {

        const e = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        e && (this.Z7g = !0; this.Q$f ? (e.ShowSkillInteractivePanel(!1); e.SetSkillProgress(0, 0)) : ControllerHolder_1.ControllerHolder.GuessJokerController.JokerGuessUseSkillRequest(this.wmo, !1, () =>
        {

            e.ShowSkillInteractivePanel(!1);
            e.SetSkillProgress(0, 0)
        })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetNpcEnterInteractiveStage(!1)
    }
}
exports.GuessJokerPlayerSkillTriggerTask = GuessJokerPlayerSkillTriggerTask;
//# sourceMappingURL=GuessJokerPlayerSkillTriggerTask.js.map
