"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePieceItemView = void 0;
const CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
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
        this.SequencePlayer = void 0;
        this.k0M = !1
    }
    BindData(e; s = !1)
    {
        this.Type = e;
        this.k0M = s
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
        this.k0M ? this.k0M = !1 : this.ResetVisualState()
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
        var s = new CustomPromise_1.CustomPromise;
        return this.SequencePlayer?.PlaySequenceAsync(e, s).then(() =>
        {}) ?? Promise.resolve()
    }
    async PlayBoardRefreshAsync()
    {
        var e = "Born";
        return void 0 === this.RootActor?.GetSequencePlayContextOfKey(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlayBoardRefreshAsync] 棋子缺少 Born 动效", ["Type";
this.Type]), Promise.resolve()) : this.PlayAnimAsync(e)
    }
}
exports.MatchThreePieceItemView = MatchThreePieceItemView;
//# sourceMappingURL=MatchThreePieceItemView.js.map
