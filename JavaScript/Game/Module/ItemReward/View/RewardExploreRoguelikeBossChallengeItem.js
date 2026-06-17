"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RewardExploreRoguelikeBossChallengeItem = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
RoguelikeBossChallengeBossItem_1 = require("../../Roguelike/View/BossChallenge/RoguelikeBossChallengeBossItem");
RoguelikeBossChallengeDefine_1 = require("../../Roguelike/View/BossChallenge/RoguelikeBossChallengeDefine");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
class RoguelikeResultRecordItem extends UiPanelBase_1.UiPanelBase
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem]]
    }
    Refresh(e)
    {

        this.GetText(1).SetText(TimeUtil_1.TimeUtil.GetTimeString(e.PassTime));
        this.GetItem(2).SetUIActive(e.IsNewRecord)
    }
}
class RewardExploreRoguelikeBossChallengeItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.oZp = void 0;
        this.nZp = void 0;
        this.sZp = () =>
        {

            if (this.nZp)
            {

                var i = this.nZp.GetLayoutItemList();
                s = i.length - 1;
                for (let e = 0; e < i.length; e++) i[e].SetArrowVisible(e < s)
            }
        };
        this.oof = () => new RoguelikeBossChallengeBossItem_1.RoguelikeBossChallengeBossItem
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIText], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.oZp = new RoguelikeResultRecordItem, await this.oZp.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        var e = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_RougueBossItem"; this.GetHorizontalLayout(1).RootUIComp);
        this.nZp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.oof, e)
    }
    Refresh(e)
    {

        this.oZp?.Refresh(e);
        this.cof(e)
    }
    cof(i)
    {

        var e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueInstConfig(i.InstId);
        if (e)
        {

            var s = e?.SpecialBossIndex ? e?.SpecialBossIndex - 1 : -1;
            t = [];
            for (let e = 0; e < i.BossTotalCount; e++)
            {

                var o = new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBossData;
                e < i.FinishedBossIdList.length ? (o.Id = i.FinishedBossIdList[e]; o.State = 0) : e === i.FinishedBossIdList.length && void 0 !== i.CurrentBossId && 0 !== i.CurrentBossId ? (o.Id = i.CurrentBossId; o.State = 1) : (o.Id = 0; o.State = 2);
                o.IsSpecial = s === e, t.push(o)
            }
            this.nZp?.RefreshByData(t; this.sZp)
        }
    }
    OnBeforeDestroy()
    {

        this.oZp = void 0;
        this.nZp = void 0
    }
}
exports.RewardExploreRoguelikeBossChallengeItem = RewardExploreRoguelikeBossChallengeItem;
//# sourceMappingURL=RewardExploreRoguelikeBossChallengeItem.js.map
