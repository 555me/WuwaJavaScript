"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBubbleView = void 0;
const UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
class PinballBubbleView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OpenParam = void 0;
        this.A4_ = () =>
        {

            this.CloseMe()
        };
        this.Wpu = (e, i) =>
        {

            "Sequence_Bubble_Switch_In" === i && this.OpenParam?.SetResult()
        }
    }
    OnStart()
    {

        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu);
        this.UiViewSequence?.AddSequenceFinishEvent("Bubble_In"; this.A4_)
    }
    OnAfterShow()
    {

        this.UiViewSequence?.PlaySequence("Bubble_In")
    }
}
exports.PinballBubbleView = PinballBubbleView;
//# sourceMappingURL=PinballBubbleView.js.map
