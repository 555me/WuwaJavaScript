"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UltimateComponent = void 0;
const MatchThreeGameplayDefine_1 = require("../../MatchThreeGameplayDefine");
class UltimateComponent
{
    constructor()
    {
        this.Caps = 256
    }
    CanSwapWith(e)
    {
        return 1 === e.Type || MatchThreeGameplayDefine_1.NormalPieceTypes.has(e.Type)
    }
    OnSwapped(t, e, a, r, l)
    {
        if (1 === r.Type)
        {
            t.RequestClear(a, 0, 6), t.RequestClear(l, 0, 5);
            for (let a = 0; a < MatchThreeGameplayDefine_1.ROWS; a++)
                for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) 1 !== t.Board.GetPiece(a, e)?.Type && t.RequestClear(new MatchThreeGameplayDefine_1.GridPosition(a, e), 0, 3)
        }
        else t.RequestClear(a, 0, 3);
        this.S5S(t, r.Type, a)
    }
    OnCleared(e, a, t, r)
    {
        void 0 !== r && this.S5S(e, r, t)
    }
    S5S(t, r, l)
    {
        for (let a = 0; a < MatchThreeGameplayDefine_1.ROWS; a++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) t.Board.GetPiece(a, e)?.Type === r && t.RequestUltimateStrike(l, new MatchThreeGameplayDefine_1.GridPosition(a, e), 3)
    }
}
exports.UltimateComponent = UltimateComponent;
//# sourceMappingURL=UltimateComponent.js.map
