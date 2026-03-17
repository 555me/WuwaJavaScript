"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorGameplayCloseNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class SpringManorGameplayCloseNode extends ChildQuestNodeBase_1.ChildQuestNodeBase {
    constructor() {
        super(...arguments), this.$Ng = void 0, this.yq = void 0, this.WNg = (e, t) => {
            void 0 === this.$Ng || this.$Ng !== e || this.yq && t !== this.yq || this.SubmitNode()
        }, this.OnAfterSubmit = e => {
            super.OnAfterSubmit(e), e && (this.$Ng = void 0, this.yq = void 0)
        }
    }
    get CorrelativeEntities() {}
    OnCreate(e) {
        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.CheckSpringFestivalGameplayCompleted && (this.$Ng = e.GameplayType.Type, this.yq = e.GameplayType.Id, !0)
    }
    OnStart() {}
    OnDestroy() {
        super.OnDestroy(), this.$Ng = void 0, this.yq = void 0
    }
    AddEventsOnChildQuestStart() {
        super.AddEventsOnChildQuestStart(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSpringManorGameplayFinish, this.WNg)
    }
    RemoveEventsOnChildQuestEnd() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSpringManorGameplayFinish, this.WNg), super.RemoveEventsOnChildQuestEnd()
    }
}
exports.SpringManorGameplayCloseNode = SpringManorGameplayCloseNode;
//# sourceMappingURL=SpringManorGameplayCloseNode.js.map