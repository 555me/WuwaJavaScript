"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerCheckCardAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerCheckCardAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e)
    {

        super();
        this.kRu = [];
        this.kRu = e
    }
    OnStart()
    {

        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        if (e)
        {

            const r = [];
            for (const o of this.kRu)
            {

                var s = e.GetCardItemById(o);
                s && r.push(s)
            }
            if (0 === r.length) this.Done = !0;
            else
            {

                Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "check card id list: " + this.kRu.join(","));
                let o = 0;
                const t = () =>
                {

                    if (o >= r.length) this.Done = !0;
                    else
                    {

                        const e = r[o];
                        s = o === r.length - 1;
                        e.PlayCardSequence("EvilSle", () =>
                        {

                            s ? e.PlayCardSequence("EvilPress", () =>
                            {

                                e.SetChecking();
                                this.Done = !0
                            }) : e.PlayCardSequence("EvilUnsle", () =>
                            {

                                o++, t()
                            })
                        })
                    }
                };
                t()
            }
        }
        else this.Done = !0
    }
}
exports.GuessJokerCheckCardAction = GuessJokerCheckCardAction;
//# sourceMappingURL=GuessJokerCheckCardAction.js.map
