"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRogueOpMove = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MapRogueOp_1 = require("./MapRogueOp");
THOUSANDTH_RATIO = 1e3;
FOCUS_PLAYER_TWEEN_TIME = .25;
MIN_FOCUS_PATH_COUNT = 3;
class MapRogueOpMove extends MapRogueOp_1.MapRogueOp
{

    constructor(t)
    {

        super();
        this.LastGridIndex = t;
        this.StepSize = 1;
        this.ExecuteInMapView = !0;
        this.ExecuteAfterMapViewShow = !0;
        this.n8 = [];
        this.ZGc = [];
        this.CornerIndex = [];
        this.CornerSingleLength = [];
        this.CurrentFocusGridIndex = -1
    }
    ToString()
    {

        return `[Move] IncId:${

this.IncId
} Step:${

this.CurrentStep
} StepSize:` + this.StepSize
    }
    OnUpdate()
    {

        var t = this.Data.DEc?.NEc;
        s = this.Data.DEc?.VEc;
        if (t && (this.n8 = t; this.StepSize = this.n8.length; this.rUu()), s)
            for (const i of s) this.ZGc.push(i.jEc)
    }
    OnStartExecute(t)
    {

        var s = this.n8[this.n8.length - 1];
        t.SetMoveTimeGap(this.n8.length), 0 <= t.CurSelectedIndex && t.CurSelectedIndex !== s && (t.SetMapGridBgStateProxy(t.CurSelectedIndex, !1); t.SetMapGridBgStateProxy(s, !0));
        this.rhd(t)
    }
    async rhd(t)
    {

        t.FocusOnGrid(this.LastGridIndex, !0, void 0, FOCUS_PLAYER_TWEEN_TIME);
        const s = new CustomPromise_1.CustomPromise;
        TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            s.SetResult()
        }, Math.max(FOCUS_PLAYER_TWEEN_TIME * THOUSANDTH_RATIO, TimerSystem_1.MIN_TIME)), await s.Promise, await t.CreateGridPathAsync(this.oUu()), (t.CurOp = this).nUu(t);
        this.Execute(t)
    }
    OnExecute(t)
    {

        var s = this.n8[this.CurrentStep - 1];
        for (const i of this.ZGc[this.CurrentStep - 1]) t.SetGridVisionProxy(i, !0);
        this.CurrentFocusGridIndex === s && this.nUu(t), t.MoveOneStep(this.LastGridIndex, s);
        this.LastGridIndex = s;
        t.GameStage = 3
    }
    nUu(t)
    {

        var s;
        0 !== this.CornerIndex.length && (this.CurrentFocusGridIndex = this.CornerIndex.shift(); s = this.CornerSingleLength.shift(), t.FocusOnGrid(this.CurrentFocusGridIndex, !0, void 0, t.MoveTimeGap * s / THOUSANDTH_RATIO))
    }
    oUu()
    {

        var t = [];
        return t.push(this.LastGridIndex), t.push(...this.n8), t
    }
    rUu()
    {

        let s = 0;
        var i = this.oUu();
        for (let t = 1; t < i.length - 1; t++)
        {

            s++;
            var e = i[t];
            h = i[t - 1];
            r = i[t + 1];
            s >= MIN_FOCUS_PATH_COUNT && this.IsShapeCorner(e, h, r) && (this.CornerIndex.push(e); this.CornerSingleLength.push(s); s = 0)
        }
        this.CornerIndex.push(i.at(-1));
        this.CornerSingleLength.push(s + 1)
    }
    IsShapeCorner(t, s, i)
    {

        var e = (t, s) => t + 1 === s || t - 1 === s ? 0 : 1;
        return e(t, s) !== e(t, i)
    }
    OnFinish(t)
    {

        t.SetInteractAvailable(3, !1), t.EndMove()
    }
}
exports.MapRogueOpMove = MapRogueOpMove;
//# sourceMappingURL=MapRogueOpMove.js.map
