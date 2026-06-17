"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class RhythmGameNode extends ChildQuestNodeBase_1.ChildQuestNodeBase {
    constructor() {
        super(...arguments), this._vC = () => {
            this.SubmitNode()
        }, this.OnAfterSubmit = e => {
            super.OnAfterSubmit(e), e && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnRhythmGameFinish, this._vC) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnRhythmGameFinish, this._vC)
        }
    }
    get CorrelativeEntities() {}
    OnCreate(e) {
        return !!super.OnCreate(e) && e.Condition.Type === IQuest_1.EChildQuest.FinishRhythmSpaceship && (
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFinish, this._vC), !0)
    }
    OnDestroy() {
        super.OnDestroy(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRhythmGameFinish, this
            ._vC) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFinish, this._vC)
    }
}
exports.RhythmGameNode = RhythmGameNode;
//# sourceMappingURL=RhythmGameNode.js.map
