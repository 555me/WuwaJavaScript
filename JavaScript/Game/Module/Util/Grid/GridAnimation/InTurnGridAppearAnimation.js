"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InTurnGridAppearAnimation = void 0;
const ue_1 = require("ue");
GridAppearAnimationBase_1 = require("./GridAppearAnimationBase");
GlobalData_1 = require("../../../../GlobalData");
class InTurnGridAppearAnimation extends GridAppearAnimationBase_1.GridAppearAnimationBase
{

    constructor()
    {

        super(...arguments);
        this.iGo = -0;
        this.oGo = -0;
        this.rGo = 0;
        this.nGo = (t, i) =>
        {

            i.SetUIActive(!1)
        };
        this.sGo = 1e3
    }
    OnStart()
    {

        this.IsInGridAppearAnimation || this.aGo()
    }
    OnEnd()
    {

        this.IsInGridAppearAnimation = !1;
        this.iGo = 0;
        this.oGo = 0;
        this.rGo = 0
    }
    OnInterrupt()
    {

        super.OnInterrupt();
        this.IsInGridAppearAnimation = !1;
        this.iGo = 0;
        this.oGo = 0;
        this.rGo = 0
    }
    OnUpdate(t)
    {

        this.IsInGridAppearAnimation && this.hGo(t)
    }
    aGo()
    {

        this.GridPreserver.GetGridAnimationInterval() <= 0 && this.GridPreserver.GetGridAnimationStartTime() <= 0 || this.DisplayGridNum <= 0 ? this.RemoveTimer() : (this.GridPreserver.NotifyAnimationStart(); this.IsInGridAppearAnimation = !0; this.iGo = 0; this.oGo = 0; this.HasShowFirstGrid = !1; this.rGo = this.GridPreserver.GetDisplayGridStartIndex(); this.GridsForEach(this.nGo))
    }
    lGo()
    {

        this.iGo = 0;
        this.oGo = 0;
        this.HasShowFirstGrid = !1;
        this.rGo = this.GridPreserver.GetDisplayGridStartIndex()
    }
    hGo(t)
    {

        var i = ue_1.LGUIManagerActor.GetSequencerManager(GlobalData_1.GlobalData.World)?.GetGlobalPlayRate();
        i && (t *= i);
        this.oGo += t / this.sGo, !this.HasShowFirstGrid && this.oGo < this.GridPreserver.GetGridAnimationStartTime() || this.HasShowFirstGrid && this.oGo - this.iGo < this.GridPreserver.GetGridAnimationInterval() || (this.HasShowFirstGrid = !0; this.iGo = this.oGo; this._Go())
    }
    _Go()
    {

        var t;
        this.rGo < this.GridPreserver.GetDisplayGridStartIndex() || this.rGo > this.GridPreserver.GetDisplayGridEndIndex() ? this.lGo() : (t = this.GridPreserver.GetGrid(this.rGo)) && t.IsValid() ? (this.ShowGrid(t; this.rGo); this.rGo++; this.rGo > this.GridPreserver.GetDisplayGridEndIndex() && (this.End(); this.GridPreserver.NotifyAnimationEnd())) : this.End()
    }
}
exports.InTurnGridAppearAnimation = InTurnGridAppearAnimation;
//# sourceMappingURL=InTurnGridAppearAnimation.js.map
