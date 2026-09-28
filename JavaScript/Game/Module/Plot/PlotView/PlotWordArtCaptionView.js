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
        this.XIy = void 0;
        this.YIy = void 0;
        this.zIy = void 0;
        this.JIy = void 0;
        this.ZIy = void 0;
        this.eTy = () =>
        {
            this.ZIy?.SetResult(!0);
            this.ZIy = void 0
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
        this.XIy = this.GetItem(2).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.XIy?.Stop();
        this.YIy = this.GetItem(1).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.YIy && (this.YIy.Stop(); this.zIy = (0, puerts_1.toManualReleaseDelegate)(this.eTy); this.JIy = this.YIy.GetPlayTween().RegisterOnComplete(this.zIy))
    }
    OnAfterShow()
    {
        this.XIy?.Play()
    }
    async OnBeforeHideAsync()
    {
        this.YIy && (this.ZIy = new CustomPromise_1.CustomPromise; this.YIy.Play(), await this.ZIy.Promise)
    }
    OnBeforeDestroy()
    {
        this.zIy && ((0, puerts_1.releaseManualReleaseDelegate)(this.eTy); this.zIy = void 0);
        this.JIy && (this.YIy.GetPlayTween().UnregisterOnComplete(this.JIy); this.JIy = void 0)
    }
}
exports.PlotWordArtCaptionView = PlotWordArtCaptionView;
//# sourceMappingURL=PlotWordArtCaptionView.js.map
