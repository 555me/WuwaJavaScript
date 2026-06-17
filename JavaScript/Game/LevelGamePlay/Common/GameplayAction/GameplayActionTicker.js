"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayActionTicker = void 0;
class GameplayActionTicker
{

    constructor()
    {

        this.ActionList = new Array
    }
    PushAction(t)
    {

        this.ActionList.push(t)
    }
    TickAction(s)
    {

        for (let t = 0; t < this.ActionList.length;)
        {

            var e = this.ActionList[t];
            e.IsFinish() ? this.ActionList.splice(t, 1) : (e.TickAction(s), t++)
        }
    }
    Clear()
    {

        this.ActionList.length = 0
    }
}
exports.GameplayActionTicker = GameplayActionTicker;
//# sourceMappingURL=GameplayActionTicker.js.map
