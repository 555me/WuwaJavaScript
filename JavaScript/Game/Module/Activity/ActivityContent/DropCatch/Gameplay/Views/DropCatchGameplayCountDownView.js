"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayCountDownView = void 0;
const UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
class DropCatchGameplayCountDownView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$pt = void 0;
        this.CloseCallback = void 0;
        this.yUe = !1;
        this.A4_ = e =>
        {

            this.yUe = !0;
            this.Destroy()
        }
    }
    OnStart()
    {

        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this.A4_)
    }
    OnAfterShow()
    {

        this.$pt?.PlaySequence("Start")
    }
    Pause()
    {

        this.$pt?.PauseSequence()
    }
    Resume()
    {

        this.$pt?.ResumeSequence()
    }
    OnBeforeDestroy()
    {

        this.yUe && this.CloseCallback?.();
        this.CloseCallback = void 0;
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.DropCatchGameplayCountDownView = DropCatchGameplayCountDownView;
//# sourceMappingURL=DropCatchGameplayCountDownView.js.map
