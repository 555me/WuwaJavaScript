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
        this.uay = !1;
        this.cay = !1;
        this.XCy = !1;
        this.may = void 0;
        this.Byu = void 0;
        this.gay = void 0;
        this.fay = void 0;
        this.YCy = void 0;
        this._cr = i =>
        {
            "Finish" === i ? this.Cay() : "Close" === i && (this.cay ? this.pay() : this.XCy && this.Twp())
        };
        this.Cay = () =>
        {
            this.vay();
            var i = this.may;
            this.may = void 0, i?.()
        };
        this.pay = () =>
        {
            this.yay();
            var i = this.Byu;
            this.Byu = void 0;
            this.IsDestroy || this.Destroy(), i?.()
        };
        this.Twp = () =>
        {
            this.zCy();
            this.XCy = !1;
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
        this.uay = !1;
        this.$pt?.PlaySequencePurely("Start")
    }
    OnBeforeDestroy()
    {
        this.vay();
        this.yay();
        this.zCy();
        this.may = void 0;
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
        this.cay || this.IsDestroy || (this.JCy(); this.SetUiActive(!0); this.$pt?.PlaySequencePurely("Start"))
    }
    PlayCloseThenHide()
    {
        this.XCy || this.cay || this.IsDestroy || (this.XCy = !0; this.$pt?.PlaySequencePurely("Close"); this.YCy = TimerSystem_1.TimerSystem.Delay(this.Twp, CLOSE_ANIM_FALLBACK_MS))
    }
    HideImmediately()
    {
        this.JCy();
        this.SetUiActive(!1)
    }
    PlayFinish(i)
    {
        this.uay || (this.uay = !0; this.may = i; this.$pt?.PlaySequencePurely("Finish"), i && (this.gay = TimerSystem_1.TimerSystem.Delay(this.Cay, FINISH_ANIM_FALLBACK_MS)))
    }
    PlayCloseThenDestroy(i)
    {
        this.cay || this.IsDestroy || (this.cay = !0; this.Byu = i; this.vay(); this.may = void 0; this.JCy(); this.$pt?.PlaySequencePurely("Close"); this.fay = TimerSystem_1.TimerSystem.Delay(this.pay, CLOSE_ANIM_FALLBACK_MS))
    }
    JCy()
    {
        this.zCy();
        this.XCy = !1
    }
    vay()
    {
        this.gay?.Remove();
        this.gay = void 0
    }
    yay()
    {
        this.fay?.Remove();
        this.fay = void 0
    }
    zCy()
    {
        this.YCy?.Remove();
        this.YCy = void 0
    }
}
exports.AstrologyDragTargetView = AstrologyDragTargetView;
//# sourceMappingURL=AstrologyDragTargetView.js.map
