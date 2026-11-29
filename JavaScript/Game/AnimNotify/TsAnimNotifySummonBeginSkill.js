"use strict";
var __decorate = this && this.__decorate || function (i, e, n, o)
{
    var t;
    s = arguments.length;
    u = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) u = Reflect.decorate(i, e, n, o);
    else
        for (var m = i.length - 1; 0 <= m; m--)(t = i[m]) && (u = (s < 3 ? t(u) : 3 < s ? t(e, n, u) : t(e, n)) || u);
    return 3 < s && u && Object.defineProperty(e, n, u), u
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ue_1 = require("ue");
Protocol_1 = require("../../Core/Define/Net/Protocol");
GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
SummonedEntityUtil_1 = require("../Module/Phantom/SummonedEntityUtil");
SummonedSkillUtil_1 = require("../Module/Phantom/SummonedSkillUtil");
SkillBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorAction");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifySummonBeginSkill extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SummonIndex = 0;
        this.ActionSetLocation = void 0;
        this.ActionSetRotation = void 0;
        this.SkillId = 0;
        this.EnableEntity = !0;
        this.SyncHitStop = !1;
        this.HideOnSkillEnd = !1;
        this.HideOnTagCondition = !1;
        this.Tags = void 0;
        this.AnyTag = !1;
        this.ReverseTagCondition = !1;
        this.HideOnDistanceCondition = !1;
        this.IgnoreZ = !1;
        this.DistanceComparison = 0;
        this.Distance = 0;
        this.DistanceRangeMin = 0;
        this.DistanceRangeMax = 0;
        this.ReverseDistanceCondition = !1;
        this.HideOnResummon = !1;
        this.BlendOnResummon = !1;
        this.ResummonBlendTime = .2;
        this.SkillEndHideDelay = 0;
        this.StartMaterial = void 0;
        this.StartEffect = void 0;
        this.EndMaterial = void 0;
        this.EndEffect = void 0;
        this.EffectLocationOffset = new UE.Vector(0, 0, 0);
        this.HideOnSummonerSkillEnd = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(i, e)
    {
        var n, o, t;
        i = i.GetOwner();
        return !!(i && i instanceof TsBaseCharacter_1.default) && !!(this.ActionSetLocation && this.ActionSetRotation && (n = i?.CharacterActorComponent?.Entity)?.Valid && (o = n.GetComponent(46)) && o.CurrentSkill && (t = (0, SummonedEntityUtil_1.getSummonedEntity)(n, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom; this.SummonIndex))?.Valid) && (i = {
            Entity: n,
            SkillComponent: o,
            Skill: o.CurrentSkill
        }; i = {
            SkillId: this.SkillId,
            Location: SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(this.ActionSetLocation, i),
            Rotation: SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(this.ActionSetRotation, i),
            EnableEntity: this.EnableEntity,
            SyncHitStop: this.SyncHitStop,
            HideOnSkillEnd: this.HideOnSkillEnd,
            HideOnSummonerSkillEnd: this.HideOnSummonerSkillEnd,
            HideOnTagCondition: this.HideOnTagCondition,
            Tags: [...GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(this.Tags)].filter(i => void 0 !== i),
            AnyTag: this.AnyTag,
            ReverseTagCondition: this.ReverseTagCondition,
            HideOnDistanceCondition: this.HideOnDistanceCondition,
            IgnoreZ: this.IgnoreZ,
            DistanceComparison: this.DistanceComparison,
            Distance: this.Distance,
            DistanceRangeMin: this.DistanceRangeMin,
            DistanceRangeMax: this.DistanceRangeMax,
            ReverseDistanceCondition: this.ReverseDistanceCondition,
            HideOnResummon: this.HideOnResummon,
            BlendOnResummon: this.BlendOnResummon,
            ResummonBlendTime: this.ResummonBlendTime,
            SkillEndHideDelay: this.SkillEndHideDelay,
            StartMaterial: this.StartMaterial,
            StartEffect: this.StartEffect,
            EndMaterial: this.EndMaterial,
            EndEffect: this.EndEffect,
            EffectLocationOffset: this.EffectLocationOffset,
            Reason: "TsAnimNotifySummonBeginSkill"
        }, SummonedSkillUtil_1.SummonedSkillUtil.UseSummonedSkill(n, t.Entity, i, o.SkillTarget?.Entity, o.CurrentSkill))
    }
    GetNotifyName()
    {
        return "召唤伴生物释放技能"
    }
}
__decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "是否开启顿帧同步")], TsAnimNotifySummonBeginSkill.prototype, "SyncHitStop", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "伴生物技能自然结束时隐藏")], TsAnimNotifySummonBeginSkill.prototype, "HideOnSkillEnd", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "伴生物标签条件满足时隐藏")], TsAnimNotifySummonBeginSkill.prototype, "HideOnTagCondition", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "标签组"; ue_1.uproperty.EditCondition = "HideOnTagCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "Tags", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "任意标签"; ue_1.uproperty.EditCondition = "HideOnTagCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "AnyTag", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "标签判定结果取反"; ue_1.uproperty.EditCondition = "HideOnTagCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "ReverseTagCondition", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "与召唤者距离条件满足时隐藏")], TsAnimNotifySummonBeginSkill.prototype, "HideOnDistanceCondition", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "忽略Z轴方向"; ue_1.uproperty.EditCondition = "HideOnDistanceCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "IgnoreZ", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "距离判定符号"; ue_1.uproperty.EditCondition = "HideOnDistanceCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "DistanceComparison", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "距离对比值"; ue_1.uproperty.EditCondition = "HideOnDistanceCondition && DistanceComparison != ESkillBehaviorComparisonLogic::NewEnumerator7", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "Distance", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "距离区间下限"; ue_1.uproperty.EditCondition = "HideOnDistanceCondition && DistanceComparison == ESkillBehaviorComparisonLogic::NewEnumerator7", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "DistanceRangeMin", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "距离区间上限"; ue_1.uproperty.EditCondition = "HideOnDistanceCondition && DistanceComparison == ESkillBehaviorComparisonLogic::NewEnumerator7", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "DistanceRangeMax", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "距离判定结果取反"; ue_1.uproperty.EditCondition = "HideOnDistanceCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "ReverseDistanceCondition", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "技能期间重新召唤时先隐藏")], TsAnimNotifySummonBeginSkill.prototype, "HideOnResummon", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "重新召唤时平滑融合位置和动作"; ue_1.uproperty.EditCondition = "!HideOnResummon", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "BlendOnResummon", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "融合时长（秒）"; ue_1.uproperty.EditCondition = "!HideOnResummon && BlendOnResummon", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "ResummonBlendTime", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "延迟隐藏时间（秒）"; ue_1.uproperty.DisplayAfter = "ResummonBlendTime"; ue_1.uproperty.EditCondition = "HideOnSkillEnd || HideOnSummonerSkillEnd || HideOnTagCondition || HideOnDistanceCondition", ue_1.uproperty.EditConditionHides)], TsAnimNotifySummonBeginSkill.prototype, "SkillEndHideDelay", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "开始材质")], TsAnimNotifySummonBeginSkill.prototype, "StartMaterial", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "开始特效")], TsAnimNotifySummonBeginSkill.prototype, "StartEffect", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "结束材质")], TsAnimNotifySummonBeginSkill.prototype, "EndMaterial", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "结束特效")], TsAnimNotifySummonBeginSkill.prototype, "EndEffect", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "特效位置偏移"; ue_1.uproperty.DisplayAfter = "EndEffect")], TsAnimNotifySummonBeginSkill.prototype, "EffectLocationOffset", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "召唤者技能结束时隐藏")], TsAnimNotifySummonBeginSkill.prototype, "HideOnSummonerSkillEnd", void 0);
exports.default = TsAnimNotifySummonBeginSkill;
//# sourceMappingURL=TsAnimNotifySummonBeginSkill.js.map
