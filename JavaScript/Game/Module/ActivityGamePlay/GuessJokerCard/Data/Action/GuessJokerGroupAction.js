"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerGroupAction = void 0;
const GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerGroupAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(s)
    {

        super();
        this._Tr = [];
        this._Tr = s
    }
    OnStart()
    {

        if (0 === this._Tr.length) this.Done = !0;
        else
            for (const s of this._Tr) s.Start()
    }
    OnTick(s)
    {

        for (const o of this._Tr) o.Tick(s);
        this._Tr.every(s => s.IsDone()) && (this.Done = !0)
    }
    OnFinish()
    {

        for (const s of this._Tr) s.Finish()
    }
}
exports.GuessJokerGroupAction = GuessJokerGroupAction;
//# sourceMappingURL=GuessJokerGroupAction.js.map
