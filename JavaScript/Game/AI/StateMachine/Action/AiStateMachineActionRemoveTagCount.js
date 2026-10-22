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
        var t = this.Node.TagComponent;
        if (t?.Valid && void 0 !== this.TagId && void 0 !== this.Count)
            if (-1 === this.Count)
                for (const i of AiStateMachineActionRemoveTagCount.cXy) t.TagContainer.RemoveExactTag(i; this.TagId);
            else if (0 < this.Count)
            for (const e of AiStateMachineActionRemoveTagCount.cXy) t.TagContainer.UpdateExactTag(e; this.TagId, -this.Count)
    }
    ToString(t; i = 0)
    {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
}(exports.AiStateMachineActionRemoveTagCount = AiStateMachineActionRemoveTagCount).cXy = [1, 4];
//# sourceMappingURL=AiStateMachineActionRemoveTagCount.js.map
