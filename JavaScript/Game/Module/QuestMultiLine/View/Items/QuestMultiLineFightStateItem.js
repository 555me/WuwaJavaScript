"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineFightStateItem = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class QuestMultiLineFightStateItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    async PlayStartAsync()
    {
        var e;
        this.$pt && (e = new CustomPromise_1.CustomPromise, await this.$pt.PlaySequenceAsync("Start", e))
    }
}
exports.QuestMultiLineFightStateItem = QuestMultiLineFightStateItem;
//# sourceMappingURL=QuestMultiLineFightStateItem.js.map
