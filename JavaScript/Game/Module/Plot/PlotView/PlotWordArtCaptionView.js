"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotWordArtCaptionView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class PlotWordArtCaptionView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Vry = void 0;
        this.Hry = void 0;
        this.jry = void 0;
        this.$ry = void 0;
        this.Wry = void 0;
        this.Kry = () =>
        {
            this.Wry?.SetResult(!0);
            this.Wry = void 0
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnStart()
    {
        var i = this.OpenParam;
        i.TidSubtitleText ? this.GetText(0)?.ShowTextNew(i.TidSubtitleText) : this.GetText(0)?.SetUIActive(!1);
        this.Vry = this.GetItem(2).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.Vry?.Stop();
        this.Hry = this.GetItem(1).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.Hry && (this.Hry.Stop(); this.jry = (0, puerts_1.toManualReleaseDelegate)(this.Kry); this.$ry = this.Hry.GetPlayTween().RegisterOnComplete(this.jry))
    }
    OnAfterShow()
    {
        this.Vry?.Play()
    }
    async OnBeforeHideAsync()
    {
        this.Hry && (this.Wry = new CustomPromise_1.CustomPromise; this.Hry.Play(), await this.Wry.Promise)
    }
    OnBeforeDestroy()
    {
        this.jry && ((0, puerts_1.releaseManualReleaseDelegate)(this.Kry); this.jry = void 0);
        this.$ry && (this.Hry.GetPlayTween().UnregisterOnComplete(this.$ry); this.$ry = void 0)
    }
}
exports.PlotWordArtCaptionView = PlotWordArtCaptionView;
//# sourceMappingURL=PlotWordArtCaptionView.js.map
