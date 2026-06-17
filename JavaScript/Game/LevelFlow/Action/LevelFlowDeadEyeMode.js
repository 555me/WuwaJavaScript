"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowDeadEyeMode = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowDeadEyeMode extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.OPt = void 0;
        this.YXm = () =>
        {

            this.FinishExecute(!0)
        }
    }
    Init(e)
    {

        return this.OPt = e, this
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDeadEyeModeFinish; this.YXm)
    }
    OnExecute()
    {

        this.OPt ? ControllerHolder_1.ControllerHolder.DeadEyeModeController.EnterDeadEyeModeWithoutEntity(this.OPt) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "执行行为LevelFlowDeadEyeMode失败，参数错误"); this.FinishExecute(!1))
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDeadEyeModeFinish; this.YXm)
    }
}
exports.LevelFlowDeadEyeMode = LevelFlowDeadEyeMode;
//# sourceMappingURL=LevelFlowDeadEyeMode.js.map
