"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerHeroSkillItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LoginDefine_1 = require("../../../../Login/Data/LoginDefine"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine");
class GuessJokerHeroSkillItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.kqe = e => {
            1 === e ? this.Wjt(!0) : this.Wjt(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.WorldLevelModel.Sex,
            e = (this.GetTexture(1)
                .SetUIActive(e === LoginDefine_1.ELoginSex.Girl), this.GetTexture(2)
                .SetUIActive(e === LoginDefine_1.ELoginSex.Boy), ConfigManager_1.ConfigManager.GuessJokerConfig
                .GetJokerSkill(GuessJokerDefine_1.GUESS_JOKER_PLAYER_SKILL_ID));
        void 0 !== e && (this.GetText(4)
            .ShowTextNew(e.SkillName), this.GetText(6)
            .ShowTextNew(e.SkillName), this.GetText(7)
            .ShowTextNew(e.SkillDesc), this.Wjt(!1))
    }
    CloseDetail() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0, !1), this.Wjt(!1)
    }
    Wjt(e) {
        this.GetItem(5)
            .SetUIActive(e), this.GetItem(3)
            .SetUIActive(!e)
    }
}
exports.GuessJokerHeroSkillItem = GuessJokerHeroSkillItem;
//# sourceMappingURL=GuessJokerHeroSkillItem.js.map
