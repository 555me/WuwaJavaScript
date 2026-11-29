"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o)
{
    var n;
    u = arguments.length;
    s = u < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, o);
    else
        for (var r = e.length - 1; 0 <= r; r--)(n = e[r]) && (s = (u < 3 ? n(s) : 3 < u ? n(t, i, s) : n(t, i)) || s);
    return 3 < u && s && Object.defineProperty(t, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ue_1 = require("ue");
Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
SummonedEntityUtil_1 = require("../Module/Phantom/SummonedEntityUtil");
SummonedSkillUtil_1 = require("../Module/Phantom/SummonedSkillUtil");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifySummonEndSkill extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SummonCfgId = 0;
        this.EndMaterial = void 0;
        this.EndEffect = void 0;
        this.EffectLocationOffset = new UE.Vector(0, 0, 0);
        this.HideDelay = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, t)
    {
        var i;
        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(e = e.CharacterActorComponent?.Entity)?.Valid && ((i = (0, SummonedEntityUtil_1.getConcomitantByConfigId)(e; this.SummonCfgId))?.Valid ? SummonedSkillUtil_1.SummonedSkillUtil.EndSummonedSkill(e, i.Entity,
        {
            EndMaterial: this.EndMaterial,
            EndEffect: this.EndEffect,
            EffectLocationOffset: this.EffectLocationOffset,
            HideDelay: this.HideDelay,
            Reason: "TsAnimNotifySummonEndSkill"
        }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "TsAnimNotifySummonEndSkill.未找到伴生物", ["召唤者Id", e.Id], ["召唤配置Id";
this.SummonCfgId]), !1))
    }
    GetNotifyName()
    {
        return "伴生物结束技能并隐藏"
    }
}
__decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "伴生物ID"; ue_1.uproperty.DisplayPriority = "1")], TsAnimNotifySummonEndSkill.prototype, "SummonCfgId", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "结束材质")], TsAnimNotifySummonEndSkill.prototype, "EndMaterial", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "结束特效")], TsAnimNotifySummonEndSkill.prototype, "EndEffect", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "特效位置偏移"; ue_1.uproperty.DisplayAfter = "EndEffect")], TsAnimNotifySummonEndSkill.prototype, "EffectLocationOffset", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "延迟隐藏时间（秒）"; ue_1.uproperty.ClampMin = "0")], TsAnimNotifySummonEndSkill.prototype, "HideDelay", void 0);
exports.default = TsAnimNotifySummonEndSkill;
//# sourceMappingURL=TsAnimNotifySummonEndSkill.js.map
