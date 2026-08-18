"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
TimeUtil_1 = require("../../../Common/TimeUtil");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
TsAiController_1 = require("../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskSetCoolDown extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Id = 0;
        this.CoolDownTime = 0;
        this.IsInitTsVariables = !1;
        this.TsId = 0;
        this.TsCoolDownTime = 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsId = 0;
        this.TsCoolDownTime = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsId = this.Id; this.TsCoolDownTime = this.CoolDownTime * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    ReceiveExecuteAI(e, t)
    {
        this.InitTsVariables();
        var s;
        i = e instanceof TsAiController_1.default ? e.AiController : void 0;
        i ? (s = ModelManager_1.ModelManager.GameModeModel.IsMulti ? TimeUtil_1.TimeUtil.GetServerTimeStamp() : Time_1.Time.WorldTime; i.SetCoolDownTime(this.TsId, s + this.TsCoolDownTime, !0, "行为树Task"); this.FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type", e?.GetClass().GetName() ?? "undefined"]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskSetCoolDown;
//# sourceMappingURL=TsTaskSetCoolDown.js.map
