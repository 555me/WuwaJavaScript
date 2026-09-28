"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CrossClearComponent = void 0;
const MatchThreeGameplayDefine_1 = require("../../MatchThreeGameplayDefine");
class CrossClearComponent
{
    constructor()
    {
        this.Caps = 0
    }
    OnCleared(a, e, t, r)
    {
        a.MarkCrossClearPresentation(t), a.MarkDetonationPresentation(t);
        for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) a.RequestClear(new MatchThreeGameplayDefine_1.GridPosition(t.Row, e), Math.abs(e - t.Col) * MatchThreeGameplayDefine_1.CROSS_CLEAR_STEP_DELAY_MS, 4, t);
        for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++) a.RequestClear(new MatchThreeGameplayDefine_1.GridPosition(e, t.Col), Math.abs(e - t.Row) * MatchThreeGameplayDefine_1.CROSS_CLEAR_STEP_DELAY_MS, 4, t)
    }
}
exports.CrossClearComponent = CrossClearComponent;
//# sourceMappingURL=CrossClearComponent.js.map
