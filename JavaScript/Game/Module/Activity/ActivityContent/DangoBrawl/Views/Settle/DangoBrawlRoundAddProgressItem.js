"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoundAddProgressItem = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class DangoBrawlRoundAddProgressItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e)
    {
        this.Data = e;
        this.GetItem(0).SetUIActive(!e.IsWin);
        this.GetItem(1).SetUIActive(e.IsWin && !e.NeedAnim)
    }
    PlayAnim()
    {
        this.Data?.NeedAnim && (this.GetItem(1).SetUIActive(!0); this.Hea?.StopCurrentSequence(!1, !0); this.Hea?.PlayLevelSequenceByName("TrophyStart"))
    }
}
exports.DangoBrawlRoundAddProgressItem = DangoBrawlRoundAddProgressItem;
//# sourceMappingURL=DangoBrawlRoundAddProgressItem.js.map
