"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBattleSkillItem = void 0;
const Info_1 = require("../../../../../Core/Common/Info");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
TDPlayerController_1 = require("../../../../KuroSimpleCombat/TD/TDPlayer/TDPlayerController");
BattleSkillItem_1 = require("../../../BattleUi/Views/BattleSkillItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseBattleSkillItem extends BattleSkillItem_1.BattleSkillItem
{

    constructor()
    {

        super(...arguments);
        this.sId = !1
    }
    RefreshTrapDefenseSkillCoolDown()
    {

        var e;
        t = TDPlayerController_1.TowerDefensePlayerController.GetFollowerProxyId();
        t && 0 < (e = TDPlayerController_1.TowerDefensePlayerController.GetFollowerSkillRemainCD(t)) && this.PlaySkillCd(e, TDPlayerController_1.TowerDefensePlayerController.GetFollowerSkillCD(t))
    }
    IsNeedLongPress()
    {

        return !this.sId && this.SkillButtonData.GetIsLongPressControlCamera()
    }
    RefreshSkillName()
    {

        var e = this.SkillButtonData.GetSkillIconName();
        !StringUtils_1.StringUtils.IsBlank(e) && Info_1.Info.IsInTouch() ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.SkillNameText, e); this.SkillNameText.SetUIActive(!0)) : this.SkillNameText.SetUIActive(!1)
    }
    SetIsBanLongPress(e)
    {

        this.sId = e
    }
}
exports.TrapDefenseBattleSkillItem = TrapDefenseBattleSkillItem;
//# sourceMappingURL=TrapDefenseBattleSkillItem.js.map
