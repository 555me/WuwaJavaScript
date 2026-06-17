"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    CharacterBuffIds_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds"),
    CombatLog_1 = require("../Utils/CombatLog");
class TsAnimNotifyEndSkill extends TsAnimNotifyBase_1.default {
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default) {
            e = e.CharacterActorComponent?.Entity;
            if (!e?.Valid) return !1;
            var t = e.GetComponent(221),
                i = e.GetComponent(45),
                s = e.GetComponent(188);
            if (!t?.Valid || !i?.Valid || !s?.Valid || i.IsSkillMontageInvalid(r.GetName())) return !1;
            r = UE.KismetSystemLibrary.GetPathName(r);
            if (t.HasTag(-1221493771) && (r.includes("Move_F") || r.includes("Move_B"))) return !1;
            CombatLog_1.CombatLog.Info("Skill", e, "结束技能帧事件", ["技能ID", i.CurrentSkill?.SkillId], ["技能名称", i
                    .CurrentSkill?.SkillName
                ]), i.IsMainSkillReadyEnd = !0, s.HasBuffAuthority() && s.RemoveBuff(CharacterBuffIds_1.buffId
                    .GoDown, -1, "从TsAnimNotifyEndSkill蓝图移除Buff"), i.SetCurrentPriority(0), i
                .CallAnimBreakPoint()
        }
        return !0
    }
    GetNotifyName() {
        return "结束技能"
    }
}
exports.default = TsAnimNotifyEndSkill;
//# sourceMappingURL=TsAnimNotifyEndSkill.js.map
