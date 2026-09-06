"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSkillItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
MatchThreeDefine_1 = require("../MatchThreeDefine");
class MatchThreeSkillItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIText]]
    }
    Refresh(e, t, i)
    {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), e.Name), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), e.Desc);
        this.Kbe(e);
        this.ktl(e)
    }
    ktl(e)
    {
        var t = this.GetText(3);
        t && LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.ROLE_SKILL_ENERGY_TEXT_ID, e.Energy)
    }
    Kbe(e)
    {
        var t = this.GetSprite(2);
        t && (e.Icon ? (t.SetUIActive(!0); this.SetSpriteByPath(e.Icon, t, !1)) : t.SetUIActive(!1))
    }
}
exports.MatchThreeSkillItem = MatchThreeSkillItem;
//# sourceMappingURL=MatchThreeSkillItem.js.map
