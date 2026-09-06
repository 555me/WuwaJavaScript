"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeChargerPieceItemView = void 0;
const UE = require("ue");
SimpleGenericLayout_1 = require("../../../../../Util/Layout/SimpleGenericLayout");
HealthComponent_1 = require("../Core/Components/HealthComponent");
MatchThreePieceItemView_1 = require("./MatchThreePieceItemView");
class MatchThreeChargerPieceItemView extends MatchThreePieceItemView_1.MatchThreePieceItemView
{
    constructor()
    {
        super(...arguments);
        this.$9S = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILayoutBase], [1, UE.UISprite]]
    }
    RefreshAppearance()
    {
        this.Piece && this.RefreshLives(MatchThreeChargerPieceItemView.W9S(this.Piece))
    }
    RefreshLives(e)
    {
        var t = this.GetLayoutBase(0);
        t && (this.$9S ??= new SimpleGenericLayout_1.SimpleGenericLayout(t); this.$9S.RebuildLayout(e))
    }
    static W9S(e)
    {
        for (const t of e.Components)
            if (t instanceof HealthComponent_1.HealthComponent) return e.StateOf(t).Val1;
        return 0
    }
}
exports.MatchThreeChargerPieceItemView = MatchThreeChargerPieceItemView;
//# sourceMappingURL=MatchThreeChargerPieceItemView.js.map
