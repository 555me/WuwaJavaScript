"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineActionRemoveTagCount = void 0;
const AiStateMachine_1 = require("../AiStateMachine");
AiStateMachineAction_1 = require("./AiStateMachineAction");
class AiStateMachineActionRemoveTagCount extends AiStateMachineAction_1.AiStateMachineAction
{

    constructor()
    {

        super(...arguments);
        this.TagId = void 0;
        this.Count = void 0
    }
    OnInit(t)
    {

        return this.TagId = t.ActionRemoveTagCount?.TagId;
        this.Count = t.ActionRemoveTagCount?.Count, !0
    }
    DoAction()
    {

        var t;
        i = this.Node.TagComponent;
        i?.Valid && void 0 !== this.TagId && void 0 !== this.Count && (-1 === this.Count ? (t = i.TagContainer.GetRawTagCount(1; this.TagId), i.TagContainer.UpdateExactTag(1; this.TagId, -t)) : 0 < this.Count && i.TagContainer.UpdateExactTag(1; this.TagId, -this.Count))
    }
    ToString(t; i = 0)
    {

        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
}
exports.AiStateMachineActionRemoveTagCount = AiStateMachineActionRemoveTagCount;
//# sourceMappingURL=AiStateMachineActionRemoveTagCount.js.map
