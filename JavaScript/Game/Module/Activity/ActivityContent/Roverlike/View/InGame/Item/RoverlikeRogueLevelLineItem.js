"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRogueLevelLineItem = void 0;
const UE = require("ue");
LevelSequencePlayer_1 = require("../../../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeRogueLevelLineItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem]]
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    PlayCurrentNodeSequence(e)
    {
        this.GetItem(2)?.SetUIActive(!0);
        this.GetItem(5)?.SetUIActive(!0);
        this.GetItem(8)?.SetUIActive(!0);
        this.SPe?.PlayOrReplaySequenceByName(e)
    }
    Refresh(e, t, s)
    {
        var i = e.IsPassed;
        r = e.IsCurrent && e.ShowCurrent;
        h = !e.IsPassed && !e.IsCurrent;
        o = 1 === e.LayerType;
        n = 2 === e.LayerType;
        u = 3 === e.LayerType;
        this.GetItem(1)?.SetUIActive(o);
        this.GetItem(3)?.SetUIActive(n);
        this.GetItem(6)?.SetUIActive(u);
        this.GetItem(2)?.SetUIActive(r);
        this.GetItem(9)?.SetUIActive(i);
        this.GetItem(5)?.SetUIActive(r);
        this.GetItem(10)?.SetUIActive(i);
        this.GetItem(4)?.SetUIActive(h);
        this.GetItem(8)?.SetUIActive(r);
        this.GetItem(11)?.SetUIActive(i);
        this.GetItem(7)?.SetUIActive(h);
        this.GetItem(0)?.SetUIActive(e.IsPassed)
    }
    GetKey(e, t)
    {
        return t
    }
}
exports.RoverlikeRogueLevelLineItem = RoverlikeRogueLevelLineItem;
//# sourceMappingURL=RoverlikeRogueLevelLineItem.js.map
