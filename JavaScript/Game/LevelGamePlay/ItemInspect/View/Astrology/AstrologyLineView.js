"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AstrologyLineView = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
class AstrologyLineView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$pt = void 0;
        this.dce = !1;
        this.Nno = e =>
        {

            "Close" === e && this.SetActive(!1)
        }
    }
    OnStart()
    {

        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this.Nno)
    }
    OnBeforeDestroy()
    {

        this.$pt?.Clear();
        this.$pt = void 0
    }
    SetLineActive(e)
    {

        e !== this.dce && (this.dce = e; this.$pt.StopPrevSequence(!1, !0), e ? (this.SetActive(!0); this.$pt.PlaySequencePurely("Start")) : this.$pt.PlaySequencePurely("Close"))
    }
}
exports.AstrologyLineView = AstrologyLineView;
//# sourceMappingURL=AstrologyLineView.js.map
