"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotCaptionImagePanel = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
class PlotCaptionImagePanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {}
    OnStart()
    {

        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {

        this.$pt?.Clear();
        this.$pt = void 0
    }
    async PlaySequenceAsync(e)
    {

        var s;
        e && this.$pt && (s = new CustomPromise_1.CustomPromise, await this.$pt.PlaySequenceAsyncNoStopRunning(e, s))
    }
}
exports.PlotCaptionImagePanel = PlotCaptionImagePanel;
//# sourceMappingURL=PlotCaptionImagePanel.js.map
