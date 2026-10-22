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
        this.UUM = void 0;
        this.BUM = !1;
        this.nJa = (e, t) =>
        {
            "Full" !== e || "Up" !== t || this.BUM || (this.BUM = !0; this.xUM())
        }
    }
    OnStart()
    {
        super.OnStart();
        this.RootActor?.OnSequencePlayEvent.Bind(this.nJa)
    }
    async PlayFullAsync(e)
    {
        this.xUM();
        this.UUM = e;
        this.BUM = !1, await this.PlayAnimAsync("Full");
        this.xUM()
    }
    xUM()
    {
        var e = this.UUM;
        this.UUM = void 0, e?.()
    }
    OnBeforeDestroy()
    {
        this.xUM();
        this.RootActor?.OnSequencePlayEvent.Unbind(), super.OnBeforeDestroy()
    }
}
exports.MatchThreeUltimatePieceItemView = MatchThreeUltimatePieceItemView;
//# sourceMappingURL=MatchThreeUltimatePieceItemView.js.map
