"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerCallbackAction = void 0;
const GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerCallbackAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(s)
    {

        super();
        this.B7 = void 0;
        this.B7 = s
    }
    OnStart()
    {

        this.B7();
        this.Done = !0
    }
}
exports.GuessJokerCallbackAction = GuessJokerCallbackAction;
//# sourceMappingURL=GuessJokerCallbackAction.js.map
