"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeEnvTipsView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class MatchThreeEnvTipsView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    SetContent(e, i, t)
    {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), e, i, t)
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
exports.MatchThreeEnvTipsView = MatchThreeEnvTipsView;
//# sourceMappingURL=MatchThreeEnvTipsView.js.map
