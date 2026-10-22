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
        this.EPy = void 0;
        this.IPy = void 0;
        this.TPy = void 0;
        this.RPy = void 0;
        this.wPy = void 0;
        this.LPy = () =>
        {
            this.wPy?.SetResult(!0);
            this.wPy = void 0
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
        this.EPy = this.GetItem(2).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.EPy?.Stop();
        this.IPy = this.GetItem(1).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.IPy && (this.IPy.Stop(); this.TPy = (0, puerts_1.toManualReleaseDelegate)(this.LPy); this.RPy = this.IPy.GetPlayTween().RegisterOnComplete(this.TPy))
    }
    OnAfterShow()
    {
        this.EPy?.Play()
    }
    async OnBeforeHideAsync()
    {
        this.IPy && (this.wPy = new CustomPromise_1.CustomPromise; this.IPy.Play(), await this.wPy.Promise)
    }
    OnBeforeDestroy()
    {
        this.TPy && ((0, puerts_1.releaseManualReleaseDelegate)(this.LPy); this.TPy = void 0);
        this.RPy && (this.IPy.GetPlayTween().UnregisterOnComplete(this.RPy); this.RPy = void 0)
    }
}
exports.PlotWordArtCaptionView = PlotWordArtCaptionView;
//# sourceMappingURL=PlotWordArtCaptionView.js.map
