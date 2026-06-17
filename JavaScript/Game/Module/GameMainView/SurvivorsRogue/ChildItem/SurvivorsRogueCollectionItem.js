"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueCollectionItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class SurvivorsRogueCollectionItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.CollectionNumText = void 0;
        this.CollectionEfficiencyTipsSprite = void 0;
        this.SequencePlayer = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite]]
    }
    OnStart()
    {

        this.CollectionNumText = this.GetText(0);
        this.CollectionEfficiencyTipsSprite = this.GetSprite(1);
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeShow()
    {

        this.SequencePlayer.StopPlayingSequence();
        this.SequencePlayer.PlayLevelSequenceByName("Start")
    }
    Refresh(e, s, t)
    {

        t && this.SequencePlayer.PlayOrReplaySequenceByName(s ? "BuffAdd" : "Add");
        this.CollectionNumText.SetText(e.toString())
    }
}
exports.SurvivorsRogueCollectionItem = SurvivorsRogueCollectionItem;
//# sourceMappingURL=SurvivorsRogueCollectionItem.js.map
