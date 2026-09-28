"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotCaptionImagePanel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
class PlotCaptionImagePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.XvM = []
    }
    OnRegisterComponent()
    {}
    OnStart()
    {
        this.RootItem && this.XvM.push(new UiSequencePlayer_1.UiSequencePlayer(this.RootItem));
        var e = this.YvM(this.RootActor) ?? this.YvM(this.GetOriginalActor());
        e && this.XvM.push(new UiSequencePlayer_1.UiSequencePlayer(e))
    }
    OnBeforeDestroy()
    {
        for (const e of this.XvM) e.Clear();
        this.XvM.length = 0
    }
    async PlaySequenceAsync(s)
    {
        s && 0 !== this.XvM.length && await Promise.all(this.XvM.map(async e => e.PlaySequenceAsyncNoStopRunning(s, new CustomPromise_1.CustomPromise)))
    }
    YvM(e)
    {
        return (e?.GetComponentByClass(UE.UILangToPrefabComp.StaticClass()))?.GetRootItem()
    }
}
exports.PlotCaptionImagePanel = PlotCaptionImagePanel;
//# sourceMappingURL=PlotCaptionImagePanel.js.map
