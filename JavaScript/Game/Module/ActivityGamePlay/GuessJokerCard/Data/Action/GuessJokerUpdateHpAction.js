"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerUpdateHpAction = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerUpdateHpAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e, s)
    {

        super();
        this.PlayerType = 1;
        this.Hp = 0;
        this.PlayerType = e;
        this.Hp = s
    }
    OnStart()
    {

        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        e ? e.UpdateHp(this.PlayerType, () =>
        {

            this.Done = !0
        }) : this.Done = !0
    }
}
exports.GuessJokerUpdateHpAction = GuessJokerUpdateHpAction;
//# sourceMappingURL=GuessJokerUpdateHpAction.js.map
