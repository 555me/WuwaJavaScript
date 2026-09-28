"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiSequenceOncePlayPanel = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../Base/UiPanelBase");
UiSequencePlayer_1 = require("../Base/UiSequencePlayer");
class UiSequenceOncePlayPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.Gev = "Start";
        this.DestroyPromise = void 0;
        this.A4_ = e =>
        {
            e === this.Gev && this.Destroy()
        }
    }
    OnStart()
    {
        this.SPe = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.SPe.BindOnEndSequenceEvent(this.A4_)
    }
    OnAfterShow()
    {
        this.SPe?.PlaySequence(this.Gev)
    }
    OnBeforeDestroy()
    {
        this.DestroyPromise?.SetResult()
    }
    static async PlayAsync(e, s, t)
    {
        var i = new UiSequenceOncePlayPanel;
        i.Gev = t;
        i.DestroyPromise = new CustomPromise_1.CustomPromise, i.CreateThenShowByResourceIdAsync(e, s), await i.DestroyPromise?.Promise
    }
}
exports.UiSequenceOncePlayPanel = UiSequenceOncePlayPanel;
//# sourceMappingURL=UiSequenceOncePlayPanel.js.map
