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
        this.FmM = void 0;
        this.NmM = !1;
        this.nJa = (e, t) =>
        {
            "Full" !== e || "Up" !== t || this.NmM || (this.NmM = !0; this.VmM())
        }
    }
    OnStart()
    {
        super.OnStart();
        this.RootActor?.OnSequencePlayEvent.Bind(this.nJa)
    }
    async PlayFullAsync(e)
    {
        this.VmM();
        this.FmM = e;
        this.NmM = !1, await this.PlayAnimAsync("Full");
        this.VmM()
    }
    VmM()
    {
        var e = this.FmM;
        this.FmM = void 0, e?.()
    }
    OnBeforeDestroy()
    {
        this.VmM();
        this.RootActor?.OnSequencePlayEvent.Unbind(), super.OnBeforeDestroy()
    }
}
exports.MatchThreeUltimatePieceItemView = MatchThreeUltimatePieceItemView;
//# sourceMappingURL=MatchThreeUltimatePieceItemView.js.map
