"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerCollectCardsAction = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerCollectCardsAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e, s)
    {

        super();
        this.eLf = 1;
        this.l$t = 7;
        this.eLf = e;
        this.l$t = s
    }
    OnStart()
    {

        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        if (e)
        {

            var s = e.GetPositionPanel(this.l$t);
            if (s)
            {

                var t = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetAllCardsByPlayer(this.eLf);
                if (0 === t.length) this.Done = !0;
                else
                {

                    var r = [];
                    for (const n of t.map(e => e.Id))
                    {

                        var o;
                        i = e.GetCardItemById(n);
                        i && (o = i.GetPositionType()) !== this.l$t && ((o = e.GetPositionPanel(o)) && o.RemoveCardByCardId(n), r.push(i))
                    }
                    r.sort((e, s) => e.GetGlobalIndex() - s.GetGlobalIndex()), s.AddCardByItemList(r), e.UpdateCardItemsHierarchyIndex();
                    for (const c of r)
                    {

                        var a = c.Data;
                        c.CardFlip(1 !== a.GetBelongPlayerType())
                    }
                    this.AnimateCardsToTarget(this.l$t, s, () =>
                    {

                        this.Done = !0
                    })
                }
            }
            else this.Done = !0
        }
        else this.Done = !0
    }
}
exports.GuessJokerCollectCardsAction = GuessJokerCollectCardsAction;
//# sourceMappingURL=GuessJokerCollectCardsAction.js.map
