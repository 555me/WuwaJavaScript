"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeBossChallengeListItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
RoguelikeBossChallengeBossItem_1 = require("./RoguelikeBossChallengeBossItem");
class RoguelikeBossChallengeListItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.nZp = void 0;
        this.oof = () =>
        {

            var e = new RoguelikeBossChallengeBossItem_1.RoguelikeBossChallengeBossItem;
            return e.ShowCurrentArrow = !0, e
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem]]
    }
    OnStart()
    {

        this.nZp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.oof; this.GetItem(2).GetOwner())
    }
    RefreshBossList(e, s)
    {

        this.nZp?.RefreshByData(e, () =>
        {

            this.sZp(s)
        })
    }
    sZp(e)
    {

        if (this.nZp)
        {

            var s = this.nZp.GetLayoutItemList();
            t = s.length - 1;
            for (let e = 0; e < s.length; e++) s[e].SetArrowVisible(e < t);
            this.Pe0(s, e)
        }
    }
    Pe0(e, s)
    {

        if (0 !== s)
            for (const t of e)
                if (t.IsCurrentBoss(s)) return void t.PlaySwitchSequence()
    }
    OnBeforeDestroy()
    {

        this.nZp = void 0
    }
}
exports.RoguelikeBossChallengeListItem = RoguelikeBossChallengeListItem;
//# sourceMappingURL=RoguelikeBossChallengeListItem.js.map
