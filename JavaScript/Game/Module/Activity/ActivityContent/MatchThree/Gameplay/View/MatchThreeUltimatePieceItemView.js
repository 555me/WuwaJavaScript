"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeUltimatePieceItemView = void 0;
const MatchThreePieceItemView_1 = require("./MatchThreePieceItemView");
class MatchThreeUltimatePieceItemView extends MatchThreePieceItemView_1.MatchThreePieceItemView
{
    constructor()
    {
        super(...arguments);
        this.FHM = void 0;
        this.NHM = !1;
        this.nJa = (e, t) =>
        {
            "Full" !== e || "Up" !== t || this.NHM || (this.NHM = !0; this.VHM())
        }
    }
    OnStart()
    {
        super.OnStart();
        this.RootActor?.OnSequencePlayEvent.Bind(this.nJa)
    }
    async PlayFullAsync(e)
    {
        this.VHM();
        this.FHM = e;
        this.NHM = !1, await this.PlayAnimAsync("Full");
        this.VHM()
    }
    VHM()
    {
        var e = this.FHM;
        this.FHM = void 0, e?.()
    }
    OnBeforeDestroy()
    {
        this.VHM();
        this.RootActor?.OnSequencePlayEvent.Unbind(), super.OnBeforeDestroy()
    }
}
exports.MatchThreeUltimatePieceItemView = MatchThreeUltimatePieceItemView;
//# sourceMappingURL=MatchThreeUltimatePieceItemView.js.map
