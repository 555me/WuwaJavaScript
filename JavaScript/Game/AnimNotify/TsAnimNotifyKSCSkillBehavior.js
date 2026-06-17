"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    KscBulletData_1 = require("../KuroSimpleCombat/KSCDataClass/KscBulletData"),
    KscSkillData_1 = require("../KuroSimpleCombat/KSCDataClass/KscSkillData"),
    KscLog_1 = require("../KuroSimpleCombat/KscLog"),
    TDPlayerController_1 = require("../KuroSimpleCombat/TD/TDPlayer/TDPlayerController"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyKSCSkillBehavior extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.Action = void 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        var t = this.Action;
        if (t) {
            if (t instanceof KscSkillData_1.default) return this.ExecuteSkillAction(e, t);
            if (t instanceof KscBulletData_1.default) return this.ExecuteBulletAction(e, t);
            this.Warn(e.GetOwner(), "KSC技能行为执行失败: 未支持的Action类型", ["action", t])
        } else this.Warn(e.GetOwner(), "KSC技能行为执行失败: 未配置Action");
        return !1
    }
    GetNotifyName() {
        return "KSC技能行为"
    }
    ExecuteSkillAction(e, r) {
        e = this.GetCharacterContext(e, "技能");
        return !!e && (TDPlayerController_1.TowerDefensePlayerController.DoSkill(e.Entity, r.SkillIndex), !0)
    }
    ExecuteBulletAction(e, r) {
        if (r.BulletConfigId <= 0) return this.Warn(e.GetOwner(), "KSC子弹行为执行失败: BulletConfigId非法", [
            "BulletConfigId", r.BulletConfigId
        ]), !1;
        var t = this.GetCharacterContext(e, "子弹");
        if (!t) return !1;
        var i = ModelManager_1.ModelManager.BulletModel?.GetKuroBulletWorld();
        if (!i) return this.Warn(t.Owner, "KSC子弹行为执行失败: BulletWorld不存在"), !1;
        var a = t.Entity.GetComponent(0)
            ?.GetCreatureDataId();
        if (!a) return this.Warn(t.Owner, "KSC子弹行为执行失败: 无法获取CreatureDataId", ["entityId", t.Entity.Id]), !1;
        var o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetKscEntityHandle(a);
        if (!o) return this.Warn(t.Owner, "KSC子弹行为执行失败: 无已绑定的KSC实体", ["creatureId", a], ["hasSubModel",
            void 0 !== ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
        ]), !1;
        a = i.PoolGet(UE.KSC_Bullet_Context.StaticClass());
        if (!a) return this.Warn(t.Owner, "KSC子弹行为执行失败: 无法从BulletWorld对象池获取BulletContext"), !1;
        a.Owner = o, a.SkillTargetEntityId = 0;
        o = new UE.BulletSpawnParams;
        return o.InitialTransform = this.ResolveBulletSpawnTransform(e, t.Owner, r), i.CreateBullet(a, BigInt(r
            .BulletConfigId), o), !0
    }
    ResolveBulletSpawnTransform(e, r, t) {
        var i = r.D_GetTransform(),
            a = t.LaunchMeshComponentName.trim(),
            o = t.LaunchBoneOrSocketName.trim();
        if (0 !== o.length) {
            e = this.FindLaunchMeshComponent(r, e, a);
            if (e) {
                a = FNameUtil_1.FNameUtil.GetDynamicFName(o);
                if (a) {
                    if (e.DoesSocketExist(a) || 0 <= e.GetBoneIndex(a)) return e.D_GetSocketTransform(a, 0);
                    this.Warn(r, "KSC子弹行为执行警告: 发射骨骼/Socket不存在，回退RootTransform", ["LaunchMeshComponentName", t
                        .LaunchMeshComponentName
                    ], ["LaunchBoneOrSocketName", t.LaunchBoneOrSocketName], ["ResolvedMeshComponent", e
                        .GetName()
                    ])
                } else this.Warn(r, "KSC子弹行为执行警告: 发射骨骼/Socket名字非法，回退RootTransform", ["LaunchMeshComponentName",
                    t.LaunchMeshComponentName
                ], ["LaunchBoneOrSocketName", t.LaunchBoneOrSocketName])
            } else this.Warn(r, "KSC子弹行为执行警告: 发射骨骼网格体不存在，回退RootTransform", ["LaunchMeshComponentName", t
                .LaunchMeshComponentName
            ], ["LaunchBoneOrSocketName", t.LaunchBoneOrSocketName])
        }
        return i
    }
    FindLaunchMeshComponent(e, r, t) {
        if (0 !== t.length && t !== StringUtils_1.NONE_STRING) {
            if (r.GetName() === t) return r;
            var i = e.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass()),
                a = i.Num();
            for (let e = 0; e < a; e++) {
                var o = i.Get(e);
                if (o instanceof UE.SkeletalMeshComponent && o.GetName() === t) return o
            }
        }
        return e.CharacterActorComponent?.SkeletalMesh
    }
    GetCharacterContext(e, r) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default) {
            var t = e.CharacterActorComponent?.Entity;
            if (t) return {
                Owner: e,
                Entity: t
            };
            this.Warn(e, `KSC${r}行为执行失败: 缺少角色实体`)
        } else this.Warn(e, `KSC${r}行为执行失败: Owner不是TsBaseCharacter`)
    }
    Warn(e, r, ...t) {
        KscLog_1.KscLog.Warn("Skill", 85, e, r, ...t)
    }
}
exports.default = TsAnimNotifyKSCSkillBehavior;
//# sourceMappingURL=TsAnimNotifyKSCSkillBehavior.js.map
