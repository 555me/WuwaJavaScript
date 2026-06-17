"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueCardScrollItemBase = void 0;
const SurvivorsRogueCardBase_1 = require("./SurvivorsRogueCardBase");
class SurvivorsRogueCardScrollItemBase extends SurvivorsRogueCardBase_1.SurvivorsRogueCardBase
{

    constructor()
    {

        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    Clear()
    {}
    OnSelected(e)
    {

        this.SetSelected(!0, e)
    }
    OnDeselected(e)
    {

        this.SetSelected(!1, e)
    }
    OnForceSelected(e, r)
    {

        this.SetSelected(e, r, !0)
    }
    GetKey(e, r)
    {

        return this.GridIndex
    }
}
exports.SurvivorsRogueCardScrollItemBase = SurvivorsRogueCardScrollItemBase;
//# sourceMappingURL=SurvivorsRogueCardScrollItemBase.js.map
