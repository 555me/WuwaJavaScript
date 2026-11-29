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
        this.xEM = !1;
        this.kEM = !1, e && this.CreateThenShowByActor(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UIText]]
    }
    Refresh(e)
    {
        this.GEM(e);
        this.GetText(3)?.SetText(e.EnergyNode.toString());
        this.GetSprite(0)?.SetUIActive(e.Charged);
        this.GetItem(1)?.SetUIActive(e.Released);
        var i = this.GetSprite(2);
        i && (e.Icon && this.SetSpriteByPath(e.Icon, i, !1); i.SetColor(UE.Color.FromHex(e.Released ? MatchThreeSkillPointView.OEM : e.Charged ? MatchThreeSkillPointView.qEM : MatchThreeSkillPointView.FEM)))
    }
    SetOffsetX(e)
    {
        this.RootItem && (this.kRe.Set(e; this.RootItem.GetAnchorOffsetY()); this.RootItem.SetAnchorOffset(this.kRe.ToUeVector2D(!0)))
    }
    GEM(e)
    {
        var i = e.Charged;
        e = e.Released;
        i && !this.xEM && this.Gti("Up"), e && !this.kEM && this.Gti("Get");
        this.xEM = i;
        this.kEM = e
    }
    Gti(e)
    {
        this.RootItem && (this.$pt ??= new UiSequencePlayer_1.UiSequencePlayer(this.RootItem); this.$pt.PlaySequence(e))
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear()
    }
}(exports.MatchThreeSkillPointView = MatchThreeSkillPointView).FEM = "857A7E";
MatchThreeSkillPointView.qEM = "312126";
MatchThreeSkillPointView.OEM = "DF9B28";
//# sourceMappingURL=MatchThreeSkillPointView.js.map
