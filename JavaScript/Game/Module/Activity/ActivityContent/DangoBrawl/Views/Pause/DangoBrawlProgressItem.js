"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlProgressItem = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class DangoBrawlProgressItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e)
    {
        this.Data = e;
        this.GetItem(0).SetUIActive(!e.IsLast);
        this.GetItem(3).SetUIActive(e.IsLast);
        this.GetItem(1).SetUIActive(!e.IsWin);
        this.GetItem(2).SetUIActive(e.IsWin && !e.NeedAnim);
        this.GetItem(4).SetUIActive(!e.IsWin);
        this.GetItem(5).SetUIActive(e.IsWin && !e.NeedAnim)
    }
    PlayAnim()
    {
        this.Data?.NeedAnim && (this.GetItem(2).SetUIActive(this.Data.IsWin && !this.Data.IsLast); this.GetItem(5).SetUIActive(this.Data.IsWin && this.Data.IsLast); this.Hea?.StopCurrentSequence(!1, !0); this.Hea?.PlayLevelSequenceByName("TrophyStart"))
    }
}
exports.DangoBrawlProgressItem = DangoBrawlProgressItem;
//# sourceMappingURL=DangoBrawlProgressItem.js.map
