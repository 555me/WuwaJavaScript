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
        this.kty = void 0;
        this.Gty = void 0;
        this.qty = void 0;
        this.Oty = void 0;
        this.Fty = void 0;
        this.Nty = () =>
        {
            this.Fty?.SetResult(!0);
            this.Fty = void 0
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
        this.kty = this.GetItem(2).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.kty?.Stop();
        this.Gty = this.GetItem(1).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.Gty && (this.Gty.Stop(); this.qty = (0, puerts_1.toManualReleaseDelegate)(this.Nty); this.Oty = this.Gty.GetPlayTween().RegisterOnComplete(this.qty))
    }
    OnAfterShow()
    {
        this.kty?.Play()
    }
    async OnBeforeHideAsync()
    {
        this.Gty && (this.Fty = new CustomPromise_1.CustomPromise; this.Gty.Play(), await this.Fty.Promise)
    }
    OnBeforeDestroy()
    {
        this.qty && ((0, puerts_1.releaseManualReleaseDelegate)(this.Nty); this.qty = void 0);
        this.Oty && (this.Gty.GetPlayTween().UnregisterOnComplete(this.Oty); this.Oty = void 0)
    }
}
exports.PlotWordArtCaptionView = PlotWordArtCaptionView;
//# sourceMappingURL=PlotWordArtCaptionView.js.map
