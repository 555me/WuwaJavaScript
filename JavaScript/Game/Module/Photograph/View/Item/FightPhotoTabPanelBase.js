"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoTabPanelBase = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class FightPhotoTabPanelBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    PlaySwitchAnim()
    {
        this.PlaySequence("Switch")
    }
    PlaySequence(e)
    {
        this.$pt || (this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()));
        this.$pt.StopCurrentSequence(!1, !0);
        this.$pt.PlayLevelSequenceByName(e)
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.FightPhotoTabPanelBase = FightPhotoTabPanelBase;
//# sourceMappingURL=FightPhotoTabPanelBase.js.map
