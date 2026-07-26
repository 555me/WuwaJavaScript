"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeReviveLifeItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
NEWLY_ACQUIRED_LIFE_SEQ = "Get";
class RoverlikeReviveLifeItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this._ry = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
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
    Refresh(e, t, r)
    {
        this._ry !== e && (this._ry = e; this.oFe(e))
    }
    oFe(e)
    {
        var t = this.GetItem(0);
        e ? (t?.SetUIActive(!0); this.$pt?.PlayLevelSequenceByName(NEWLY_ACQUIRED_LIFE_SEQ)) : (this.$pt?.StopSequenceByKey(NEWLY_ACQUIRED_LIFE_SEQ, !1, !0), t?.SetUIActive(!1))
    }
}
exports.RoverlikeReviveLifeItem = RoverlikeReviveLifeItem;
//# sourceMappingURL=RoverlikeReviveLifeItem.js.map
