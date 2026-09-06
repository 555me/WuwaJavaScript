"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRetryCountItem = exports.DangoBrawlRetryCountInfo = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class DangoBrawlRetryCountInfo
{
    constructor()
    {
        this.HasRetry = !1;
        this.NeedAnim = !1
    }
}
exports.DangoBrawlRetryCountInfo = DangoBrawlRetryCountInfo;
class DangoBrawlRetryCountItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.Hea = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite]]
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e)
    {
        this.Pe = e;
        this.GetSprite(0).SetUIActive(e.HasRetry && !e.NeedAnim);
        this.GetSprite(1).SetUIActive(!e.HasRetry || e.NeedAnim)
    }
    PlayAnim()
    {
        this.Pe?.NeedAnim && (this.GetSprite(0).SetUIActive(!0); this.Hea?.StopCurrentSequence(!1, !0); this.Hea?.PlayLevelSequenceByName("Lose"))
    }
}
exports.DangoBrawlRetryCountItem = DangoBrawlRetryCountItem;
//# sourceMappingURL=DangoBrawlRetryCountItem.js.map
