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
        this.yUy = !1;
        this.SUy = !1;
        this.Yzy = !1;
        this.MUy = void 0;
        this.Byu = void 0;
        this.EUy = void 0;
        this.IUy = void 0;
        this.zzy = void 0;
        this._cr = i =>
        {
            "Finish" === i ? this.TUy() : "Close" === i && (this.SUy ? this.RUy() : this.Yzy && this.Twp())
        };
        this.TUy = () =>
        {
            this.wUy();
            var i = this.MUy;
            this.MUy = void 0, i?.()
        };
        this.RUy = () =>
        {
            this.LUy();
            var i = this.Byu;
            this.Byu = void 0;
            this.IsDestroy || this.Destroy(), i?.()
        };
        this.Twp = () =>
        {
            this.Jzy();
            this.Yzy = !1;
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
        this.yUy = !1;
        this.$pt?.PlaySequencePurely("Start")
    }
    OnBeforeDestroy()
    {
        this.wUy();
        this.LUy();
        this.Jzy();
        this.MUy = void 0;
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
        this.SUy || this.IsDestroy || (this.Zzy(); this.SetUiActive(!0); this.$pt?.PlaySequencePurely("Start"))
    }
    PlayCloseThenHide()
    {
        this.Yzy || this.SUy || this.IsDestroy || (this.Yzy = !0; this.$pt?.PlaySequencePurely("Close"); this.zzy = TimerSystem_1.TimerSystem.Delay(this.Twp, CLOSE_ANIM_FALLBACK_MS))
    }
    HideImmediately()
    {
        this.Zzy();
        this.SetUiActive(!1)
    }
    PlayFinish(i)
    {
        this.yUy || (this.yUy = !0; this.MUy = i; this.$pt?.PlaySequencePurely("Finish"), i && (this.EUy = TimerSystem_1.TimerSystem.Delay(this.TUy, FINISH_ANIM_FALLBACK_MS)))
    }
    PlayCloseThenDestroy(i)
    {
        this.SUy || this.IsDestroy || (this.SUy = !0; this.Byu = i; this.wUy(); this.MUy = void 0; this.Zzy(); this.$pt?.PlaySequencePurely("Close"); this.IUy = TimerSystem_1.TimerSystem.Delay(this.RUy, CLOSE_ANIM_FALLBACK_MS))
    }
    Zzy()
    {
        this.Jzy();
        this.Yzy = !1
    }
    wUy()
    {
        this.EUy?.Remove();
        this.EUy = void 0
    }
    LUy()
    {
        this.IUy?.Remove();
        this.IUy = void 0
    }
    Jzy()
    {
        this.zzy?.Remove();
        this.zzy = void 0
    }
}
exports.AstrologyDragTargetView = AstrologyDragTargetView;
//# sourceMappingURL=AstrologyDragTargetView.js.map
