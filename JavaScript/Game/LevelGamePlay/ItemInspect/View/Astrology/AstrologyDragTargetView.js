"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AstrologyDragTargetView = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
FINISH_ANIM_FALLBACK_MS = 1500;
CLOSE_ANIM_FALLBACK_MS = 1500;
class AstrologyDragTargetView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this.QOy = !1;
        this.XOy = !1;
        this.O_S = !1;
        this.YOy = void 0;
        this.Byu = void 0;
        this.zOy = void 0;
        this.JOy = void 0;
        this.F_S = void 0;
        this._cr = i =>
        {
            "Finish" === i ? this.ZOy() : "Close" === i && (this.XOy ? this.eFy() : this.O_S && this.Twp())
        };
        this.ZOy = () =>
        {
            this.tFy();
            var i = this.YOy;
            this.YOy = void 0, i?.()
        };
        this.eFy = () =>
        {
            this.iFy();
            var i = this.Byu;
            this.Byu = void 0;
            this.IsDestroy || this.Destroy(), i?.()
        };
        this.Twp = () =>
        {
            this.N_S();
            this.O_S = !1;
            this.SetUiActive(!1)
        }
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this._cr)
    }
    OnBeforeShow()
    {
        this.QOy = !1;
        this.$pt?.PlaySequencePurely("Start")
    }
    OnBeforeDestroy()
    {
        this.tFy();
        this.iFy();
        this.N_S();
        this.YOy = void 0;
        this.Byu = void 0;
        this.$pt?.Clear();
        this.$pt = void 0
    }
    SetScreenPosition(i)
    {
        this.RootItem?.SetAnchorOffset(i.ToUeVector2D())
    }
    PlayShow()
    {
        this.XOy || this.IsDestroy || (this.V_S(); this.SetUiActive(!0); this.$pt?.PlaySequencePurely("Start"))
    }
    PlayCloseThenHide()
    {
        this.O_S || this.XOy || this.IsDestroy || (this.O_S = !0; this.$pt?.PlaySequencePurely("Close"); this.F_S = TimerSystem_1.TimerSystem.Delay(this.Twp, CLOSE_ANIM_FALLBACK_MS))
    }
    HideImmediately()
    {
        this.V_S();
        this.SetUiActive(!1)
    }
    PlayFinish(i)
    {
        this.QOy || (this.QOy = !0; this.YOy = i; this.$pt?.PlaySequencePurely("Finish"), i && (this.zOy = TimerSystem_1.TimerSystem.Delay(this.ZOy, FINISH_ANIM_FALLBACK_MS)))
    }
    PlayCloseThenDestroy(i)
    {
        this.XOy || this.IsDestroy || (this.XOy = !0; this.Byu = i; this.tFy(); this.YOy = void 0; this.V_S(); this.$pt?.PlaySequencePurely("Close"); this.JOy = TimerSystem_1.TimerSystem.Delay(this.eFy, CLOSE_ANIM_FALLBACK_MS))
    }
    V_S()
    {
        this.N_S();
        this.O_S = !1
    }
    tFy()
    {
        this.zOy?.Remove();
        this.zOy = void 0
    }
    iFy()
    {
        this.JOy?.Remove();
        this.JOy = void 0
    }
    N_S()
    {
        this.F_S?.Remove();
        this.F_S = void 0
    }
}
exports.AstrologyDragTargetView = AstrologyDragTargetView;
//# sourceMappingURL=AstrologyDragTargetView.js.map
