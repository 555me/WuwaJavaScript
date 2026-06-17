"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowSequenceEventCondition = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelFlowConditionBase_1 = require("./LevelFlowConditionBase");
class LevelFlowSequenceEventCondition extends LevelFlowConditionBase_1.LevelFlowConditionBase
{

    constructor()
    {

        super(...arguments);
        this.pDe = StringUtils_1.EMPTY_STRING;
        this.Ftm = e =>
        {

            e === this.pDe && this.FinishExecute(!0)
        }
    }
    Init(e)
    {

        return this.pDe = e, this
    }
    OnEnter()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelFlowSequenceTriggerEvent; this.Ftm)
    }
    OnExit()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelFlowSequenceTriggerEvent; this.Ftm)
    }
    OnReset()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelFlowSequenceTriggerEvent; this.Ftm)
    }
}
exports.LevelFlowSequenceEventCondition = LevelFlowSequenceEventCondition;
//# sourceMappingURL=LevelFlowSequenceEventCondition.js.map
