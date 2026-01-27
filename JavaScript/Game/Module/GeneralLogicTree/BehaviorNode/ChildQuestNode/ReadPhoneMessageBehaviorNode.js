"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ReadPhoneMessageBehaviorNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class ReadPhoneMessageBehaviorNode extends ChildQuestNodeBase_1.ChildQuestNodeBase {
    constructor() {
        super(...arguments), this.QXt = !1, this.hMf = 0, this.lMf = (e, t, s) => {
            e !== this.hMf || this.Submitting || this.QXt || s && this.SubmitNode()
        }, this.OnAfterSubmit = e => {
            super.OnAfterSubmit(e), e && (this.QXt = !0)
        }
    }
    get CorrelativeEntities() {}
    OnCreate(e) {
        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.ReadPhoneMessage && !!e.PhoneMessageId && (this.hMf = e.PhoneMessageId, !0)
    }
    OnStart() {
        this.QXt = !1
    }
    OnDestroy() {
        super.OnDestroy()
    }
    AddEventsOnChildQuestStart() {
        super.AddEventsOnChildQuestStart(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgReadProgressUpdate, this.lMf)
    }
    RemoveEventsOnChildQuestEnd() {
        super.RemoveEventsOnChildQuestEnd(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgReadProgressUpdate, this.lMf)
    }
}
exports.ReadPhoneMessageBehaviorNode = ReadPhoneMessageBehaviorNode;
//# sourceMappingURL=ReadPhoneMessageBehaviorNode.js.map