"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSkillActivateItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LoginDefine_1 = require("../../../../Login/Data/LoginDefine");
class GuessJokerSkillActivateItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    OnStart() {}
    Refresh(e) {
        var e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(e);
        void 0 !== e && (this.GetText(3)
            ?.ShowTextNew(e.SkillName), this.GetText(4)
            ?.ShowTextNew(e.ShortSkillDesc), this.SetTextureByPath(e.SkillIconPath, this.GetTexture(2)),
            1 === (e = e.SkillPlayTexture)
            .length ? this.SetTextureByPath(e[0], this.GetTexture(1)) : (e = ModelManager_1.ModelManager
                .WorldLevelModel.Sex === LoginDefine_1.ELoginSex.Boy ? e[0] : e[1], this.SetTextureByPath(e,
                    this.GetTexture(1))))
    }
}
exports.GuessJokerSkillActivateItem = GuessJokerSkillActivateItem;
//# sourceMappingURL=GuessJokerSkillActivateItem.js.map
