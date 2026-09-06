"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePieceAdditionView = void 0;
const CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
class MatchThreePieceAdditionView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Piece = void 0;
        this.Component = void 0;
        this.SequencePlayer = void 0
    }
    Refresh(e, i)
    {
        this.Piece = e;
        this.Component = i;
        this.RefreshAppearance()
    }
    OnStart()
    {
        this.SequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.RefreshAppearance()
    }
    OnBeforeDestroy()
    {
        this.SequencePlayer?.Clear();
        this.SequencePlayer = void 0
    }
    RefreshAppearance()
    {}
    async PlayAnimAsync(e)
    {
        var i = new CustomPromise_1.CustomPromise;
        return this.SequencePlayer?.PlaySequenceAsync(e, i).then(() =>
        {}) ?? Promise.resolve()
    }
}
exports.MatchThreePieceAdditionView = MatchThreePieceAdditionView;
//# sourceMappingURL=MatchThreePieceAdditionView.js.map
