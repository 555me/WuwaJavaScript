"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerShowCardsAction = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerDefine_1 = require("../../GuessJokerDefine");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerShowCardsAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e, s; r = GuessJokerDefine_1.GUESS_JOKER_CARD_SHOW_TIME)
    {

        super();
        this.kRu = [];
        this.xC = !1;
        this.kRu = e;
        this.Duration = r;
        this.xC = s
    }
    OnStart()
    {

        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        e ? e.ShowCards(this.kRu; this.xC) : this.Done = !0
    }
}
exports.GuessJokerShowCardsAction = GuessJokerShowCardsAction;
//# sourceMappingURL=GuessJokerShowCardsAction.js.map
