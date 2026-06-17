"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerCallbackWithCompleteAction = void 0;
const GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerCallbackWithCompleteAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e)
    {

        super();
        this.B7 = void 0;
        this.B7 = e
    }
    OnStart()
    {

        this.B7(() =>
        {

            this.Done = !0
        })
    }
}
exports.GuessJokerCallbackWithCompleteAction = GuessJokerCallbackWithCompleteAction;
//# sourceMappingURL=GuessJokerCallbackWithCompleteAction.js.map
