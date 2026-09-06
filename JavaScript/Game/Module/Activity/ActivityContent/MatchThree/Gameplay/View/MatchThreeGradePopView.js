"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeGradePopView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
class MatchThreeGradePopView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    SetContent(e)
    {
        e = e.Icon;
        e && this.SetTextureByPath(e; this.GetTexture(0))
    }
    async OnShowAsyncImplementImplement()
    {
        this.$pt && await this.$pt.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    async OnBeforeHideAsync()
    {
        this.$pt && await this.$pt.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.MatchThreeGradePopView = MatchThreeGradePopView;
//# sourceMappingURL=MatchThreeGradePopView.js.map
