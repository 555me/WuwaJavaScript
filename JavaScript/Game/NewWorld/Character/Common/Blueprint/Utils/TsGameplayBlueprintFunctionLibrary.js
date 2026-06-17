"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
TsBaseCharacter_1 = require("../../../../../Character/TsBaseCharacter");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
Global_1 = require("../../../../../Global");
LevelFlowAddBuffAction_1 = require("../../../../../LevelFlow/Action/LevelFlowAddBuffAction");
LevelFlowCameraShake_1 = require("../../../../../LevelFlow/Action/LevelFlowCameraShake");
LevelFlowPLayLevelSequence_1 = require("../../../../../LevelFlow/Action/LevelFlowPLayLevelSequence");
LevelFlowRemoveBuffAction_1 = require("../../../../../LevelFlow/Action/LevelFlowRemoveBuffAction");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
FormationAttributeController_1 = require("../../../../../Module/Abilities/FormationAttributeController");
GuessJokerPlotAction_1 = require("../../../../../Module/ActivityGamePlay/GuessJokerCard/Data/Action/GuessJokerPlotAction");
BattleLinkController_1 = require("../../../../../Module/Battle/Link/BattleLinkController");
LogReportController_1 = require("../../../../../Module/LogReport/LogReportController");
LogReportDefine_1 = require("../../../../../Module/LogReport/LogReportDefine");
PhantomUtil_1 = require("../../../../../Module/Phantom/PhantomUtil");
ActorUtils_1 = require("../../../../../Utils/ActorUtils");
CombatDebugController_1 = require("../../../../../Utils/CombatDebugController");
BlackboardController_1 = require("../../../../../World/Controller/BlackboardController");
BulletController_1 = require("../../../../Bullet/BulletController");
BulletTypes_1 = require("../../../../Bullet/BulletTypes");
BulletUtil_1 = require("../../../../Bullet/BulletUtil");
SceneItemDynamicAttachTargetComponent_1 = require("../../../../SceneItem/Common/Component/SceneItemDynamicAttachTargetComponent");
GravityHookController_1 = require("../../../../SceneItem/Controller/GravityHookController");
EntityHandle_1 = require("../../../EntityHandle");
RoleAudioController_1 = require("../../../Role/RoleAudioController");
AbilityUtils_1 = require("../../Component/Abilities/AbilityUtils");
CharacterAttributeTypes_1 = require("../../Component/Abilities/CharacterAttributeTypes");
CharacterBuffIds_1 = require("../../Component/Abilities/CharacterBuffIds");
CharacterGasDebugComponent_1 = require("../../Component/Abilities/CharacterGasDebugComponent");
CharacterUnifiedStateTypes_1 = require("../../Component/Abilities/CharacterUnifiedStateTypes");
ExtraEffectBaseTypes_1 = require("../../Component/Abilities/ExtraEffect/ExtraEffectBaseTypes");
GameplayCueEffect_1 = require("../../Component/Abilities/GameplayCueSFX/GameplayCueEffect");
LockOnDebug_1 = require("../../Component/LockOn/LockOnDebug");
Skill_1 = require("../../Component/Skill/Skill");
SkillBehaviorAction_1 = require("../../Component/Skill/SkillBehavior/SkillBehaviorAction");
SkillBehaviorCondition_1 = require("../../Component/Skill/SkillBehavior/SkillBehaviorCondition");
SkillBehaviorMisc_1 = require("../../Component/Skill/SkillBehavior/SkillBehaviorMisc");
SkillUtils_1 = require("../../Component/Skill/SkillUtils");
SpecialSkillXigelika_1 = require("../../Component/Skill/SpecialSkill/SpecialSkillXigelika");
CampUtils_1 = require("./CampUtils");
class TsGameplayBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
    {

        Constructor()
        {}
        static ContainsTag(t, e)
        {

            t = EntitySystem_1.EntitySystem.GetComponent(t, 220);
            return !(!t?.Valid || !e) && t.HasTag(e.TagId)
        }
        static AddTag(t, e)
        {

            t = EntitySystem_1.EntitySystem.GetComponent(t, 220);
            t?.Valid && e && t.AddTag(e.TagId)
        }
        static AddTagWithDuration(t, e, i)
        {

            t = EntitySystem_1.EntitySystem.GetComponent(t, 187);
            !t?.Valid || !i || e <= 0 || t.AddTagWithReturnHandle([i.TagId], e)
        }
        static AddTagByName(t, e)
            {

                var i = EntitySystem_1.EntitySystem.GetComponent(t, 220);
                i?.Valid && void 0 !== (e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)) && (i.AddTag(e); i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t); t = StringUtils_1.StringUtils.Format("GmAddTag {

                        0
                    }
                    {

                        1
                    }
                    1 ",i.toString(),e.toString()),EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm,t))
                }
                static RemoveTag(t, e)
                {

                    t = EntitySystem_1.EntitySystem.GetComponent(t, 220);
                    t?.Valid && e && t.RemoveTag(e.TagId)
                }
                static RemoveTagByName(t, e)
                    {

                        var i = EntitySystem_1.EntitySystem.GetComponent(t, 220);
                        i?.Valid && void 0 !== (e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)) && (i.RemoveTag(e); i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t); t = StringUtils_1.StringUtils.Format("GmRemoveTag {

                                0
                            }
                            {

                                1
                            }
                            ",i.toString(),e.toString()),EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm,t))
                        }
                        static AddCue(t, e, i)
                        {

                            var r = EntitySystem_1.EntitySystem.GetComponent(e, 241);
                            r?.Valid && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t || e), r.AddCue(Number(i),
                            {

                                Instigator: t
                            }))
                        }
                        static RemoveCue(t, e)
                        {

                            t = EntitySystem_1.EntitySystem.GetComponent(t, 241);
                            t?.Valid && t.RemoveCue(Number(e))
                        }
                        static SetGameplayCueEffectForceRecycle(t, e)
                        {

                            var t = EntitySystem_1.EntitySystem.GetComponent(t, 23);
                            t?.Valid && (t = t.GetCueByCueId(Number(e))) instanceof GameplayCueEffect_1.GameplayCueEffect && (t.IsForceRecycle = !0)
                        }
                        static IsLogicAutonomousProxy(t)
                        {

                            return EntitySystem_1.EntitySystem.GetComponent(t, 3)?.IsAutonomousProxy ?? !1
                        }
                        static RemoveActiveGameplayEffect(t, e; i = -1)
                        {

                            t = EntitySystem_1.EntitySystem.GetComponent(t, 187);
                            return !!t?.Valid && 0 < t.RemoveBuffByHandle(e.Handle, i)
                        }
                        static RemoveBuffByTag(t, e)
                        {

                            t = EntitySystem_1.EntitySystem.GetComponent(t, 187);
                            t?.Valid && e && t.RemoveBuffByTag(e.TagId, "蓝图通过Tag移除Buff")
                        }
                        static AddPassiveSkill(t, e)
                        {

                            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 19, "废弃接口已无效")
                        }
                        static RemovePassiveSkill(t, e)
                        {

                            t = EntitySystem_1.EntitySystem.GetComponent(t, 28);
                            t?.Valid && t.ForgetPassiveSkill(Number(e))
                        }
                        static SetPassiveGaSkillId(t, e)
                        {}
                        static AddBuffForDebug(t, e, i)
                        {

                            var r;
                            t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t);
                            t && ((r = EntitySystem_1.EntitySystem.GetComponent(e, 225)) ? r.AddBuffForDebug(Number(i),
                            {

                                InstigatorId: t,
                                Reason: "AddBuffForDebug"
                            }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 19, "添加buff对象没有BuffComponent", ["TargetEntityId", e], ["BuffId", i]))
                        }
                        static SendCombatEventForDebug(t, e, i, r)
                            {

                                e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e);
                                void 0 !== e && (r = r ? "GmSendMainBattleStateToFsm" : "GmSendSubBattleStateToFsm"; t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t); r = StringUtils_1.StringUtils.Format("{

                                        0
                                    }
                                    {

                                        1
                                    }
                                    {

                                        2
                                    }
                                    {

                                        3
                                    }
                                    ",r,t.toString(),e.toString(),i?"
                                    1 ":"
                                    0 "),EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm,r))
                                }
                                static SendLevelEventForDebug(t, e)
                                {

                                    e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e);
                                    void 0 !== e && (t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t); t = StringUtils_1.StringUtils.Format("GmFsmSendFsmNotifyLevelPlayEvent {

                                            0
                                        }
                                        {

                                            1
                                        }
                                        ",t.toString(),e.toString()),EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm,t))
                                    }
                                    static GetSpecialBuffToSkillId(t, e)
                                    {

                                        return "" !== e ? e : (e = CharacterBuffIds_1.specialBuffToSkillIdMap.get(t)) ? e.toString() : ""
                                    }
                                    static TryGetSummonedEntitySkillInner(t, e, i)
                                    {

                                        return ((PhantomUtil_1.PhantomUtil.GetSummonedEntity(EntitySystem_1.EntitySystem.Get(t), i)?.Entity)?.GetComponent(45))?.GetSkill(e)
                                    }
                                    static TryGetSummonedEntitySkill(t, e)
                                    {

                                        let i = this.TryGetSummonedEntitySkillInner(t, e, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom);
                                        return i = (i = i || this.TryGetSummonedEntitySkillInner(t, e, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)) || this.TryGetSummonedEntitySkillInner(t, e, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantPhantomRole)
                                    }
                                    static AddBuffFromGA(i, r, n, a, o)
                                    {

                                        a = TsGameplayBlueprintFunctionLibrary.GetSpecialBuffToSkillId(Number(n), a);
                                        if ("" === a && -1 === CharacterBuffIds_1.specialIgnoreGaBuff.findIndex(t => t === Number(n))) Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 35, "AddBuffFromGA的SkillId为空", ["buffId", n]);
                                        else
                                        {

                                            var s = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(i);
                                            if (s)
                                            {

                                                var l = EntitySystem_1.EntitySystem.GetComponent(i, 44)?.GetSkill(Number(a));
                                                let t = l?.MNc;
                                                e = l?.AbilityClass?.GetName();
                                                t || (l = EntitySystem_1.EntitySystem.GetComponent(i, 0).GetSummonerId(); e = (0 < l ? (l = (ModelManager_1.ModelManager.CreatureModel.GetEntity(l)?.Entity)?.GetComponent(44); t = l?.GetSkill(Number(a))?.MNc, l?.GetSkill(Number(a))) : (l = TsGameplayBlueprintFunctionLibrary.TryGetSummonedEntitySkill(i, Number(a)); t = l?.MNc, l))?.AbilityClass?.GetName()), r instanceof TsBaseCharacter_1.default && ((i = r.CharacterActorComponent.Entity.CheckGetComponent(187)) ? i.AddBuff(Number(n),
                                                {

                                                    InstigatorId: s,
                                                    Reason: `技能${

a
}GA${

e
}的buff添加`,
                                                    PreMessageId: t,
                                                    OuterStackCount: o
                                                }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 19, "添加buff对象没有BuffComponent", ["Target";
r.GetName()], ["BuffId", n]))
                                            }
                                        }
                                    }
                                    static RemoveBuffById(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 225);
                                        t?.Valid && t.RemoveBuff(Number(e), i, "从蓝图移除Buff")
                                    }
                                    static GetBuffCountById(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.Get(t).GetComponent(225);
                                        return t?.Valid ? t.GetBuffTotalStackById(Number(e), i) : 0
                                    }
                                    static AddGameplayCueLocal(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 225);
                                        t?.Valid && (i = [Number(i)], t.AddGameplayCue(i, e, "蓝图AddGameplayCueLocal"))
                                    }
                                    static GetGeDebugString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetGeDebugStrings() ?? ""
                                    }
                                    static GetTagDebugStrings(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetTagDebugStrings() ?? ""
                                    }
                                    static GetBuffDebugStrings(t, e)
                                    {

                                        return TsGameplayBlueprintFunctionLibrary.GetBuffDebugStringsNoBlueprint(t, e)
                                    }
                                    static GetShieldDebugString(t; e = "")
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetShieldDebugString(e).trim() ?? ""
                                    }
                                    static GetPassiveSkillDebugString(t)
                                    {

                                        return ""
                                    }
                                    static GetShieldValue(t, e)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 82)?.GetShieldValue(e) ?? 0
                                    }
                                    static GetBuffDebugStringsNoBlueprint(t; e = "")
                                    {

                                        var i = EntitySystem_1.EntitySystem.GetComponent(t, 187);
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
                                        return (i?.GetDebugBuffString(e) ?? "未找到buff组件") + "\n" + t?.GetShieldDebugString()
                                    }
                                    static GetAttributeDebugString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetAttributeDebugStrings() ?? ""
                                    }
                                    static GetAllAttributeDebugStrings(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetAllAttributeDebugStrings() ?? ""
                                    }
                                    static GetServerBuffString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetServerBuffString()
                                    }
                                    static GetServerTagString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetServerTagString()
                                    }
                                    static GetServerAttributeString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetServerAttributeString()
                                    }
                                    static GetServerPartString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetServerPartString()
                                    }
                                    static GetServerHateString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetServerHateString()
                                    }
                                    static GetServerShieldString(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetServerShieldString()
                                    }
                                    static ServerDebugInfoRequest(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 24)?.ServerDebugInfoRequest()
                                    }
                                    static GetServerDebugInfoDirty(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.ServerDebugInfoDirty ?? !1
                                    }
                                    static SetServerDebugInfoDirty(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
                                        t && (t.ServerDebugInfoDirty = e)
                                    }
                                    static DebugResetBaseVal(t, e, i)
                                    {

                                        var r = EntitySystem_1.EntitySystem.GetComponent(t, 24);
                                        r = (r && r?.DebugResetBaseValue(e, i), ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t));
                                        t = StringUtils_1.StringUtils.Format("GmSetAttribute {

                                            0
                                        }
                                        {

                                            1
                                        }
                                        {

                                            2
                                        }
                                        ",r.toString(),e.toString(),i.toString());
                                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm, t)
                                    }
                                    static DebugResetFormationValue(t, e)
                                    {

                                        FormationAttributeController_1.FormationAttributeController.SetValue(t, e)
                                    }
                                    static Record(t, e)
                                    {

                                        return Info_1.Info.IsBuildDevelopmentOrDebug ? e ? (CharacterGasDebugComponent_1.CharacterGasDebugComponent.BeginRecord(), "") : CharacterGasDebugComponent_1.CharacterGasDebugComponent.EndRecord() : ""
                                    }
                                    static RefreshEntityListView(e)
                                    {

                                        var t;
                                        i = e.GetListItems();
                                        r = new Set;
                                        for (let t = i.Num() - 1; 0 <= t; t--)
                                        {

                                            var n = i.Get(t);
                                            a = Number(n.GetName().split(",")[0]);
                                            !Number.isNaN(a) || r.has(a) ? e.RemoveItem(n) : r.add(a)
                                        }
                                        for (const o of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) r.has(o.Id) || (t = (t = o?.Entity?.GetComponent(3)?.Actor?.GetName()) ? `${

o.constructor.name
}_${

o.Id
}[${

t
}]` : o.constructor.name + "_" + o.Id; t = new UE.Layer(e, o.Id + "," + t), e.AddItem(t))
                                    }
                                    static GetEntityActorName(t)
                                    {

                                        if (t) return t.GetComponent(225) && t.GetComponent(44) && t.GetComponent(1) ? t.GetComponent(1)?.Owner?.GetName() : Info_1.Info.IsPlayInEditor && t?.GetComponent(225)?.IsTeamBuffComponent() ? "PlayerEntity" : void 0
                                    }
                                    static RefreshEntityComboBox(e)
                                    {

                                        var t;
                                        i = e.GetOptionCount();
                                        r = new Set;
                                        for (let t = i - 1; 0 <= t; t--)
                                        {

                                            var n = e.GetOptionAtIndex(t);
                                            a = /^(?<actorName>.+?)_(?<handleId>\d+)$/.exec(n);
                                            o = Number(a?.groups?.handleId ?? 0);
                                            a = a?.groups?.actorName;
                                            s = EntitySystem_1.EntitySystem.Get(o);
                                            0 === o || r.has(o) || !s || a !== TsGameplayBlueprintFunctionLibrary.GetEntityActorName(s) ? e.RemoveOption(n) : r.add(o)
                                        }
                                        for (const l of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) r.has(l?.Id) || (t = l?.Entity, (t = TsGameplayBlueprintFunctionLibrary.GetEntityActorName(t)) && e.AddOption(t + "_" + l.Id))
                                    }
                                    static SetEntityComboBox(t, e)
                                    {

                                        var i = EntitySystem_1.EntitySystem.Get(e);
                                        r = TsGameplayBlueprintFunctionLibrary.GetEntityActorName(i);
                                        n = t.GetSelectedOption();
                                        i && r ? Number(/_(?<entityId>\d+)$/.exec(n)?.groups.entityId ?? -1) !== e && (t.FindOptionIndex(i = r + "_" + e) < 0 && t.AddOption(i); t.SetSelectedOption(i)) : n && t.ClearSelection()
                                    }
                                    static SetDebugEntityId(t)
                                    {

                                        CombatDebugController_1.CombatDebugController.DebugEntityId = CombatDebugController_1.CombatDebugController.DebugEntityId === t ? 0 : t
                                    }
                                    static GetDebugEntityId()
                                    {

                                        return CombatDebugController_1.CombatDebugController.DebugEntityId ?? 0
                                    }
                                    static RefreshBuffListView(t, e; i = "")
                                    {

                                        var r = [...i.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
                                        n = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(225);
                                        if (n)
                                        {

                                            var a, o;
                                            s = e.GetListItems();
                                            l = new Set;
                                            for (let t = s.Num() - 1; 0 <= t; t--)
                                            {

                                                var y = s.Get(t);
                                                const c = n.GetBuffByHandle(Number(y.GetName().split(",")[1]));
                                                void 0 === c || l.has(c.Handle) || 0 < r.length && !r.some(t => String(c.Id).startsWith(t)) ? e.RemoveItem(y) : l.add(c.Handle)
                                            }
                                            for (const u of n.GetAllBuffs()) l.has(u.Handle) || 0 < r.length && !r.some(t => String(u.Id).startsWith(t)) || (a = new UE.Layer(e, t + "," + u.Handle), e.AddItem(a));
                                            if ((0, RegisterComponent_1.isComponentInstance)(n, 205) && n.GetFormationBuffComp())
                                                for (const _ of n.GetFormationBuffComp().GetAllBuffs()) l.has(_.Handle) || 0 < r.length && !r.some(t => String(_.Id).startsWith(t)) || (o = new UE.Layer(e, t + "," + _.Handle), e.AddItem(o))
                                        }
                                        else e.ClearListItems()
                                    }
                                    static GetDebugBuff(t, e)
                                    {

                                        var t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(225);
                                        i = t?.GetBuffByHandle(e);
                                        return i || (!i && (0, RegisterComponent_1.isComponentInstance)(t, 205) ? t.GetFormationBuffComp().GetBuffByHandle(e) : void 0)
                                    }
                                    static GetBuffIdByHandle(t, e)
                                    {

                                        t = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        return BigInt(t?.Id ?? 0) ?? -1n
                                    }
                                    static GetBuffServerIdByHandle(t, e)
                                    {

                                        return TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e)?.ServerId ?? -1
                                    }
                                    static GetBuffDescByHandle(t, e)
                                    {

                                        t = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        e = t?.Config?.Desc ?? "Invalid";
                                        return (0, RegisterComponent_1.isComponentInstance)(t?.GetOwnerBuffComponent(), 214) ? `【编队buff】
` + e : e
                                    }
                                    static GetBuffActivateByHandle(t, e)
                                    {

                                        return TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e)?.IsActive() ?? !1
                                    }
                                    static GetBuffInstigatorStringByHandle(t, e)
                                    {

                                        return TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e)?.GetInstigatorActorComponent()?.Actor.GetName() ?? "Invalid"
                                    }
                                    static GetBuffPeriodStringByHandle(t, e)
                                    {

                                        t = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        return void 0 !== t && 0 < t.Period ? t.GetRemainPeriod().toFixed(1) + "/" + t.Period.toFixed(1) : "无"
                                    }
                                    static GetBuffDurationStringByHandle(t, e)
                                    {

                                        t = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        return void 0 !== t && 0 < t.Duration ? t.GetRemainDuration().toFixed(1) + "/" + t.Duration.toFixed(1) : "无限"
                                    }
                                    static GetBuffDurationProgress(t, e)
                                    {

                                        t = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        return void 0 !== t && 0 < t.Duration ? t.GetRemainDuration() / t.Duration : 1
                                    }
                                    static GetBuffLivingStatusStringByHandle(t, e)
                                    {

                                        t = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        return t?.IsValid() ? t.IsActive() ? "激活" : "失效" : "销毁"
                                    }
                                    static GetBuffLevelStringByHandle(t, e)
                                    {

                                        return "" + (TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e)?.Level ?? "Invalid")
                                    }
                                    static GetBuffStackStringByHandle(t, e)
                                    {

                                        return "" + (TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e)?.StackCount ?? "Invalid")
                                    }
                                    static GetBuffDebugStringByHandle(t, e)
                                    {

                                        let n = "";
                                        const a = TsGameplayBlueprintFunctionLibrary.GetDebugBuff(t, e);
                                        var i = a?.GetOwnerBuffComponent();
                                        if (!a || !i) return n;
                                        a.Config.GrantedTags?.forEach(t =>
                                        {

                                            n += `附加标签 ${

GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)
}
`
                                        });
                                        for (const o of i.BuffEffectManager?.GetEffectsByHandle(a.Handle) ?? []) n += `持续效果 ${

""
}(cd:${

(i.GetBuffEffectCd(o.BuffId,o.Index)/CommonDefine_1.MILLIONSECOND_PER_SECOND).toFixed(1)
}s)
`;
                                        for (const s of a.Config.EffectInfos)
                                        {

                                            var r = s.ExecutionEffect;
                                            ExtraEffectBaseTypes_1.periodExecutionIds.has(s.ExtraEffectId) && r && (n += "周期效果 \n")
                                        }
                                        return a.Config.Modifiers?.forEach(t =>
                                        {

                                            var e = AbilityUtils_1.AbilityUtils.GetLevelValue(t.Value1 ?? [], a.Level, 0);
                                            i = AbilityUtils_1.AbilityUtils.GetLevelValue(t.Value2 ?? [], a.Level, 0);
                                            r = void 0;
                                            switch (t.CalculationPolicy[0])
                                            {

                                                case 0:
                                                    n += `属性${

r
}增加${

t.Value1
}
`;
                                                    break;
                                                case 1:
                                                    n += `属性${

r
}增加${

(e*CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND*100).toFixed(1)
}%
`;
                                                    break;
                                                case 2:
                                                case 4:
                                                    n += `属性${

r
}${

2===t.CalculationPolicy[0]?"增加":"覆盖为"
}${

1===t.CalculationPolicy[2]?"施加者":"持有者"
}${

Protocol_1.Aki.Protocol.Vks[t.CalculationPolicy[1]]
}${

["基础值","当前值","附加值"][t.CalculationPolicy[3]]
}的${

(.01*e).toFixed(1)
}%+` + i + (t.CalculationPolicy[4] ? "(快照)" : ""), t.CalculationPolicy[5] && (n += "，下限" + t.CalculationPolicy[5]), t.CalculationPolicy[6] && (n += "，比例" + t.CalculationPolicy[6]), t.CalculationPolicy[7] && (n += "，上限" + t.CalculationPolicy[7]), n += "\n";
                                                    break;
                                                case 9:
                                                    n += `属性${

r
}以${

Protocol_1.Aki.Protocol.Vks[t.CalculationPolicy[1]]
}${

["基础值","当前值","附加值"][t.CalculationPolicy[3]]
}的${

(e*CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND*100).toFixed(1)
}%为万分比增加/减少
`;
                                                    break;
                                                case 3:
                                                    n += `属性${

r
}覆盖为${

t.Value1
}
`;
                                                    break;
                                                default:
                                                    n += "修改属性" + r
                                            }
                                        }), n.trimEnd()
                                    }
                                    static SetDistance(t, e)
                                    {

                                        CharacterGasDebugComponent_1.CharacterGasDebugComponent.SetDistanceMax(e)
                                    }
                                    static GetAllMovementHistory(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 24)?.GetAllMovementHistory()
                                    }
                                    static ResetBaseValueLocal(t, e, i)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 24)?.DebugResetBaseValue(e, i)
                                    }
                                    static GetAttributeCurrentValue(t, e)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 185)?.GetCurrentValue(e)
                                    }
                                    static GetAttributeBaseValue(t, e)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 185)?.GetBaseValue(e)
                                    }
                                    static SetRageModeId(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.SetRageModeId(e)
                                    }
                                    static SetHardnessModeId(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.SetHardnessModeId(e)
                                    }
                                    static OnHit(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 68);
                                        e = BulletTypes_1.HitInformation.FromUeHitInformation(e);
                                        t?.OnHit(e, void 0, !1, !1, void 0, void 0)
                                    }
                                    static SetBeHitIgnoreRotate(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.SetBeHitIgnoreRotate(e)
                                    }
                                    static CheckHasPart(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 76)?.IsMultiPart ?? !1
                                    }
                                    static GetPartRemainedLife(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 76);
                                        return t?.IsMultiPart ? t.GetPartByTag(e).RemainedLife() : -1
                                    }
                                    static ResetPartLife(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 76);
                                        t?.IsMultiPart && t.GetPartByTag(e).ResetLife()
                                    }
                                    static ActiveStiff(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.ActiveStiff(1)
                                    }
                                    static DeActiveStiff(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.DeActiveStiff("蓝图退出硬直")
                                    }
                                    static GetAcceptedNewBeHitAndReset(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.GetAcceptedNewBeHitAndReset() ?? !1
                                    }
                                    static GetEnterFkAndReset(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.GetEnterFkAndReset() ?? !1
                                    }
                                    static IsStiff(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.IsStiff() ?? !1
                                    }
                                    static GetRageModeId(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.RageModeId
                                    }
                                    static GetHardnessModeId(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.HardnessModeId
                                    }
                                    static GetBeHitBone(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 68);
                                        return t?.BeHitBones && 0 < t?.BeHitBones?.length ? t.BeHitBones[0] : FNameUtil_1.FNameUtil.EMPTY
                                    }
                                    static GetToughDecreaseValue(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.ToughDecreaseValue
                                    }
                                    static GetCounterAttackInfoInternal(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.CounterAttackInfoInternal
                                    }
                                    static GetVisionCounterAttackInfoInternal(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.VisionCounterAttackInfoInternal
                                    }
                                    static GetBeHitTime(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.BeHitTime
                                    }
                                    static GetBeHitAnim(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 68);
                                        return t ? t.BeHitAnim : 0
                                    }
                                    static GetEnterFk(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.EnterFk ?? !1
                                    }
                                    static GetBeHitDirect(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.BeHitDirect.ToUeVector()
                                    }
                                    static GetBeHitLocation(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.BeHitLocation.ToUeVector()
                                    }
                                    static AddCheckBuffList(t, e)
                                    {}
                                    static ClearCheckBuffList(t)
                                    {}
                                    static CounterAttackEnd(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.CounterAttackEnd()
                                    }
                                    static VisionCounterAttackEnd(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.VisionCounterAttackEnd()
                                    }
                                    static SetCounterAttackEndTime(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 68)?.SetCounterAttackEndTime(e)
                                    }
                                    static IsTriggerCounterAttack(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 68)?.IsTriggerCounterAttack ?? !1
                                    }
                                    static ResetTarget(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 36)?.ResetTarget()
                                    }
                                    static SetShowTarget(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 36);
                                        t?.Valid && (e ? (e = ActorUtils_1.ActorUtils.GetEntityByActor(e)?.Entity; t.SetShowTarget(new EntityHandle_1.EntityHandle(e))) : t.SetShowTarget(void 0))
                                    }
                                    static ExitLockDirection(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 36);
                                        t?.Valid && t.ExitLockDirection()
                                    }
                                    static EnterLockDirection(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 36);
                                        t?.Valid && t.EnterLockDirection()
                                    }
                                    static GetCurrentTarget(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 36);
                                        if (t?.Valid) return t.GetCurrentTarget()?.Entity?.GetComponent(1)?.Owner
                                    }
                                    static SetLockOnDebugLine(t, e)
                                    {

                                        LockOnDebug_1.LockOnDebug.IsShowDebugLine = e
                                    }
                                    static ManipulateValid(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 72)?.Valid ?? !1
                                    }
                                    static ManipulateGetDrawTarget(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        if (t?.Valid) return t.GetDrawTarget()
                                    }
                                    static ManipulateGetCastTarget(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        if (t?.Valid) return t.GetCastTarget()
                                    }
                                    static ManipulateGetDrawTargetChantTime(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return t?.Valid ? t.GetDrawTargetChantTime() : 0
                                    }
                                    static ManipulateChant(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return !!t?.Valid && t.Chant(e)
                                    }
                                    static ManipulateDraw(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return !!t?.Valid && t.Draw()
                                    }
                                    static ManipulateCast(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return !!t?.Valid && t.Precast(e)
                                    }
                                    static ManipulateReset(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        t?.Valid && t.Reset()
                                    }
                                    static ManipulateChangeToProjectileState(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return !!t?.Valid && t.ChangeToProjectileState()
                                    }
                                    static ManipulateChangeToNormalState(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return !!t?.Valid && t.ChangeToNormalState()
                                    }
                                    static GetHoldingActor(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        if (t?.Valid) return t.GetHoldingActor()
                                    }
                                    static SetDebugDraw(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        t?.Valid && (t.DebugDrawSphereAndArrow = e)
                                    }
                                    static ExtraAction(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        t?.Valid && t.ExtraAction()
                                    }
                                    static SetQtePosition(t, e, i, r, n, a, o; s = 0)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 108)?.SetQtePosition(
                                        {

                                            Rotate: e,
                                            Length: i,
                                            Height: r,
                                            ReferenceTarget: n,
                                            QteType: s
                                        })
                                    }
                                    static GetGoBattleActor(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 108)?.GoBattleActor
                                    }
                                    static GetDtSkillInfo(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        if (t?.Valid) return t.DtSkillInfo
                                    }
                                    static GetDtSkillInfoMapForDebug(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        if (t?.Valid)
                                        {

                                            const i = UE.NewMap(UE.BuiltinInt, UE.DataTable);
                                            return t.DtSkillInfoMapForDebug.forEach((t, e) =>
                                            {

                                                i.Add(e, t)
                                            }), i
                                        }
                                    }
                                    static GetLastActivateSkillTime(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        return t?.Valid ? t.LastActivateSkillTime : 0
                                    }
                                    static SetLastActivateSkillTime(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        t?.Valid && t.SetLastActivateSkillTime(e)
                                    }
                                    static GetSkillElevationAngle(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        return t?.Valid ? t.SkillElevationAngle : 0
                                    }
                                    static SetSkillElevationAngle(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        t?.Valid && t.SetSkillElevationAngle(e)
                                    }
                                    static CurrentSkillId(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.CurrentSkill?.SkillId.toString() : ""
                                    }
                                    static CurrentPriority(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.CurrentPriority : 0
                                    }
                                    static SetCurrentPriority(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.SetCurrentPriority(e)
                                    }
                                    static HasAbility(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return !!t?.Valid && t.HasAbility(Number(e))
                                    }
                                    static GetSkillInfo(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        if (t?.Valid) return t.GetSkillInfo(Number(e))
                                    }
                                    static SetSkillPriority(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.SetSkillPriority(Number(e), i)
                                    }
                                    static EndSkill(t, e, i, r)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.EndSkill(Number(e), "TsGameplayBlueprintFunctionLibrary.EndSkill")
                                    }
                                    static BeginSkill(t, e, i, r, n)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return !!t?.Valid && t.BeginSkill(Number(e.toString()),
                                        {

                                            Target: r,
                                            SocketName: n.toString(),
                                            Reason: "TsGameplayBlueprintFunctionLibrary.BeginSkill"
                                        })
                                    }
                                    static BeginSkillAsync(e, i, t, r, n)
                                    {

                                        var a = EntitySystem_1.EntitySystem.GetComponent(e, 44);
                                        a?.Valid && a.BeginSkillAsync(Number(i.toString()),
                                        {

                                            Target: t,
                                            SocketName: r.toString(),
                                            Reason: "TsGameplayBlueprintFunctionLibrary.BeginSkillAsync"
                                        }).then(t =>
                                        {

                                            n?.Callback ? n.Callback.Broadcast(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 28, "BeginSkillAsync eventBinder 无效，无法广播结果", ["entityId", e], ["skillId", i.toString()])
                                        }).catch(t =>
                                        {

                                            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 28, "BeginSkillAsync 异常", ["entityId", e], ["skillId", i.toString()], ["error", String(t)])
                                        })
                                    }
                                    static SkillBehaviorBegin(t, e, i)
                                    {

                                        var t = EntitySystem_1.EntitySystem.Get(t);
                                        r = t?.GetComponent(44);
                                        e = r?.GetSkill(e.SkillId);
                                        t && r?.Valid && e && (t = {

                                            Entity: t,
                                            SkillComponent: r,
                                            Skill: e
                                        }, SkillBehaviorAction_1.SkillBehaviorAction.Begin(i, t))
                                    }
                                    static GetLocationByAction(t, e, i)
                                    {

                                        var t = EntitySystem_1.EntitySystem.Get(t);
                                        r = t?.GetComponent(44);
                                        e = r?.GetSkill(e.SkillId);
                                        return t && r?.Valid && e ? (t = {

                                            Entity: t,
                                            SkillComponent: r,
                                            Skill: e
                                        }, SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(i, t)) : Vector_1.Vector.ZeroVectorDouble
                                    }
                                    static GetRotationByAction(t, e, i)
                                    {

                                        var t = EntitySystem_1.EntitySystem.Get(t);
                                        r = t?.GetComponent(44);
                                        e = r?.GetSkill(e.SkillId);
                                        return t && r?.Valid && e ? (t = {

                                            Entity: t,
                                            SkillComponent: r,
                                            Skill: e
                                        }, SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(i, t)) : Rotator_1.Rotator.ZeroRotator
                                    }
                                    static SkillBehaviorSatisfy(t, e, i)
                                    {

                                        var t = EntitySystem_1.EntitySystem.Get(t);
                                        r = t?.GetComponent(44);
                                        e = r?.GetSkill(e.SkillId);
                                        return !!(t && r?.Valid && e) && (t = {

                                            Entity: t,
                                            SkillComponent: r,
                                            Skill: e
                                        }, SkillBehaviorCondition_1.SkillBehaviorCondition.Satisfy(i, t))
                                    }
                                    static GetSkillTarget(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        if (t?.SkillTarget?.Valid) return t.SkillTarget.Entity?.GetComponent(1)?.Owner
                                    }
                                    static SetSkillTarget(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && (t.SkillTarget = void 0, e) && (e = ActorUtils_1.ActorUtils.GetEntityByActor(e)?.Entity) && (t.SkillTarget = new EntityHandle_1.EntityHandle(e))
                                    }
                                    static LockOnTargetAndSetShow(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.LockOnTargetAndSetShow(e)
                                    }
                                    static IsHasInputDir(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        return !!t?.Valid && t.IsHasInputDir()
                                    }
                                    static GetSkillIdWithGroupId(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.GetSkillIdWithGroupId(e)?.toString() : ""
                                    }
                                    static GetSkillAcceptInput(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return !!t?.Valid && t.SkillAcceptInput
                                    }
                                    static SetSkillAcceptInput(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.SetSkillAcceptInput(e)
                                    }
                                    static SetCommonSkillCanBeInterrupt(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && (t.IsMainSkillReadyEnd = e)
                                    }
                                    static GetCommonSkillCanBeInterrupt(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return !!t?.Valid && t.IsMainSkillReadyEnd
                                    }
                                    static OnActivateAbility(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.OnActivateAbility(e, i) : -1
                                    }
                                    static OnEndAbility(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.OnEndAbility(e, i)
                                    }
                                    static GetPriority(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.GetPriority(Number(e)) : -1
                                    }
                                    static GetActivePriority(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.GetActivePriority(Number(e)) : -1
                                    }
                                    static GetSkillMontageInstance(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        if (t?.Valid) return t.GetSkillMontageInstance(Number(e), i)
                                    }
                                    static GetSkillNeedPlayMontageIndex(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.GetSkillNeedPlayMontageIndex(Number(e)) : Skill_1.MONTAGE_INVALID_INDEX
                                    }
                                    static CreateSpecifiedTagPlayMontageAndWaitAbilityTask(t, e, i, r, n, a, o; s = 0)
                                    {

                                        var l;
                                        y = (0, puerts_1.$ref)(new UE.TsBaseCharacter_C);
                                        y = (t.获取施法者(y), (0, puerts_1.$unref)(y));
                                        c = y.EntityId;
                                        e ? (e = new UE.GameplayTagContainer, (l = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName("行为状态.动作状态.受击")) && (e.GameplayTags.Add(l); l = (0, puerts_1.$ref)(!1), t.是否拥有任意标签(y, e, l), (0, puerts_1.$unref)(l))) : (TsGameplayBlueprintFunctionLibrary.ExitHitState(c), (y = t.GetOwningActorFromActorInfo())?.IsValid() && y.IsA(UE.TsBaseCharacter_C.StaticClass()) && (e = y; l = (0, puerts_1.$ref)(""), t.获取当前GA的技能数据名(l); c = (0, puerts_1.$unref)(l); y = (0, puerts_1.$ref)(1), t.获取当前技能攻速(y); l = (0, puerts_1.$unref)(y), TsGameplayBlueprintFunctionLibrary.PlaySkillMontage2Server(e.EntityId, c, r, l, n.toString(), a); y = (0, puerts_1.$ref)(new UE.AnimMontage), t.获取技能动画(r, y)))
                                    }
                                    static SetSkillRotateLocation(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && (e = Vector_1.Vector.Create(e); t.SetRotateTarget(e, 1))
                                    }
                                    static SetSkillRotateDirect(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && (e = Vector_1.Vector.Create(e); t.SetRotateTarget(e, 2))
                                    }
                                    static CallAnimBreakPoint(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.CallAnimBreakPoint()
                                    }
                                    static RollingGround(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        t?.Valid && t.RollingGrounded()
                                    }
                                    static ActivateAbilityVision(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 48);
                                        return !!t?.Valid && t.ActivateAbilityVision(e)
                                    }
                                    static EndAbilityVision(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 48);
                                        return !!t?.Valid && t.EndAbilityVision(e)
                                    }
                                    static ActivateAbilityVisionPlayAudio(t, e)
                                    {

                                        var i = EntitySystem_1.EntitySystem.GetComponent(t, 3);
                                        if (i?.Valid) switch (e)
                                        {

                                            case 1:
                                                RoleAudioController_1.RoleAudioController.PlayRoleAudio(i.Entity, 2001);
                                                break;
                                            case 0:
                                                RoleAudioController_1.RoleAudioController.PlayRoleAudio(i.Entity, 2002)
                                        }
                                    }
                                    static GetVisionIdList(t)
                                    {

                                        var e = UE.NewArray(UE.BuiltinInt);
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 48);
                                        return t?.Valid && (t = t.GetVisionId()) && e.Add(t), e
                                    }
                                    static ExitMultiSkillStateOfMorphVision(t)
                                    {

                                        (PhantomUtil_1.PhantomUtil.GetSummonedEntityByOwnerId(t, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity.GetComponent(47))?.ExitMultiSkillState()
                                    }
                                    static SetKeepMultiSkillState(t, e, i)
                                    {

                                        (PhantomUtil_1.PhantomUtil.GetSummonedEntityByOwnerId(t, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity.GetComponent(47))?.SetKeepMultiSkillState(e, i)
                                    }
                                    static SetEnableAttackInputActionOfMorphVision(t, e)
                                    {

                                        (PhantomUtil_1.PhantomUtil.GetSummonedEntityByOwnerId(t, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity.GetComponent(47))?.SetEnableAttackInputAction(e)
                                    }
                                    static GetVisionLevelList(t)
                                    {

                                        return UE.NewArray(UE.BuiltinInt)
                                    }
                                    static GetVisionSkillId(t, e, i)
                                    {

                                        return PhantomUtil_1.PhantomUtil.GetEntityVisionSkillId(t, e)
                                    }
                                    static InterruptSkill(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.EndSkill(Number(e), "TsGameplayBlueprintFunctionLibrary.InterruptSkill")
                                    }
                                    static DeleteSkills(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.StopAllSkills("TsGameplayBlueprintFunctionLibrary.DeleteSkills")
                                    }
                                    static GetCurrentMontageCorrespondingSkillId(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.GetCurrentMontageCorrespondingSkillId()?.toString() : ""
                                    }
                                    static SetSocketName(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && (t.SkillTargetSocket = e)
                                    }
                                    static GetSocketName(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.SkillTargetSocket : ""
                                    }
                                    static GetPointTransform(t, e)
                                    {

                                        var t = EntitySystem_1.EntitySystem.GetComponent(t, 1);
                                        if (t?.Valid) return e = FNameUtil_1.FNameUtil.GetDynamicFName(e), (t = t.SkeletalMesh)?.DoesSocketExist(e) ? t.D_GetSocketTransform(e, 0) : void 0
                                    }
                                    static PlaySkillMontage2Server(t, e, i, r, n, a)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.PlaySkillMontage2Server(Number(e), i, r, n, a)
                                    }
                                    static EndSkillMontage(t, e, i)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.EndSkillMontage(Number(e), i)
                                    }
                                    static BeginAddMoveByInputDirect(t, e, i, r, n)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 286)?.SpecialSkill;
                                        t && t.BeginAddMoveByInputDirect?.(e, i, r, n)
                                    }
                                    static BeginAbsoluteTimeStop(t, e; i = !0)
                                    {

                                        SkillUtils_1.SkillUtils.BeginAbsoluteTimeStop(t, e, i)
                                    }
                                    static EndAbsoluteTimeStop(t)
                                    {

                                        SkillUtils_1.SkillUtils.EndAbsoluteTimeStop(t)
                                    }
                                    static BeginTimeStopRequest(t, e)
                                    {

                                        SkillUtils_1.SkillUtils.BeginTimeStopRequest(t, e)
                                    }
                                    static EndTimeStopRequest(t)
                                    {

                                        SkillUtils_1.SkillUtils.EndTimeStopRequest(t)
                                    }
                                    static EndAddMoveByInputDirect(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 286)?.SpecialSkill;
                                        t && t.EndAddMoveByInputDirect?.()
                                    }
                                    static CanActivateFixHook(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && t.CanActivateFixHook()
                                    }
                                    static FixHookTargetLocation(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        if (t?.Valid) return t.GetCurrentTargetLocation().ToUeVector()
                                    }
                                    static FixHookTargetPathways(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        if (t?.Valid)
                                        {

                                            var e = t.GetCurrentPathways();
                                            if (e)
                                            {

                                                var i = UE.NewArray(UE.VectorDouble);
                                                if (0 < e.length)
                                                    for (const r of e) i.Add(r[0].ToUeVector()), i.Add(r[1].ToUeVector());
                                                else i.Add(t.ActorComp.ActorLocationProxy.ToUeVector()), i.Add(t.GetCurrentTargetLocation().ToUeVector());
                                                return i
                                            }
                                        }
                                    }
                                    static FixHookTargetEnterPortalCapture(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        if (t?.Valid) return t.GetCurrentTargetEnterPortalCapture()
                                    }
                                    static FixHookTargetActor(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        if (t?.Valid) return t.GetCurrentTargetActor()
                                    }
                                    static FixHookTargetIsSuiGuangType(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && t.GetTargetIsSuiGuangType()
                                    }
                                    static GetHookTargetType(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return t?.Valid ? t.GetTargetType() : 0
                                    }
                                    static FixHookTargetForward(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        if (t?.Valid) return t.GetCurrentTargetForward()
                                    }
                                    static NextFixHookTargetLocation(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        if (t?.Valid) return t.GetNextTargetLocation()
                                    }
                                    static FixHookTargetInheritSpeed(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && t.GetInheritSpeed()
                                    }
                                    static FixHookTargetIsClimb(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && t.GetIsClimb()
                                    }
                                    static SetIsHookEndByInterrupt(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        t?.Valid && t.SetIsHookEndByInterrupt(e)
                                    }
                                    static FixHookIsSummitPoint(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && (t.GetCurrentTarget()?.IsSummitPoint ?? !1)
                                    }
                                    static FixHookIsNormalPoint(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && (t.GetCurrentTarget()?.IsNormalHookPoint ?? !1)
                                    }
                                    static GetHookOverrideSpeed(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return t?.Valid ? t.GetCurrentTarget()?.HookOverrideSpeed ?? -1 : -1
                                    }
                                    static FixHookIsGravityPoint(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && (t.GetCurrentTarget()?.IsGravityHookPoint ?? !1)
                                    }
                                    static FixHookTargetEntityId(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 59)?.InteractingTarget?.Entity;
                                        if (t) return t.Id
                                    }
                                    static SlashHookPointHasLookAtConfig(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && void 0 !== t.GetCurrentTarget()?.GetSlashHookCharacterLookAtPoint()
                                    }
                                    static SlashHookPointCharacterLookAtPoint(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return t?.Valid ? (t.GetCurrentTarget()?.GetSlashHookCharacterLookAtPoint() ?? Vector_1.Vector.ZeroVectorProxy).ToUeVector() : Vector_1.Vector.ZeroVectorDouble
                                    }
                                    static SlashHookPointIsTakeOverCamera(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t?.Valid && (t.GetCurrentTarget()?.GetLevelPlayTakeOverCamera() ?? !1)
                                    }
                                    static SlashHookPointSafePointLoc(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 109)?.GetCurrentTarget()?.GetSafePointLocation().ToUeVector() ?? Vector_1.Vector.ZeroVectorDouble
                                    }
                                    static SlashHookPointSafePointRot(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 109)?.GetCurrentTarget()?.GetSafePointRotation().ToUeRotator() ?? Rotator_1.Rotator.ZeroRotator
                                    }
                                    static StartChargeSlash(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 92);
                                        t?.Valid && ControllerHolder_1.ControllerHolder.ChargeSlashGameplayController.StartChargeSlash(t)
                                    }
                                    static StopChargeSlash(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 92);
                                        t?.Valid && ControllerHolder_1.ControllerHolder.ChargeSlashGameplayController.StopChargeSlash(t)
                                    }
                                    static IsSlashGameplayIsSuccess()
                                    {

                                        return ControllerHolder_1.ControllerHolder.SlashGameplayController.CheckGroups()
                                    }
                                    static GetGravityHookLockInfo(t)
                                    {

                                        return GravityHookController_1.GravityHookController.GetGravityHookLockInfo(t)
                                    }
                                    static ChangeGravityByHook(t, e, i, r, n)
                                    {

                                        GravityHookController_1.GravityHookController.ChangeGravity(t, e, i, r, n)
                                    }
                                    static SetIgnoreSocketName(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.SetIgnoreSocketName(FNameUtil_1.FNameUtil.GetDynamicFName(e))
                                    }
                                    static DeleteIgnoreSocketName(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.DeleteIgnoreSocketName(FNameUtil_1.FNameUtil.GetDynamicFName(e))
                                    }
                                    static GetToTargetSocketDistance(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        return t?.Valid ? t.GetTargetDistance() : -1
                                    }
                                    static SetPredictProjectileInfo(t, e, i, r, n)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 85);
                                        t?.Valid && t.SetPredictProjectileInfo(e, i, r, n)
                                    }
                                    static SetVisible(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 85);
                                        t?.Valid && t.SetVisible(e)
                                    }
                                    static GetCharUnifiedMoveState(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 113)?.MoveState
                                    }
                                    static GetCharUnifiedPositionState(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 113)?.PositionState
                                    }
                                    static ExitHitState(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.ExitHitState()
                                    }
                                    static SetDirectionState(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 113)?.SetDirectionState(e)
                                    }
                                    static GetDirectionState(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 113)?.DirectionState
                                    }
                                    static GetIsInGame(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 113)?.IsInGame ?? !1
                                    }
                                    static SprintPress(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.SprintPress()
                                    }
                                    static SprintRelease(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.SprintRelease()
                                    }
                                    static StandPress(t)
                                    {

                                        var e = EntitySystem_1.EntitySystem.GetComponent(t, 113);
                                        e && e.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && EntitySystem_1.EntitySystem.GetComponent(t, 3)?.CreatureData.IsRole() && e.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Stand)
                                    }
                                    static SwingPress(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.SwingPress()
                                    }
                                    static SwingRelease(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.SwingRelease()
                                    }
                                    static CustomSetWalkOrRun(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.CustomSetWalkOrRun(e)
                                    }
                                    static EnterAimStatus(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.EnterAimStatus(e)
                                    }
                                    static ExitAimStatus(t)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 188)?.ExitAimStatus()
                                    }
                                    static EnableEntity(t, e)
                                    {}
                                    static UpdateAnimInfoHit(t, e)
                                    {

                                        var i, r;
                                        n = EntitySystem_1.EntitySystem.GetComponent(t, 190);
                                        n?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 68)) && (e = e; n = n.AnimLogicParamsSetter; i = t.GetAcceptedNewBeHitAndReset(), n.AcceptedNewBeHit !== i && (n.AcceptedNewBeHit = i; e.AcceptedNewBeHitRef = i); r = t.BeHitAnim, n.BeHitAnim !== r && (n.BeHitAnim = r; e.BeHitAnimRef = r); i = t.GetEnterFkAndReset(), n.EnterFk !== i && (n.EnterFk = i; e.EnterFkRef = i); i = t.GetDoubleHitInAir(), n.DoubleHitInAir !== i) && (n.DoubleHitInAir = i; e.DoubleHitInAirRef = i)
                                    }
                                    static UpdateAnimInfoFk(e, i)
                                    {

                                        var r = EntitySystem_1.EntitySystem.GetComponent(e, 190);
                                        if (r?.Valid)
                                        {

                                            e = EntitySystem_1.EntitySystem.GetComponent(e, 68);
                                            if (e)
                                            {

                                                r = r.AnimLogicParamsSetter;
                                                let t = e.BeHitDirect;
                                                r.BeHitDirect.Equals(t) || (r.BeHitDirect.DeepCopy(t); i.BeHitDirectRef = t.ToUeVectorOld());
                                                t = e.BeHitLocation, r.BeHitLocation.Equals(t) || (r.BeHitLocation.DeepCopy(t); i.BeHitLocationRef = t.ToUeVectorOld())
                                            }
                                        }
                                    }
                                    static UpdateAnimInfoUnifiedState(t, e)
                                    {

                                        var i;
                                        r = EntitySystem_1.EntitySystem.GetComponent(t, 190);
                                        r?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 113)) && (e = e; r = r.AnimLogicParamsSetter; i = t.MoveState, r.CharMoveState !== i && (r.CharMoveState = i; e.CharMoveStateRef = i); i = t.PositionState, r.CharPositionState !== i && (r.CharPositionState = i; e.CharPositionStateRef = i); i = t.DirectionState, r.CharCameraState !== i) && (r.CharCameraState = i; e.CharCameraStateRef = i)
                                    }
                                    static UpdateAnimInfoUnifiedStateRoleNpc(t, e)
                                    {

                                        var i = EntitySystem_1.EntitySystem.GetComponent(t, 190);
                                        i?.Valid && (t = EntitySystem_1.EntitySystem.GetComponent(t, 113)) && (e = e; i = i.AnimLogicParamsSetter; t = t.MoveState, i.CharMoveState !== t) && (i.CharMoveState = t; e.CharMoveStateRef = t)
                                    }
                                    static GetIsCharRotateWithCameraWhenManipulate(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 72);
                                        return !!t?.Valid && t.GetIsCharRotateWithCameraWhenManipulate()
                                    }
                                    static GetIsUseCatapultUpAnim(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 31);
                                        return !!t?.Valid && t.IsUseCatapultUpAnim
                                    }
                                    static GetNextMultiSkillId(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 223);
                                        return t?.Valid ? t.GetNextMultiSkillId(e) : 0
                                    }
                                    static GetNextMultiSkillIdNew(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 223);
                                        return t?.Valid ? t.GetNextMultiSkillId(e) : 0
                                    }
                                    static GetManipulateInteractTargetCanInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        return !t || t.CheckCurrentTargetCanInteract()
                                    }
                                    static GetHookInteractTargetCanInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !t || t.CheckNextTargetCanInteract()
                                    }
                                    static GetHookInteractTargetIsIgnorePlayerCollision(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        return !!t && t.GetNextTargetIsIgnorePlayerCollision()
                                    }
                                    static StartManipulateInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        return !!t && t.StartPullGiantInteract()
                                    }
                                    static EndManipulateInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        t && t.EndPullGiantInteract()
                                    }
                                    static StartStatueInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        return !!t && t.StartStatueInteract()
                                    }
                                    static EndStatueInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        t && t.EndStatueInteract()
                                    }
                                    static StartCustomInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        return !!t && t.StartCustomInteract()
                                    }
                                    static EndCustomInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        t && t.EndCustomInteract()
                                    }
                                    static QuantumDiffusionInteract(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        t && t.QuantumDiffusionInteract()
                                    }
                                    static GetManipulateInteractLocation(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 73);
                                        if (t) return t.GetTargetLocation().ToUeVector()
                                    }
                                    static EnvironmentInfoDetect(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 3);
                                        t && ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(e, t.IsRoleAndCtrlByMe)
                                    }
                                    static LockOnSpecifyTarget(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 36);
                                        e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
                                        t?.Valid && t.LockOnSpecifyTarget(e)
                                    }
                                    static IsSkillInCd(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 223);
                                        return !!t?.Valid && t.IsSkillInCd(e)
                                    }
                                    static SendHookSkillUseLogData(t, e)
                                    {

                                        var i = new LogReportDefine_1.HookSkillUseLogData;
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 1).ActorLocationProxy;
                                        i.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId;
                                        i.i_father_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.Father;
                                        i.f_pos_x = t.X;
                                        i.f_pos_y = t.Y;
                                        i.f_pos_z = t.Z;
                                        i.i_has_target = e ? 1 : 0, LogReportController_1.LogReportController.UnitLogReport(i)
                                    }
                                    static SendManipulateSkillUseLogData(t, e)
                                    {

                                        var i = new LogReportDefine_1.ManipulateSkillUseLogData;
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 1).ActorLocationProxy;
                                        i.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId;
                                        i.i_father_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.Father;
                                        i.f_pos_x = t.X;
                                        i.f_pos_y = t.Y;
                                        i.f_pos_z = t.Z;
                                        i.i_has_target = e ? 1 : 0, LogReportController_1.LogReportController.UnitLogReport(i)
                                    }
                                    static SendScanSkillUseLogData(t, e)
                                    {

                                        var i = new LogReportDefine_1.ScanSkillUseLogData;
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 3).ActorLocationProxy;
                                        i.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId;
                                        i.i_father_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.Father;
                                        i.f_pos_x = t.X;
                                        i.f_pos_y = t.Y;
                                        i.f_pos_z = t.Z;
                                        i.i_has_target = e ? 1 : 0, LogReportController_1.LogReportController.UnitLogReport(i)
                                    }
                                    static DynamicAttachEntityToActor(e, i, r)
                                    {

                                        var n = EntitySystem_1.EntitySystem.Get(e);
                                        e = EntitySystem_1.EntitySystem.GetComponent(e, 138);
                                        if (n && e)
                                        {

                                            let t = new UE.TransformDouble;
                                            var a;
                                            i = EntitySystem_1.EntitySystem.Get(i);
                                            o = i?.GetComponent(1)?.Owner;
                                            o && (o.IsA(UE.Character.StaticClass()) ? (a = o).Mesh.DoesSocketExist(r) && (t = a.Mesh.D_GetSocketTransform(r, 0)) : t = o.D_GetTransform(); n.GetComponent(1)?.SetActorLocationAndRotation(t.GetLocation(); t.GetRotation().Rotator()), void 0 !== (a = i?.GetComponent(0)?.GetCreatureDataId())) && ((r = new SceneItemDynamicAttachTargetComponent_1.AttachParam).PosAttachType = 1; r.RotAttachType = 1, e.RegEntityTargetByCreatureDataId(a, void 0, r, "DynamicAttachEntityToActor"))
                                        }
                                    }
                                    static SetEntityEnable(t, e, i, r)
                                    {

                                        i?.IsValid() ? (i = `[蓝图:${

i.GetName()
}] ` + r, (r = EntitySystem_1.EntitySystem.Get(t))?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, e, i, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 28, "调用SetEntityEnable失败，因为callObject为空")
                                    }
                                    static SetActorVisible(t, e, i, r, n; a = !1)
                                    {

                                        t = EntitySystem_1.EntitySystem.Get(t);
                                        t?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(t, e, i, r, n, a)
                                    }
                                    static SetSkillTargetDirection(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45);
                                        t?.Valid && t.SetSkillTargetDirection(e)
                                    }
                                    static ChangeAiControllerDebugDraw(t, e)
                                    {

                                        var i = EntitySystem_1.EntitySystem.GetComponent(t, 52);
                                        i?.Valid ? i.SetDebugDraw(e) : Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "实体不含AiComp", ["entityId", t])
                                    }
                                    static GetBeHitAnimType(t)
                                    {

                                        return t
                                    }
                                    static StartInhalation(t, e, i, r, n, a)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 297);
                                        if (t?.Valid)
                                        {

                                            var o = [];
                                            s = (0, puerts_1.$unref)(a);
                                            for (let t = 0; t < s.Num(); t++) o.push(s.Get(t));
                                            t.StartInhalation(e, i, r, n, o)
                                        }
                                    }
                                    static StopInhalation(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 297);
                                        t?.Valid && t.StopInhalation()
                                    }
                                    static ChangeBlueprintVariablesRef(e, t)
                                    {

                                        const n = (t, e) =>
                                        {

                                            var i = t.SubGraphs;
                                            for (let t = 0; t < i.Num(); t++)
                                            {

                                                var r = i.Get(t);
                                                e.push(r), n(r, e)
                                            }
                                        };
                                        var i = new Map;
                                        if (e instanceof UE.AnimBlueprint)
                                        {

                                            if (!UE.EditorOperations.GetDefaultObject(e.ParentClass)) return e;
                                            var r = [];
                                            for (let t = 0; t < e.FunctionGraphs.Num(); t++)
                                            {

                                                var a = e.FunctionGraphs.Get(t);
                                                r.push(a), n(a, r)
                                            }
                                            for (let t = 0; t < e.EventGraphs.Num(); t++)
                                            {

                                                var o = e.EventGraphs.Get(t);
                                                r.push(o), n(o, r)
                                            }
                                            for (const c of r)
                                            {

                                                Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "FunctionGraphs", ["Name";
c.GetName()]);
                                                var s = c?.Nodes;
                                                for (let t = 0; t < s.Num(); t++)
                                                {

                                                    var l;
                                                    y = s.Get(t);
                                                    y instanceof UE.K2Node_Variable && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "Change Graph Node", ["Name";
y.GetName()], ["MemberName", y.VariableReference.MemberName], ["MemberGuid", y.VariableReference.MemberGuid], ["MemberScope", y.VariableReference.MemberScope], ["MemberParent", y.VariableReference.MemberParent?.GetName()]); l = y.VariableReference.MemberName.toString(), i.has(l)) && (y.VariableReference.MemberName = FNameUtil_1.FNameUtil.GetDynamicFName(i.get(l)); y.VariableReference.MemberGuid.A = 0; y.VariableReference.MemberGuid.B = 0; y.VariableReference.MemberGuid.C = 0; y.VariableReference.MemberGuid.D = 0)
                                                }
                                            }
                                        }
                                        return e
                                    }
                                    static TryGetDebugMovementComp(t)
                                    {

                                        let e = 0;
                                        try
                                        {

                                            e = Number(t)
                                        }
                                        catch
                                        {

                                            return void(Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "添加监听输入的PbDataId转number异常", ["pbDataId", t]))
                                        }
                                        if (0 !== e)
                                        {

                                            t = new Array;
                                            if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(e, t), 0 !== t.length)
                                            {

                                                if ((t[0]?.Entity?.GetComponent(0))?.IsVehicle())
                                                {

                                                    const i = t[0]?.Entity?.GetComponent(250)?.DebugMovementComp;
                                                    return i?.SetDebug(!0), i?.UeDebugComp
                                                }
                                                const i = t[0]?.Entity?.GetComponent(3)?.DebugMovementComp;
                                                return i?.SetDebug(!0), i?.UeDebugComp
                                            }
                                        }
                                    }
                                    static TryPlayLinkAnim()
                                    {

                                        BattleLinkController_1.BattleLinkController.TryPlaySplitScreen()
                                    }
                                    static TraceGround(t, e, i, r)
                                    {

                                        t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(3);
                                        if (t)
                                        {

                                            i = UE.VectorDouble.Dist(e, i);
                                            t = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(t, Vector_1.Vector.Create(e), r, i);
                                            if (t[0]) return e = t[1], new UE.VectorDouble(e.X, e.Y, e.Z)
                                        }
                                    }
                                    static ChangePhantomTeam(t, e)
                                    {

                                        var i = [];
                                        r = (0, puerts_1.$unref)(e);
                                        for (let t = 0; t < r.Num(); t++) i.push(r.Get(t));
                                        ControllerHolder_1.ControllerHolder.SceneTeamController.ChangePhantomTeam(t, i)
                                    }
                                    static RevertPhantomTeam()
                                    {

                                        ControllerHolder_1.ControllerHolder.SceneTeamController.RevertPhantomTeam()
                                    }
                                    static GetFormationAttribute(t)
                                    {

                                        return ModelManager_1.ModelManager.FormationAttributeModel?.GetValue(t) ?? 0
                                    }
                                    static GetEntityDeltaMillisecond(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.Get(t);
                                        return t ? Time_1.Time.DeltaTime * t.TimeDilation * (t.GetComponent(135)?.CurrentTimeScale ?? 1) : 1
                                    }
                                    static SyncTwoEntityLocationAndRotation(t, e)
                                    {

                                        var t = ModelManager_1.ModelManager.CharacterModel?.GetHandle(t);
                                        e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
                                        t?.Valid && e?.Valid && (t = t.Entity?.GetComponent(1); e = e.Entity?.GetComponent(1), t) && e && e.SetActorLocationAndRotation(t.ActorLocation, t.ActorRotation, "SyncTwoEntityLocationAndRotation", !1)
                                    }
                                    static GetFishingBoat()
                                    {

                                        var t = ModelManager_1.ModelManager.FishingModel.GetShipData().GetEntityHandle()?.Entity;
                                        if (t?.IsInit) return t.GetComponent(1)?.Owner
                                    }
                                    static FishingBoatSprint(t, e, i, r)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 309);
                                        t?.Valid && t.FishingBoatEnterSprint(e, i, r)
                                    }
                                    static FishingBoatSkill(t)
                                    {

                                        ControllerHolder_1.ControllerHolder.FishingController.BeginFishingSkill(t)
                                    }
                                    static GetCharacterMorphType(t)
                                    {

                                        return EntitySystem_1.EntitySystem.GetComponent(t, 314)?.GetMorphType() ?? 0
                                    }
                                    static SetCharacterMorphType(t, e)
                                    {

                                        EntitySystem_1.EntitySystem.GetComponent(t, 314)?.SetMorphType(e)
                                    }
                                    static SetSpecialEnergyAttrValue(t, e, i)
                                    {

                                        AbilityUtils_1.AbilityUtils.SetSpecialEnergyAttrValue(t, e, i)
                                    }
                                    static GetFuLuoLuoSpecialEnergyType(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.Get(t);
                                        return t?.Valid ? AbilityUtils_1.AbilityUtils.GetFuLuoLuoSpecialEnergyType(t, e) : 0
                                    }
                                    static StartBattleQte(t, e, i)
                                    {

                                        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t);
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 45)?.GetSkill(e)?.MNc;
                                        r && t && ControllerHolder_1.ControllerHolder.BattleQteController.StartBattleQte(i, t, r, 1)
                                    }
                                    static StopGroup1Skill(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 44);
                                        t?.Valid && t.StopGroup1Skill(e)
                                    }
                                    static GetCharactersLocationNearBy(t, e, i)
                                    {

                                        return ControllerHolder_1.ControllerHolder.CreatureController.GetCharactersLocationNearBy(t, e, i)
                                    }
                                    static GetCurrentPlayer()
                                    {

                                        return Global_1.Global.BaseCharacter
                                    }
                                    static IsEnemy(t, e)
                                    {

                                        var e = e.GetEntityNoBlueprint();
                                        return t instanceof TsBaseCharacter_1.default && !e?.GetComponent(220)?.HasTag(-149285150) && !!(t = t.GetEntityNoBlueprint()?.GetComponent(0)) && !!(e = e?.GetComponent(0)) && (t = t.GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Player ? t.GetEntityCamp() : 0; e = e.GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Player ? e.GetEntityCamp() : 0; 4 == 2 * CampUtils_1.CampUtils.GetCampRelationship(t, e))
                                    }
                                    static SetWalkOffLedge(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 50);
                                        t?.Valid && t.SetWalkOffLedgeRecord(e)
                                    }
                                    static StartFlyingFeather(t, e, i)
                                    {

                                        if (t instanceof TsBaseCharacter_1.default)
                                        {

                                            const r = t.EntityId;
                                            n = BulletUtil_1.BulletUtil.GetSkillContextId(t.GetEntityNoBlueprint(), i.SkillId);
                                            TimerSystem_1.TimerSystem.Has(TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 42, "[FlyingFeather] 存在异常的飞雷神羽毛定时器，移除定时器", ["HandleId", TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle?.Id]), TimerSystem_1.TimerSystem.Remove(TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle); TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = void 0), i.BulletDelayTime > TimerSystem_1.MIN_TIME && i.BulletDelayTime < TimerSystem_1.MAX_TIME ? (TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = TimerSystem_1.TimerSystem.Delay(() =>
                                            {

                                                TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = void 0, TsGameplayBlueprintFunctionLibrary.EmitFeatherBullet(t, e, i, r, n)
                                            }, i.BulletDelayTime), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 开始延时等待创建飞雷神羽毛子弹", ["HandleId", TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle?.Id], ["DelayTime", i.BulletDelayTime])) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 直接创建飞雷神羽毛子弹"), TsGameplayBlueprintFunctionLibrary.EmitFeatherBullet(t, e, i, r, n))
                                        }
                                    }
                                    static EmitFeatherBullet(e, t, i, r, n)
                                    {

                                        if (e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent?.Entity.Valid)
                                        {

                                            var a = BlackboardController_1.BlackboardController.GetVectorValueByEntity(r, i.FeatherTarget);
                                            a ? MathUtils_1.MathUtils.CommonTempVector.Set(a.X, a.Y, a.Z) : MathUtils_1.MathUtils.CommonTempVector.DeepCopy(t);
                                            const o = BulletController_1.BulletController.CreateBulletCustomTarget(e, i.BulletId, e.D_GetTransform(),
                                            {

                                                SkillId: i.SkillId,
                                                SkillContextId: n,
                                                InitTargetLocation: MathUtils_1.MathUtils.CommonTempVector.ToUeVector()
                                            }, n)?.GetBulletInfo().BulletEntityId;
                                            s = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 创建飞雷神羽毛子弹", ["bulletId", o]); t =>
                                            {

                                                t.BulletEntityId === o && (TsGameplayBlueprintFunctionLibrary.ChangeFlyingFeatherMove(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 监听到羽毛子弹销毁", ["bulletId", o]), TimerSystem_1.TimerSystem.Has(TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 移除保底销毁羽毛子弹定时器", ["HandleId", TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle?.Id]), TimerSystem_1.TimerSystem.Remove(TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle)); TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = void 0, e.CharacterActorComponent?.Entity) && EventSystem_1.EventSystem.RemoveWithTarget(e.CharacterActorComponent.Entity, EventDefine_1.EEventName.BulletDestroy, s)
                                            });
                                            TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = TimerSystem_1.TimerSystem.Delay(() =>
                                            {

                                                TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = void 0, TsGameplayBlueprintFunctionLibrary.ChangeFlyingFeatherMove(r);
                                                var t = e.CharacterActorComponent?.Entity;
                                                t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.BulletDestroy, s) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 触发保底销毁羽毛子弹，移除子弹监听"), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.BulletDestroy, s))
                                            }, MathUtils_1.MathUtils.Clamp(i.MaxChangeStateTime, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 开启保底销毁羽毛子弹定时器", ["HandleId", TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle?.Id]), EventSystem_1.EventSystem.AddWithTarget(e.CharacterActorComponent.Entity, EventDefine_1.EEventName.BulletDestroy, s)
                                        }
                                    }
                                    static ChangeFlyingFeatherMove(t)
                                    {

                                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 飞雷神转成移动状态");
                                        var e = EntitySystem_1.EntitySystem.GetComponent(t, 220);
                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                        e && t?.GetIsHooking() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 42, "[FlyingFeather] 添加飞雷神移动中Tag"), e.HasTag(-1281048221) || e.AddTag(-1281048221))
                                    }
                                    static GetFlyingFeatherTargetId(t)
                                    {

                                        if (t instanceof TsBaseCharacter_1.default)
                                        {

                                            var t = t.EntityId;
                                            t = EntitySystem_1.EntitySystem.GetComponent(t, 109);
                                            e = t?.GetCurrentTarget()?.GetHookBindEntityConfig();
                                            if (t && e)
                                            {

                                                t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(e);
                                                if (t) return t.Id.toString()
                                            }
                                        }
                                    }
                                    static AddFlyingFeatherTargetTag(t, e)
                                    {

                                        var i;
                                        e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(Number(e));
                                        if (e) return (i = e.Entity?.GetComponent(220))?.HasTag(t.TagId) || i?.AddTag(t.TagId), (e.Entity?.GetComponent(1))?.Owner
                                    }
                                    static UpdateFlyingFeather(t, e)
                                    {

                                        if (t instanceof TsBaseCharacter_1.default)
                                        {

                                            var i = t.EntityId;
                                            r = EntitySystem_1.EntitySystem.GetComponent(i, 109);
                                            n = r?.GetCurrentTargetActor();
                                            if (r && n)
                                            {

                                                r = t.CharacterActorComponent.ActorLocationProxy;
                                                n = n.D_K2_GetActorLocation();
                                                i = (BlackboardController_1.BlackboardController.SetVectorValueByEntity(i, e, n.X, n.Y, n.Z); TsGameplayBlueprintFunctionLibrary.GetFlyingFeatherTargetId(t));
                                                if (i)
                                                {

                                                    e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityById(Number(i)))?.Entity?.GetComponent(1);
                                                    if (e) return MathUtils_1.MathUtils.CommonTempVector.DeepCopy(e.ActorLocationProxy), MathUtils_1.MathUtils.CommonTempVector.SubtractionEqual(r);
                                                    t = MathUtils_1.MathUtils.CommonTempVector.Size(), MathUtils_1.MathUtils.CommonTempVector.Normalize(), MathUtils_1.MathUtils.CommonTempVector.MultiplyEqual(Math.max(0, t - e.GetRadius())), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(r), MathUtils_1.MathUtils.CommonTempVector.ToUeVector()
                                                }
                                                return n
                                            }
                                        }
                                    }
                                    static EmitGlobalClientEvent(t)
                                    {

                                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, t)
                                    }
                                    static GetDriverEntityId(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 249)?.Driver;
                                        return t ? t.Id : 0
                                    }
                                    static StartCableWayMove(e, i)
                                    {

                                        const r = EntitySystem_1.EntitySystem.Get(e);
                                        var t;
                                        ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(r)?.Valid ? e !== Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint() ? Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "开始索道移动失败，实体为非主控角色", ["id", e]) : (t = EntitySystem_1.EntitySystem.GetComponent(e, 109)?.GetCurrentTarget()) && "CableWay" === t.GetHookInteractType() ? (t = t.GetHookInteractConfig().SplineEntityId, ControllerHolder_1.ControllerHolder.SplineMoveTaskController.GetEntityCurSplineMoveTask(e) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Entity", 31, "开始索道移动时，角色还有样条任务未结束，清理旧任务", ["id", e]), ControllerHolder_1.ControllerHolder.SplineMoveTaskController.EndEntityTasks(e)), r?.GetComponent(220)?.AddTag(-82341994), (r?.GetComponent(40))?.StartRailSlide(t, "/Game/Aki/Data/Level/RailSlide/DA_Strop.DA_Strop"; t =>
                                        {

                                            Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 31, "索道移动结束", ["id", e]), r?.GetComponent(220)?.RemoveTag(-82341994), i.Callback.Broadcast(t)
                                        })) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "开始索道移动失败，当前目标不是索道", ["id", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "开始索道移动失败，实体无效", ["id", e])
                                    }
                                    static StopCableWayMove(t)
                                    {

                                        var e = EntitySystem_1.EntitySystem.Get(t);
                                        ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e)?.Valid ? t !== Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint() ? Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "结束索道移动失败，实体为非主控角色", ["id", t]) : (e?.GetComponent(40))?.SetExitSplineRailSlide("GA主动停止") : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "结束索道移动失败，实体无效", ["id", t])
                                    }
                                    static GetBuffInstigatorId(t, e, i)
                                    {

                                        t = ((EntitySystem_1.EntitySystem.Get(t)?.GetComponent(225))?.GetBuffById(e))?.GetInstigator();
                                        if (!t) return -1;
                                        if (i)
                                        {

                                            e = t.GetComponent(0)?.GetSummonerId();
                                            if (e)
                                            {

                                                i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity;
                                                if (i) return i.Id
                                            }
                                        }
                                        return t.Id
                                    }
                                    static SetSubMeshOrder(t, e, i, r, n, a)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 239);
                                        t?.Valid && t.SetSubMeshOrder(e, i, r, n, a * MathUtils_1.MathUtils.SecondToMillisecond)
                                    }
                                    static GetPilotThrowSpeed()
                                    {

                                        return ModelManager_1.ModelManager.PilotThrowModel.LaunchSpeed
                                    }
                                    static GetPilotThrowDirection()
                                    {

                                        return ModelManager_1.ModelManager.PilotThrowModel.LaunchDirection.ToUeVector()
                                    }
                                    static GetPilotThrowGravity()
                                    {

                                        return ModelManager_1.ModelManager.PilotThrowModel.LaunchGravity
                                    }
                                    static GetPilotThrowNeedMotorRide()
                                    {

                                        return ModelManager_1.ModelManager.PilotThrowModel.NeedMotorRide ?? !1
                                    }
                                    static GetPilotThrowIsDisableInterrupt()
                                    {

                                        return ModelManager_1.ModelManager.PilotThrowModel.DisableInterrupt ?? !1
                                    }
                                    static OpenPilotThrowGameplayCamera(t)
                                    {

                                        var e;
                                        i = EntitySystem_1.EntitySystem.GetComponent(t, 92);
                                        i?.Valid ? "PilotThrow" !== (e = i?.GetHookInteractConfig())?.Type ? Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "开启铁驭玩法相机失败, 当前探索组件正在交互的目标交互类型不合法", ["EHookInteractType", e?.Type]) : (ControllerHolder_1.ControllerHolder.PilotThrowController.EnterInteractHookPoint(i.EntityConfigId, e.TitanEntityId, e.TargetList), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.EnterSpecialGameplayCamera(1)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 79, "[TsExploreComponentBlueprintFunctionLibrary]开启铁驭玩法相机失败", ["TargetEntityId", t])
                                    }
                                    static GetCurrentTargetPilotSkeletalMeshComponent(t)
                                    {

                                        var e = EntitySystem_1.EntitySystem.Get(t);
                                        if (ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e)?.Valid)
                                        {

                                            e = EntitySystem_1.EntitySystem.GetComponent(t, 109)?.GetCurrentTarget();
                                            if (e && "PilotThrow" === e.GetHookInteractType())
                                            {

                                                e = e.GetHookInteractConfig();
                                                e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e?.TitanEntityId)?.Entity;
                                                if (e && e.Valid)
                                                {

                                                    e = e.GetComponent(1)?.Owner;
                                                    if (e && e.IsValid()) return UE.LGUIBPLibrary.GetComponentInChildren(e, UE.SkeletalMeshComponent.StaticClass(), !1);
                                                    Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "获取当前钩锁目标铁驭Actor失败，铁驭Actor无效", ["id", t])
                                                }
                                                else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "获取当前钩锁目标铁驭Actor失败，当前目标不是铁驭", ["id", t])
                                            }
                                            else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "获取当前钩锁目标铁驭Actor失败，当前目标不是铁驭钩锁", ["id", t])
                                        }
                                        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "获取当前钩锁目标铁驭Actor失败，实体无效", ["id", t])
                                    }
                                    static GetPilotCurrentInRangePoint()
                                    {

                                        return ModelManager_1.ModelManager.PilotThrowModel.CurrentInRangePoint?.ToUeVector() ?? Vector_1.Vector.ZeroVectorDouble
                                    }
                                    static GetVehicleCatapultUnitRisingTime(t)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 336)?.GetCatapultUnit();
                                        return t ? t.RisingTime : 0
                                    }
                                    static GuessJokerNpcTurnToIdlePerform()
                                    {

                                        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.InGame && ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([new GuessJokerPlotAction_1.GuessJokerPlotAction(1, 5)])
                                    }
                                    static LevelFlowDeadlySkeletonMeshCastToCharacter()
                                    {

                                        ModelManager_1.ModelManager.LevelFlowModel.ResetLevelFlow()
                                    }
                                    static LevelFlowAddBuff(t, e)
                                    {

                                        ModelManager_1.ModelManager.LevelFlowModel.PushDynamicAction((new LevelFlowAddBuffAction_1.LevelFlowAddBuffAction).Init(t, [e]))
                                    }
                                    static LevelFlowRemoveBuff(t, e)
                                    {

                                        ModelManager_1.ModelManager.LevelFlowModel.PushDynamicAction((new LevelFlowRemoveBuffAction_1.LevelFlowRemoveBuffAction).Init(t, [e]))
                                    }
                                    static LevelFlowCameraShake(t)
                                    {

                                        ModelManager_1.ModelManager.LevelFlowModel.PushDynamicAction((new LevelFlowCameraShake_1.LevelFlowCameraShake).Init(
                                        {

                                            CameraShakeConfig:
                                            {

                                                Type: "Constant"
                                            },
                                            CameraShakeBp: t
                                        }))
                                    }
                                    static LevelFlowPlayLevelSequence(t, e)
                                    {

                                        ModelManager_1.ModelManager.LevelFlowModel.PushDynamicAction((new LevelFlowPLayLevelSequence_1.LevelFlowPlayLevelSequence).Init(
                                        {

                                            LevelSequencePath: t,
                                            Mark: e,
                                            IsEnableCenterOffset: !0,
                                            PlayMode: "direct",
                                            KeepUI: !0
                                        }))
                                    }
                                    static XigelikaAddBean(t, e)
                                    {

                                        t = EntitySystem_1.EntitySystem.GetComponent(t, 286);
                                        if (!t?.Valid || !t.SpecialSkill) return 0;
                                        let i = 0;
                                        t = t.SpecialSkill;
                                        return i = t instanceof SpecialSkillXigelika_1.SpecialSkillXigelika ? t.AddBean(e) : i
                                    }
                                    static XigelikaGetBeanResultant(t)
                                    {

                                        var t = EntitySystem_1.EntitySystem.GetComponent(t, 286);
                                        return t?.Valid && t.SpecialSkill && (t = t.SpecialSkill) instanceof SpecialSkillXigelika_1.SpecialSkillXigelika ? t.GetBeanResultant() : 0
                                    }
                                    static XigelikaConsumeBean(t)
                                    {

                                        var t = EntitySystem_1.EntitySystem.GetComponent(t, 286);
                                        t?.Valid && t.SpecialSkill && (t = t.SpecialSkill) instanceof SpecialSkillXigelika_1.SpecialSkillXigelika && t.ConsumeBean()
                                    }
                                    static XigelikaResetBean(t)
                                    {

                                        var t = EntitySystem_1.EntitySystem.GetComponent(t, 286);
                                        t?.Valid && t.SpecialSkill && (t = t.SpecialSkill) instanceof SpecialSkillXigelika_1.SpecialSkillXigelika && t.ResetBean()
                                    }
                                    static FunctionOpen(t)
                                    {

                                        return ModelManager_1.ModelManager.FunctionModel.IsOpen(t)
                                    }
                                    static OpenQuickHack(t, e, i, r)
                                    {

                                        ControllerHolder_1.ControllerHolder.QuickHackController.OpenQuickHack(t, e, i, r)
                                    }
                                    static CloseQuickHack()
                                    {

                                        ControllerHolder_1.ControllerHolder.QuickHackController.CloseQuickHack()
                                    }
                                }
                                TsGameplayBlueprintFunctionLibrary.FlyingFeatherHandle = void 0;
                                exports.default = TsGameplayBlueprintFunctionLibrary;
                                //# sourceMappingURL=TsGameplayBlueprintFunctionLibrary.js.map
