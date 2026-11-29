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
        this.aJM = []
    }
    OnRegisterComponent()
    {}
    OnStart()
    {
        this.RootItem && this.aJM.push(new UiSequencePlayer_1.UiSequencePlayer(this.RootItem));
        var e = this.hJM(this.RootActor) ?? this.hJM(this.GetOriginalActor());
        e && this.aJM.push(new UiSequencePlayer_1.UiSequencePlayer(e))
    }
    OnBeforeDestroy()
    {
        for (const e of this.aJM) e.Clear();
        this.aJM.length = 0
    }
    async PlaySequenceAsync(s)
    {
        s && 0 !== this.aJM.length && await Promise.all(this.aJM.map(async e => e.PlaySequenceAsyncNoStopRunning(s, new CustomPromise_1.CustomPromise)))
    }
    hJM(e)
    {
        return (e?.GetComponentByClass(UE.UILangToPrefabComp.StaticClass()))?.GetRootItem()
    }
}
exports.PlotCaptionImagePanel = PlotCaptionImagePanel;
//# sourceMappingURL=PlotCaptionImagePanel.js.map
