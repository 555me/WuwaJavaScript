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
        this.L1M = 0;
        this.kyM = 0;
        this.P1M = e =>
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
        this.pjv.BindUpdateTween(this.P1M)
    }
    SetContent(e, t, s, i)
    {
        return i && this.L1M !== e ? this.pjv?.PlayTween(this.L1M, e, MatchThreeScorePopView.b1M) : (this.pjv?.KillTween(); this.P1M(e));
        this.L1M = e;
        this.D1M(t), !(s <= this.kyM) && (i = 0 < this.kyM; this.kyM = s, i)
    }
    D1M(e)
    {
        e && (e.Color1 && this.GetText(1)?.SetColor(UE.Color.FromHex(e.Color1)), e.Color2) && this.GetText(2)?.SetColor(UE.Color.FromHex(e.Color2))
    }
    async PlayGradeSequenceAsync(e)
    {
        this.$pt && await this.$pt.PlaySequenceAsync(2 === e ? "Start2" : 3 === e ? "Start3" : 4 === e ? "Start4" : "Start", new CustomPromise_1.CustomPromise)
    }
    async OnShowAsyncImplementImplement()
    {
        this.$pt && await this.PlayGradeSequenceAsync(this.kyM)
    }
    async OnBeforeHideAsync()
    {
        this.pjv?.KillTween();
        this.L1M = 0;
        this.kyM = 0;
        this.$pt && await this.$pt.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        this.pjv?.Destroy();
        this.$pt?.Clear()
    }
}(exports.MatchThreeScorePopView = MatchThreeScorePopView).b1M = .3;
//# sourceMappingURL=MatchThreeScorePopView.js.map
