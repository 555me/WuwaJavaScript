"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetSkillButtonEffect = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetSkillButtonEffect extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(l, e) {
        if (l) {
            var t = l.SkillBtnEffectData;
            let e = 0;
            0 !== (e = "MusicBattleBtnEffect" === t.Type ? 1 : e) && (1001 === l.SkillBtnType ?
                ControllerHolder_1.ControllerHolder.BattleUiControl.PlayConcertoExtraEffect(e, l.Time) :
                ControllerHolder_1.ControllerHolder.SkillButtonUiController.PlayExtraEffect(l.SkillBtnType,
                    e, l.Time))
        }
    }
}
exports.LevelEventSetSkillButtonEffect = LevelEventSetSkillButtonEffect;
//# sourceMappingURL=LevelEventSetSkillButtonEffect.js.map
