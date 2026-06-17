"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TotalTopUpPreviewSubViewBase = void 0;
const UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
class TotalTopUpPreviewSubViewBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SPe = void 0
    }
    OnStart()
    {

        var e = this.RootItem;
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(e);
        this.SPe?.PlayLevelSequenceByName("Start")
    }
}
exports.TotalTopUpPreviewSubViewBase = TotalTopUpPreviewSubViewBase;
//# sourceMappingURL=TotalTopUpPreviewSubViewBase.js.map
