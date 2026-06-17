"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerUpCardsAction = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerUpCardsAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e; s = !0)
    {

        super();
        this.kRu = [];
        this.oLf = !1;
        this.kRu = e;
        this.oLf = s
    }
    OnStart()
    {

        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        if (e)
        {

            var s = [];
            for (const t of this.kRu)
            {

                var r = e.GetCardItemById(t);
                r && s.push(r)
            }
            if (0 === s.length) this.Done = !0;
            else
            {

                const o = new Array(s.length).fill(!1);
                for (let e = 0; e < s.length; e++) s[e].CardUp(this.oLf, () =>
                {

                    o[e] = !0, o.every(e => e) && (this.Done = !0)
                })
            }
        }
        else this.Done = !0
    }
}
exports.GuessJokerUpCardsAction = GuessJokerUpCardsAction;
//# sourceMappingURL=GuessJokerUpCardsAction.js.map
