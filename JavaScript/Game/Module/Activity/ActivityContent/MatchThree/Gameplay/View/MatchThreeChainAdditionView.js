"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeChainAdditionView = void 0;
const UE = require("ue");
MatchThreePieceAdditionView_1 = require("./MatchThreePieceAdditionView");
class MatchThreeChainAdditionView extends MatchThreePieceAdditionView_1.MatchThreePieceAdditionView
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    async OnShowAsyncImplementImplement()
    {
        await this.PlayAnimAsync("Start")
    }
    RefreshAppearance()
    {
        var e;
        i = this.GetText(0);
        this.Piece && this.Component ? (e = this.Piece.StateOf(this.Component).Val1, i?.SetText(e.toString()), i?.SetUIActive(0 < e)) : i?.SetUIActive(!1)
    }
}
exports.MatchThreeChainAdditionView = MatchThreeChainAdditionView;
//# sourceMappingURL=MatchThreeChainAdditionView.js.map
