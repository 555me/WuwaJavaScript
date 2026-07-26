"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingSlotItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
LevelSequencePlayer_1 = require("../../../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
class RoverlikeBlessingSlotItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UISprite]]
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    PlaySelectAnim()
    {
        this.SPe?.PlayOrReplaySequenceByName("Select")
    }
    Refresh(e, t, r)
    {
        var i = this.GetTexture(1);
        o = this.GetSprite(3);
        s = this.GetSprite(0);
        if (e.Id <= 0) return s.SetUIActive(!1), (n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig().SlotEmptyIcon.get(e.SlotId)) ? void this.XZv(n, i, o) : (i.SetUIActive(!1), void o.SetUIActive(!1));
        var n = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.Id);
        n && ((e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(n.BlessRoleId)) && this.XZv(e.IconPath, i, o); e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(n.Quality)) && (this.SetSpriteByPath(e.BlessSlotQuality, s, !1); s.SetUIActive(!0))
    }
    XZv(e, t, r)
    {
        var i = e.includes("Atlas");
        t.SetUIActive(!i);
        r.SetUIActive(i), i ? this.SetSpriteByPath(e, r, !1) : this.SetTextureShowUntilLoaded(e, t)
    }
    SetSelectOn(e)
    {
        this.GetItem(2).SetUIActive(e)
    }
    GetKey(e, t)
    {
        return e.SlotId
    }
}
exports.RoverlikeBlessingSlotItem = RoverlikeBlessingSlotItem;
//# sourceMappingURL=RoverlikeBlessingSlotItem.js.map
