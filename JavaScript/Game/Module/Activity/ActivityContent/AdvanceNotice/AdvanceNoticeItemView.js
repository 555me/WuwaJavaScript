"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdvanceNoticeItemView = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class AdvanceNoticeItemView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.LevelSequencePlayer = void 0
    }
    OnStart()
    {

        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnAfterShow()
    {

        this.LevelSequencePlayer?.PlayOrReplaySequenceByName("Start")
    }
    OnBeforeDestroy()
    {

        this.LevelSequencePlayer?.Clear()
    }
}
exports.AdvanceNoticeItemView = AdvanceNoticeItemView;
//# sourceMappingURL=AdvanceNoticeItemView.js.map
