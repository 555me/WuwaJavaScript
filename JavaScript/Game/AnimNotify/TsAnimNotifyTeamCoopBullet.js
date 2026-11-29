"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils");
MathCommon_1 = require("../../Core/Utils/Math/MathCommon");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
ObjectUtils_1 = require("../../Core/Utils/ObjectUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
Global_1 = require("../Global");
ConfigManager_1 = require("../Manager/ConfigManager");
ModelManager_1 = require("../Manager/ModelManager");
BulletController_1 = require("../NewWorld/Bullet/BulletController");
BulletUtil_1 = require("../NewWorld/Bullet/BulletUtil");
BaseSkillComponent_1 = require("../NewWorld/Character/Common/Component/Skill/BaseSkillComponent");
SkillBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorAction");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyTeamCoopBullet extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SkillEndBulletIdsMap = void 0;
        this.协同子弹映射表 = void 0;
        this.全遍历子弹表法 = !1;
        this.协同子弹名称 = void 0;
        this.保底子弹名称 = void 0;
        this.队友标签 = void 0;
        this.槽位1设置 = void 0;
        this.槽位1旋转偏移 = void 0;
        this.槽位2设置 = void 0;
        this.槽位2旋转偏移 = void 0;
        this.伤害结算使用技能释放者 = !1;
        this.OnSourceSkillEnd = (e, t) =>
        {
            var o = this.SkillEndBulletIdsMap?.get(e);
            i = o?.get(t);
            if (o && i)
            {
                for (const a of i)
                {
                    var l;
                    r = ModelManager_1.ModelManager.BulletModel.GetBulletEntityById(a);
                    r?.Valid && !r.NeedDestroy && ((l = (r = r.GetBulletInfo()).BulletDataMain).Move.IsDetachOnSkillEnd && r.Actor?.K2_DetachFromActor(1, 1, 1), l.Base.DestroyOnSkillEnd) && (r.IsDestroyByCharSkillEnd = !0, BulletController_1.BulletController.DestroyBullet(a, !1))
                }
                o.delete(t), 0 < o.size || (this.SkillEndBulletIdsMap?.delete(e); 0 === this.SkillEndBulletIdsMap?.size && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.OnSourceSkillEnd))
            }
        }
    }
    Constructor()
    {
        super.Constructor();
        this.SkillEndBulletIdsMap = void 0;
        this.OnSourceSkillEnd = (e, t) =>
        {
            var o = this.SkillEndBulletIdsMap?.get(e);
            i = o?.get(t);
            if (o && i)
            {
                for (const a of i)
                {
                    var l;
                    r = ModelManager_1.ModelManager.BulletModel.GetBulletEntityById(a);
                    r?.Valid && !r.NeedDestroy && ((l = (r = r.GetBulletInfo()).BulletDataMain).Move.IsDetachOnSkillEnd && r.Actor?.K2_DetachFromActor(1, 1, 1), l.Base.DestroyOnSkillEnd) && (r.IsDestroyByCharSkillEnd = !0, BulletController_1.BulletController.DestroyBullet(a, !1))
                }
                o.delete(t), 0 < o.size || (this.SkillEndBulletIdsMap?.delete(e); 0 === this.SkillEndBulletIdsMap?.size && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.OnSourceSkillEnd))
            }
        }
    }
    K2_Notify(e, t)
    {
        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent?.IsAutonomousProxy)) return !1;
        var o = this.协同子弹名称;
        i = this.保底子弹名称;
        o = FNameUtil_1.FNameUtil.IsNothing(o) ? void 0 : o;
        i = FNameUtil_1.FNameUtil.IsNothing(i) ? void 0 : i;
        if (!o && !i) return Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 协同攻击未执行：协同和保底子弹名称均未填写，至少配置一个名称", ["动画";
t.GetName()], ["角色";
e.GetName()]), !1;
        if (!this.槽位1设置 || !this.槽位2设置) return Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 协同攻击未执行：槽位设置为空", ["动画";
t.GetName()], ["槽位1设置有效", !!this.槽位1设置], ["槽位2设置有效", !!this.槽位2设置]), !1;
        if (!ObjectUtils_1.ObjectUtils.SoftObjectReferenceValid(this.协同子弹映射表)) return Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 协同攻击未执行：协同子弹映射表未配置或引用无效", ["动画";
t.GetName()], ["映射表";
this.协同子弹映射表?.ToAssetPathName()]), !1;
        var l = e.GetEntityNoBlueprint();
        if (!l?.Valid) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 117, "[TeamCoopBullet] 协同攻击未执行：施法者实体无效", ["动画";
t.GetName()], ["角色";
e.GetName()]), !1;
        var e = l.GetComponent(45);
        r = e?.CurrentSkill;
        a = l.GetComponent(234);
        if (!e?.Valid || !r || !a?.Valid) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 117, "[TeamCoopBullet] 协同攻击未执行：当前技能或技能/Buff组件无效", ["动画";
t.GetName()], ["施法者EntityId", l.Id], ["技能组件有效", e?.Valid], ["当前技能Id", r?.SkillId], ["Buff组件有效", a?.Valid]), !1;
        a = a.CreateAnimNotifyContent(t.GetName(); this.exportIndex);
        if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, -1 === this.exportIndex ? "[TeamCoopBullet] 协同攻击未执行：AN索引未初始化，PIE中修改通知后请保存并重新进入PIE" : "[TeamCoopBullet] 协同攻击未执行：创建AN战斗上下文失败，请检查对应技能和蒙太奇上下文日志", ["动画";
t.GetName()], ["ANIndex";
this.exportIndex], ["施法者EntityId", l.Id], ["当前技能Id", r.SkillId]), !1;
        var t = e.GetCurrentMontageCorrespondingSkillId();
        t = 0 !== t ? t : e.GetSkillIdWithGroupId(BaseSkillComponent_1.SKILL_GROUP_MAIN);
        n = BulletUtil_1.BulletUtil.GetSkillContextId(l, t);
        e = {
            Entity: l,
            SkillComponent: e,
            Skill: r
        };
        s = l.GetComponent(0).GetCreatureDataId();
        r = l.GetComponent(0).GetRoleId();
        u = new Array;
        if (o)
            for (const h of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0))
                if (h.GetCreatureDataId() !== s && (u.push(h); 2 === u.length)) break;
        var _ = o ? GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(this.队友标签) : [];
        return this.CreateSlotBullet(l, u[0], 1; this.槽位1设置; this.槽位1旋转偏移, e, o, i, _, r, t, n, a);
        this.CreateSlotBullet(l, u[1], 2; this.槽位2设置; this.槽位2旋转偏移, e, o, i, _, r, t, n, a), !0
    }
    CreateSlotBullet(e, t, o, i, l, r, a, n, s, u, _, h, m)
    {
        let d = void 0;
        B = void 0;
        C = void 0;
        v = !1;
        f = void 0;
        if (a)
            if (t)
                if (t.IsDead()) C = "队友已死亡";
                else
                {
                    var g = t.EntityHandle?.Entity;
                    if (g?.Valid)
                    {
                        var T = g.GetComponent(229);
                        if (T?.Valid)
                            if (T.HasAllTag(s))(B = this.FindBulletIdFromMappingTable(t.GetConfigId, a)) ? d = g : (C = "映射表未配置指定子弹名称"; v = !0);
                            else
                            {
                                C = "队友未包含全部配置Tag";
                                f = [];
                                for (const p of s) T.HasTag(p) || f.push(`${GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(p)}(${p})`)
                            }
                        else C = "队友Tag组件无效"
                    }
                    else C = "队友实体无效"
                }
        else C = "槽位无对应队友";
        var g = this.CalculateSlotLocation(i, r);
        l = UE.KismetMathLibrary.ComposeRotators(l ?? Rotator_1.Rotator.ZeroRotator, SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(i, r));
        i = new UE.TransformDouble(l, g, Vector_1.Vector.OneVectorDouble);
        d && B && this.TryCreateSlotBullet(d, B, i, r, _, h, m, o) || (d && B && (C = "协同子弹配置校验或创建失败"), a && !v && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 117, n ? "[TeamCoopBullet] 协同攻击槽位改用保底子弹" : "[TeamCoopBullet] 槽位未生成子弹：协同条件不满足或创建失败，且未配置保底子弹", ["槽位", o], ["原因", C], ["配置TagId", Array.from(s).join(",")], ["缺失Tag", f?.join(",") ?? ""], ["队友EntityId", t?.EntityHandle?.Entity?.Id ?? 0], ["队友CreatureDataId", t?.GetCreatureDataId()], ["队友角色Id", t?.GetConfigId], ["施法者角色Id", u], ["协同子弹名称", a.toString()], ["保底子弹名称", n?.toString()]), n && ((l = this.FindBulletIdFromMappingTable(u, n)) ? this.TryCreateSlotBullet(e, l, i, r, _, h, m, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 槽位未生成子弹：未找到施法者保底子弹，请检查该角色的名称映射及前序查表日志", ["槽位", o], ["角色EntityId", e.Id], ["角色Id", u], ["子弹名称", n.toString()])))
    }
    CalculateSlotLocation(e, t)
    {
        var o = SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(e, t);
        if (!this.IsLocationCorrectionFailed(e, o)) return o;
        var o = e.BestSpot;
        i = e.Navigation;
        try
        {
            return e.BestSpot = !1;
            e.Navigation = 0, SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(e, t)
        }
        finally
        {
            e.BestSpot = o;
            e.Navigation = i
        }
    }
    IsLocationCorrectionFailed(e, t)
    {
        return !(!e.BestSpot && e.Navigation <= 0) && (4 === e.Strategy ? t.Equals(Global_1.Global.BaseCharacter.D_K2_GetActorLocation(), MathCommon_1.MathCommon.KindaSmallNumber) : t.Equals(Vector_1.Vector.ZeroVectorDouble, MathCommon_1.MathCommon.KindaSmallNumber))
    }
    TryCreateSlotBullet(e, t, o, i, l, r, a, n)
    {
        var s = ConfigManager_1.ConfigManager.BulletConfig.GetBulletData(e, t, !1);
        return s ? 3 !== s.Base.BornPositionStandard ? (Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 子弹出生位置基准不匹配：基础设置的出生位置基准必须为父子弹或外部位置", ["槽位", n], ["角色Id";
e.GetComponent(0)?.GetRoleId()], ["角色EntityId", e.Id], ["子弹Id", t], ["当前出生位置基准", s.Base.BornPositionStandard], ["要求出生位置基准", 3]), !1) : (o = BulletController_1.BulletController.CreateBulletCustomTarget(e, t, o,
        {
            SkillId: l,
            SkillContextId: r,
            SyncType: 1,
            CreateOnAuthority: !1,
            BattleContext: i.Skill.BattleContext
        }, a)) ? (e.Id !== i.Entity.Id && (s.Base.DestroyOnSkillEnd || s.Move.IsDetachOnSkillEnd) && this.RegisterSkillEndBullet(i.Entity, l, o.Id), Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 117, "[TeamCoopBullet] 槽位子弹创建成功", ["槽位", n], ["类型";
e.Id === i.Entity.Id ? "保底" : "协同"], ["角色Id";
e.GetComponent(0)?.GetRoleId()], ["角色EntityId", e.Id], ["子弹Id", t], ["子弹EntityId", o.Id], ["技能Id", l], ["AN上下文Id", a]), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 子弹配置校验通过但创建失败，请检查Bullet创建链日志", ["槽位", n], ["角色Id";
e.GetComponent(0)?.GetRoleId()], ["角色EntityId", e.Id], ["子弹Id", t], ["技能Id", l], ["AN上下文Id", a]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 子弹配置未找到：名称已映射到ID，但该角色可用子弹表中没有对应配置", ["槽位", n], ["角色Id";
e.GetComponent(0)?.GetRoleId()], ["角色EntityId", e.Id], ["子弹Id", t]), !1)
    }
    RegisterSkillEndBullet(e, t, o)
    {
        this.SkillEndBulletIdsMap ??= new Map;
        let i = this.SkillEndBulletIdsMap.get(e.Id);
        l = (i || (0 === this.SkillEndBulletIdsMap.size && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillEnd; this.OnSourceSkillEnd); i = new Map; this.SkillEndBulletIdsMap.set(e.Id, i)), i.get(t));
        l || (l = new Set, i.set(t, l)), l.add(o)
    }
    FindBulletIdFromMappingTable(e, t)
    {
        var o = "string" == typeof t ? new UE.FName(t) : t;
        i = TsAnimNotifyTeamCoopBullet.MappingBulletIdCache;
        l = e + ":" + o.toString().toLowerCase();
        if (i.has(l)) return i.get(l);
        t = this.协同子弹映射表;
        let r = t.Get();
        if ((r = r?.IsValid() ? r : ResourceSystem_1.ResourceSystem.Load(t.ToAssetPathName(), UE.DataTable))?.IsValid())
        {
            var a = e.toString();
            n = DataTableUtil_1.DataTableUtil.GetDataTableRow(r, a);
            if (!n) return UE.DataTableFunctionLibrary.DoesDataTableRowExist(r, new UE.FName(a)) ? void(Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 协同子弹映射角色行存在，但读取失败", ["映射表", t.ToAssetPathName()], ["角色Id", e], ["RowName", a])) : void i.set(l, void 0);
            for (let e = 0; e < n.子弹列表.Num(); e++)
            {
                var s = n.子弹列表.Get(e);
                if (s.子弹命名.op_Equality(o) && s.子弹Id) return s = s.子弹Id.toString(), i.set(l, s), s
            }
            i.set(l, void 0)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 117, "[TeamCoopBullet] 加载协同子弹映射表失败", ["路径", t.ToAssetPathName()], ["角色Id", e], ["子弹名称", o.toString()])
    }
    GetNotifyName()
    {
        return "后台角色协同子弹"
    }
}
TsAnimNotifyTeamCoopBullet.MappingBulletIdCache = new Map;
exports.default = TsAnimNotifyTeamCoopBullet;
//# sourceMappingURL=TsAnimNotifyTeamCoopBullet.js.map
