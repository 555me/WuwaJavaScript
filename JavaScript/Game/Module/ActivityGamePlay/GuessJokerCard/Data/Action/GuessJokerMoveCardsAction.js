"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerMoveCardsAction = void 0;
const AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerMoveCardsAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(s, e)
    {

        super();
        this.kRu = [];
        this.l$t = 7;
        this.kRu = s;
        this.l$t = e
    }
    OnStart()
    {

        var s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        if (s)
            if (0 === this.kRu.length) this.Done = !0;
            else
            {

                var e = s.GetPositionPanel(this.l$t);
                if (e)
                {

                    var t = [];
                    for (const o of this.kRu)
                    {

                        var i;
                        r = s.GetCardItemById(o);
                        r && (i = r.GetPositionType()) !== this.l$t && ((i = s.GetPositionPanel(i)) && i.RemoveCardByCardId(o), t.push(r))
                    }
                    t.sort((s, e) => s.GetGlobalIndex() - e.GetGlobalIndex()), e.AddCardByItemList(t), s.UpdateCardItemsHierarchyIndex();
                    7 === e.Position && AudioSystem_1.AudioSystem.PostEvent("play_ui_springfestival_ghostcard_card_discard");
                    this.AnimateCardsToTarget(this.l$t, e, () =>
                    {

                        this.Done = !0
                    })
                }
                else this.Done = !0
            }
        else this.Done = !0
    }
}
exports.GuessJokerMoveCardsAction = GuessJokerMoveCardsAction;
//# sourceMappingURL=GuessJokerMoveCardsAction.js.map
