"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReadPhoneMessageBehaviorNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class ReadPhoneMessageBehaviorNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{
    constructor()
    {
        super(...arguments);
        this.QXt = !1;
        this.ATf = 0;
        this.DTf = (e, t, s) =>
        {
            e !== this.ATf || this.Submitting || this.QXt || s && this.SubmitNode()
        };
        this.OnAfterSubmit = e =>
        {
            super.OnAfterSubmit(e), e && (this.QXt = !0)
        }
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {
        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.ReadPhoneMessage && !!e.PhoneMessageId && (this.ATf = e.PhoneMessageId, !0)
    }
    OnStart()
    {
        this.QXt = !1, ModelManager_1.ModelManager.PhoneMsgModel.IsShortMsgRead(this.ATf) && this.SubmitNode()
    }
    OnDestroy()
    {
        super.OnDestroy()
    }
    AddEventsOnChildQuestStart()
    {
        super.AddEventsOnChildQuestStart(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgReadProgressUpdate; this.DTf)
    }
    RemoveEventsOnChildQuestEnd()
    {
        super.RemoveEventsOnChildQuestEnd(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgReadProgressUpdate; this.DTf)
    }
}
exports.ReadPhoneMessageBehaviorNode = ReadPhoneMessageBehaviorNode;
//# sourceMappingURL=ReadPhoneMessageBehaviorNode.js.map
