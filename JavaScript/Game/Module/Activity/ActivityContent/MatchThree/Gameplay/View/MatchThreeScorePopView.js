"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeScorePopView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
LguiIntTween_1 = require("../../../../../Util/Lgui/LguiIntTween");
class MatchThreeScorePopView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.DEM = 0;
        this.FxM = 0;
        this.AEM = e =>
        {
            e = "+" + e;
            this.GetText(0)?.SetText(e);
            this.GetText(1)?.SetText(e);
            this.GetText(2)?.SetText(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.pjv = new LguiIntTween_1.LguiIntTween;
        this.pjv.BindUpdateTween(this.AEM)
    }
    SetContent(e, t, s, i)
    {
        return i && this.DEM !== e ? this.pjv?.PlayTween(this.DEM, e, MatchThreeScorePopView.UEM) : (this.pjv?.KillTween(); this.AEM(e));
        this.DEM = e;
        this.BEM(t), !(s <= this.FxM) && (i = 0 < this.FxM; this.FxM = s, i)
    }
    BEM(e)
    {
        e && (e.Color1 && this.GetText(1)?.SetColor(UE.Color.FromHex(e.Color1)), e.Color2) && this.GetText(2)?.SetColor(UE.Color.FromHex(e.Color2))
    }
    async PlayGradeSequenceAsync(e)
    {
        this.$pt && await this.$pt.PlaySequenceAsync(2 === e ? "Start2" : 3 === e ? "Start3" : 4 === e ? "Start4" : "Start", new CustomPromise_1.CustomPromise)
    }
    async OnShowAsyncImplementImplement()
    {
        this.$pt && await this.PlayGradeSequenceAsync(this.FxM)
    }
    async OnBeforeHideAsync()
    {
        this.pjv?.KillTween();
        this.DEM = 0;
        this.FxM = 0;
        this.$pt && await this.$pt.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        this.pjv?.Destroy();
        this.$pt?.Clear()
    }
}(exports.MatchThreeScorePopView = MatchThreeScorePopView).UEM = .3;
//# sourceMappingURL=MatchThreeScorePopView.js.map
