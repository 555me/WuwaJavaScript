"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleHonamiStoryRoleSuitItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence");
class BattleHonamiStoryRoleSuitItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.yvm = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    OnBeforeCreateImplement()
    {

        this.yvm = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.yvm)
    }
    Refresh(e, t)
    {

        t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetPluginSubType(t);
        let i = t.ActiveSpritePath;
        e && (0 <= (e = e.CurCount - e.NeedCount) ? i = t.ActiveAllSpritePath : -1 == e && (i = t.ActiveOneSpritePath));
        this.SetSpriteByPath(i; this.GetSprite(0), !0)
    }
    PlayBurst()
    {

        this.yvm?.StopPrevSequence(!1, !0);
        this.yvm?.PlaySequence("Burst")
    }
}
exports.BattleHonamiStoryRoleSuitItem = BattleHonamiStoryRoleSuitItem;
//# sourceMappingURL=BattleHonamiStoryRoleSuitItem.js.map
