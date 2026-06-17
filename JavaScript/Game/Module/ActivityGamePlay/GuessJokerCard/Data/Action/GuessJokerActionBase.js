"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerActionBase = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
GuessJokerUtils_1 = require("../../GuessJokerUtils");
class GuessJokerActionBase
{

    constructor()
    {

        this.ActionId = 0;
        this.Done = !1;
        this.ZRf = 0;
        this.Duration = 0;
        this.ActionId = GuessJokerActionBase.f_r++
    }
    Start()
    {

        this.Done = !1;
        this.ZRf = 0;
        this.OnAddEventListener();
        this.OnStart(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "GuessJokerActionBase：Start", ["ActionType";
this.constructor.name], ["ActionId";
this.ActionId])
    }
    Tick(s)
    {

        this.Done || (this.OnTick(s); this.Duration <= 0) || (this.ZRf += s; this.ZRf >= this.Duration && (this.Done = !0))
    }
    Finish()
    {

        this.OnFinish();
        this.OnRemoveEventListener(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "GuessJokerActionBase：Finish", ["ActionType";
this.constructor.name], ["ActionId";
this.ActionId])
    }
    IsDone()
    {

        return this.Done
    }
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnStart()
    {}
    OnTick(s)
    {}
    OnFinish()
    {}
    AnimateCardsToTarget(s, e, t)
    {

        if (e)
        {

            var i = e.CardItemList;
            if (0 === i.length) t();
            else
            {

                var o = GuessJokerUtils_1.GuessJokerUtils.CalculateCardLayoutInfo(i.length, s);
                const c = new Array(i.length).fill(!1);
                for (let s = 0; s < i.length; s++)
                {

                    var r = i[s];
                    n = o[s];
                    h = Vector2D_1.Vector2D.Create(n.X, n.Y);
                    r.SetAlpha(n.Alpha), r.SmoothMoveTo(h, () =>
                    {

                        c[s] = !0, c.every(s => s) && t()
                    }, n.Scale, n.Rotation)
                }
            }
        }
        else t()
    }
}(exports.GuessJokerActionBase = GuessJokerActionBase).f_r = 0;
//# sourceMappingURL=GuessJokerActionBase.js.map
