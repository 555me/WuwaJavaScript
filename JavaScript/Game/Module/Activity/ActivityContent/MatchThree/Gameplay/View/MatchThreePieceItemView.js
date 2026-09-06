"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePieceItemView = void 0;
const CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../../../Ui/UiManager");
class MatchThreePieceItemView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Type = 1;
        this.Piece = void 0;
        this.SequencePlayer = void 0
    }
    BindData(e)
    {
        this.Type = e
    }
    SetType(e)
    {
        this.Type = e;
        this.RefreshAppearance()
    }
    RefreshState(e)
    {
        this.Piece = e;
        this.RefreshAppearance()
    }
    async OnBeforeStartAsync()
    {
        await this.PrepareAppearanceAsync()
    }
    OnStart()
    {
        this.SequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.ResetVisualState()
    }
    async PrepareAppearanceAsync()
    {
        return this.RefreshAppearance(), Promise.resolve()
    }
    ResetVisualState()
    {
        var e;
        UiManager_1.UiManager.IsViewShow("MatchThreeGameplayView") ? (this.SequencePlayer?.PlaySequencePurely("Start"); this.SequencePlayer?.StopSequenceByKey("Start", !1, !0)) : (e = this.RootActor?.GetSequencePlayerByKey("Start"), void 0 !== this.RootActor && e?.SequencePlayer?.IsValid() && this.RootActor.SequenceJumpToSecondByKey("Start", e.SequencePlayer.GetDuration().Time))
    }
    OnBeforeDestroy()
    {
        this.SequencePlayer?.Clear();
        this.SequencePlayer = void 0
    }
    RefreshAppearance()
    {}
    RefreshLives(e)
    {}
    async PlayAnimAsync(e)
    {
        var t = new CustomPromise_1.CustomPromise;
        return this.SequencePlayer?.PlaySequenceAsync(e, t).then(() =>
        {}) ?? Promise.resolve()
    }
}
exports.MatchThreePieceItemView = MatchThreePieceItemView;
//# sourceMappingURL=MatchThreePieceItemView.js.map
