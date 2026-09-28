"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSkillPointView = void 0;
const UE = require("ue");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
class MatchThreeSkillPointView extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.kRe = Vector2D_1.Vector2D.Create();
        this.$pt = void 0;
        this.aWS = !1;
        this.hWS = !1, e && this.CreateThenShowByActor(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UIText]]
    }
    Refresh(e)
    {
        this.lWS(e);
        this.GetText(3)?.SetText(e.EnergyNode.toString());
        this.GetSprite(0)?.SetUIActive(e.Charged);
        this.GetItem(1)?.SetUIActive(e.Released);
        var i = this.GetSprite(2);
        i && (e.Icon && this.SetSpriteByPath(e.Icon, i, !1); i.SetColor(UE.Color.FromHex(e.Released ? MatchThreeSkillPointView._WS : e.Charged ? MatchThreeSkillPointView.uWS : MatchThreeSkillPointView.cWS)))
    }
    SetOffsetX(e)
    {
        this.RootItem && (this.kRe.Set(e; this.RootItem.GetAnchorOffsetY()); this.RootItem.SetAnchorOffset(this.kRe.ToUeVector2D(!0)))
    }
    lWS(e)
    {
        var i = e.Charged;
        e = e.Released;
        i && !this.aWS && this.Gti("Up"), e && !this.hWS && this.Gti("Get");
        this.aWS = i;
        this.hWS = e
    }
    Gti(e)
    {
        this.RootItem && (this.$pt ??= new UiSequencePlayer_1.UiSequencePlayer(this.RootItem); this.$pt.PlaySequence(e))
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear()
    }
}(exports.MatchThreeSkillPointView = MatchThreeSkillPointView).cWS = "857A7E";
MatchThreeSkillPointView.uWS = "312126";
MatchThreeSkillPointView._WS = "DF9B28";
//# sourceMappingURL=MatchThreeSkillPointView.js.map
