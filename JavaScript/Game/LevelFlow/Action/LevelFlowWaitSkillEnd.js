"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowWaitSkillEnd = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowWaitSkillEnd extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.wmo = 0;
        this.E0 = 0;
        this.bJe = (e, t) =>
        {

            t === this.wmo && e === this.E0 && this.FinishExecute(!0)
        }
    }
    Init(e, t)
    {

        return this.wmo = e;
        this.E0 = t, this
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillEnd; this.bJe)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.bJe)
    }
    LogExecuteInfo()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId";
this.ActionId], ["ActionName";
this.constructor.name], ["EntityId";
this.E0], ["SkillId";
this.wmo])
    }
}
exports.LevelFlowWaitSkillEnd = LevelFlowWaitSkillEnd;
//# sourceMappingURL=LevelFlowWaitSkillEnd.js.map
