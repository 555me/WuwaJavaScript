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
        super(...arguments), this.Hsg = 0, this.RWr = void 0, this.Gce = void 0, this.Lie = void 0, this.rJo =
            void 0, this.jsg = void 0, this.NSg = void 0, this.$sg = i => {
                var t = this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground,
                    e = this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air,
                    s = this.Gce?.LastJumpTime ?? 0,
                    s = this.Gce?.IsJump || Time_1.Time.PlayerWorldTime - s < JUMP_DELAY_TIME,
                    t = (e || t) && s,
                    s = 4 === this.RWr?.LastExitClimbType && Time_1.Time.PlayerWorldTime - (this.RWr
                        ?.LastExitClimbTime ?? 0) < JUMP_EXIT_CLIMB_DELAY_TIME,
                    e = e && s,
                    s = this.RWr?.GetClimbState?.(),
                    s = 3 !== s?.攀爬状态 || 10 === s?.退出攀爬类型;
                return !t && s && !e
            }, this.VSg = (i, t) => {
                t ? this.RWr?.ResetClimbObjectConfig("FemaleLinnaiSpecial") : this.RWr?.ResetClimbObjectConfig(
                    "FemaleM")
            }
    }
    OnStart() {
        var i = this.SpecialSkillComponent.Entity;
        this.Gce = i.GetComponent(192), this.jsg = i.GetComponent(222), this.RWr = i.GetComponent(38), this
            .Lie = i.GetComponent(221), this.rJo = i.GetComponent(114), this.Hsg = this.jsg
            ?.InitTagListenerConfig(SPECIAL_TAG_LISTENER_DA, this.$sg) ?? 0, this.NSg = this.Lie
            ?.ListenForTagAddOrRemove(35512583, this.VSg)
    }
    OnEnd() {
        this.jsg?.RemoveTagListenerConfig(this.Hsg), this.Lie?.RemoveTagAddOrRemoveListener(35512583, this.VSg),
            this.NSg?.EndTask(), this.NSg = void 0
    }
}
exports.SpecialSkillLinnai = SpecialSkillLinnai;
//# sourceMappingURL=SpecialSkillLinnai.js.map
