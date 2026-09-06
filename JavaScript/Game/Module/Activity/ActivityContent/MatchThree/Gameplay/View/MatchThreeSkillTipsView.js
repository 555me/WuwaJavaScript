"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSkillTipsView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
class MatchThreeSkillTipsView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    SetContent(e, s)
    {
        s && this.GetText(1)?.ShowTextNew(s);
        s = this.GetSprite(0);
        s && e && this.SetSpriteByPath(e, s, !1)
    }
    async OnShowAsyncImplementImplement()
    {
        this.$pt && await this.$pt.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.MatchThreeSkillTipsView = MatchThreeSkillTipsView;
//# sourceMappingURL=MatchThreeSkillTipsView.js.map
