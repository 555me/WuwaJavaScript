"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillLinnai = void 0;
const Time_1 = require("../../../../../../../Core/Common/Time"),
    CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    JUMP_DELAY_TIME = 500,
    JUMP_EXIT_CLIMB_DELAY_TIME = 800,
    SPECIAL_TAG_LISTENER_DA = "/Game/Aki/Character/Role/FemaleM/LinNai/Data/DA_SpecialTagConfig.DA_SpecialTagConfig";
class SpecialSkillLinnai extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.Vsg = 0, this.RWr = void 0, this.Gce = void 0, this.Lie = void 0, this.rJo = void 0, this.Hsg = void 0, this.VSg = void 0, this.jsg = i => {
            var t = this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground,
                e = this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air,
                s = this.Gce?.LastJumpTime ?? 0,
                s = this.Gce?.IsJump || Time_1.Time.PlayerWorldTime - s < JUMP_DELAY_TIME,
                t = (e || t) && s,
                s = 4 === this.RWr?.LastExitClimbType && Time_1.Time.PlayerWorldTime - (this.RWr?.LastExitClimbTime ?? 0) < JUMP_EXIT_CLIMB_DELAY_TIME,
                e = e && s,
                s = this.RWr?.GetClimbState?.(),
                s = 3 !== s?.攀爬状态 || 10 === s?.退出攀爬类型;
            return !t && s && !e
        }, this.HSg = (i, t) => {
            t ? this.RWr?.ResetClimbObjectConfig("FemaleLinnaiSpecial") : this.RWr?.ResetClimbObjectConfig("FemaleM")
        }
    }
    OnStart() {
        var i = this.SpecialSkillComponent.Entity;
        this.Gce = i.GetComponent(189), this.Hsg = i.GetComponent(218), this.RWr = i.GetComponent(36), this.Lie = i.GetComponent(217), this.rJo = i.GetComponent(111), this.Vsg = this.Hsg?.InitTagListenerConfig(SPECIAL_TAG_LISTENER_DA, this.jsg) ?? 0, this.VSg = this.Lie?.ListenForTagAddOrRemove(35512583, this.HSg)
    }
    OnEnd() {
        this.Hsg?.RemoveTagListenerConfig(this.Vsg), this.Lie?.RemoveTagAddOrRemoveListener(35512583, this.HSg), this.VSg?.EndTask(), this.VSg = void 0
    }
}
exports.SpecialSkillLinnai = SpecialSkillLinnai;
//# sourceMappingURL=SpecialSkillLinnai.js.map