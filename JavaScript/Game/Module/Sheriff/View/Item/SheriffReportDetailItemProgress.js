"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffReportDetailItemProgress = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class SheriffReportDetailItemProgress extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.LevelSequencePlayer = void 0
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(e, r, t)
    {
        var s = e.Progress;
        this.GetText(0)?.ShowTextNew(s.Title);
        this.GetText(1)?.ShowTextNew(s.Context), e.NeedAnim && (e.NeedAnim = !1; this.LevelSequencePlayer?.PlayOrReplaySequenceByName("Notice"))
    }
}
exports.SheriffReportDetailItemProgress = SheriffReportDetailItemProgress;
//# sourceMappingURL=SheriffReportDetailItemProgress.js.map
