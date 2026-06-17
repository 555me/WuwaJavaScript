"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringManorGameplayCloseNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class SpringManorGameplayCloseNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{

    constructor()
    {

        super(...arguments);
        this.l3g = void 0;
        this.yq = void 0;
        this._3g = (e, t) =>
        {

            void 0 === this.l3g || this.l3g !== e || this.yq && t !== this.yq || this.SubmitNode()
        };
        this.OnAfterSubmit = e =>
        {

            super.OnAfterSubmit(e), e && (this.l3g = void 0; this.yq = void 0)
        }
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {

        return !!super.OnCreate(e) && (e = e.Condition).Type === IQuest_1.EChildQuest.CheckSpringFestivalGameplayCompleted && (this.l3g = e.GameplayType.Type; this.yq = e.GameplayType.Id, !0)
    }
    OnStart()
    {}
    OnDestroy()
    {

        super.OnDestroy();
        this.l3g = void 0;
        this.yq = void 0
    }
    AddEventsOnChildQuestStart()
    {

        super.AddEventsOnChildQuestStart(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSpringManorGameplayFinish; this._3g)
    }
    RemoveEventsOnChildQuestEnd()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSpringManorGameplayFinish; this._3g), super.RemoveEventsOnChildQuestEnd()
    }
}
exports.SpringManorGameplayCloseNode = SpringManorGameplayCloseNode;
//# sourceMappingURL=SpringManorGameplayCloseNode.js.map
