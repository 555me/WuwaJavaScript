"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
FormationPropertyAll_1 = require("../../Core/Define/ConfigQuery/FormationPropertyAll");
PassiveSkillById_1 = require("../../Core/Define/ConfigQuery/PassiveSkillById");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
ModelManager_1 = require("../Manager/ModelManager");
FormationAttributeController_1 = require("../Module/Abilities/FormationAttributeController");
FormationDataController_1 = require("../Module/Abilities/FormationDataController");
CharacterAttributeTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
CharacterPassiveSkillComponent_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterPassiveSkillComponent");
CharacterTagContainer_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterTagContainer");
TriggerType_1 = require("../NewWorld/Character/Common/Component/Abilities/Trigger/TriggerType");
SquadAttributeTypes_1 = require("../NewWorld/Player/Component/SquadAttributeTypes");
CombatDebugController_1 = require("./CombatDebugController");
CombatDebugDrawController_1 = require("./CombatDebugDrawController");
CombatLog_1 = require("./CombatLog");
class CombatDebugBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static AddPassiveSkillForDebug(t, e)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 28);
        t?.Valid && t.LearnPassiveSkill(Number(e),
        {
            CombatMessageId: -1n,
            PreMessageId: -1n
        })
    }
    static RemovePassiveSkillForDebug(t, e)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 28);
        t?.Valid && t.ForgetPassiveSkill(Number(e))
    }
    static GetDebugMonsterMovePath()
    {
        return CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterMovePath
    }
    static SetDebugMonsterMovePath(t)
    {
        CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterMovePath = t
    }
    static GetDebugMonsterControl()
    {
        return CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterControl
    }
    static SetDebugMonsterControl(t)
    {
        CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterControl = t
    }
    static OpenMonsterServerLogic(t)
    {
        t = "CloseMonsterServerLogic#" + (t ? 0 : 1);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm, t)
    }
    static IsDrawEntityBoxEnabled()
    {
        return CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxEnabled ?? !1
    }
    static SetDrawEntityBoxEnabled(t)
    {
        CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxEnabled = t
    }
    static IsDrawEntityBoxInfoEnabled()
    {
        return CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxInfoEnabled ?? !1
    }
    static SetDrawEntityBoxInfoEnabled(t)
    {
        CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxInfoEnabled = t
    }
    static GetCombatScriptIndexes()
    {
        return CombatDebugController_1.CombatDebugController.ScriptHelper.CombatScriptIndexes
    }
    static FilterScript(t)
    {
        return CombatDebugController_1.CombatDebugController.FilterCmd(t)
    }
    static IsDebugPrintOpened(t)
    {
        return CombatLog_1.CombatLog.DebugCombatInfo.has(t)
    }
    static SetDebugPrintOpened(t, e)
    {
        e ? CombatLog_1.CombatLog.DebugCombatInfo.add(t) : CombatLog_1.CombatLog.DebugCombatInfo.delete(t)
    }
    static TryRefreshServerDebugInfo()
    {
        CombatDebugController_1.CombatDebugController.RefreshServerDebugInfo()
    }
    static GetBuffComponent(t, e)
    {
        t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(232);
        return t?.GetBuffByHandle(e) ? t : t && (0, RegisterComponent_1.isComponentInstance)(t, 212) && t.GetFormationBuffComp()?.GetBuffByHandle(e) ? t.GetFormationBuffComp() : void 0
    }
    static GetServerBuffRemainDuration(t, e)
    {
        return (CombatDebugBlueprintFunctionLibrary.GetBuffComponent(t, e)?.Entity.GetComponent(24))?.GetServerBuffRemainDuration(e) ?? -1
    }
    static GetServerBuffTotalDuration(t, e)
    {
        return (CombatDebugBlueprintFunctionLibrary.GetBuffComponent(t, e)?.Entity.GetComponent(24))?.GetServerBuffTotalDuration(e) ?? -1
    }
    static GetDebugBuff(t, e)
    {
        var t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(232);
        r = t?.GetBuffByHandle(e);
        return r || (!r && (0, RegisterComponent_1.isComponentInstance)(t, 212) ? t.GetFormationBuffComp().GetBuffByHandle(e) : void 0)
    }
    static GetBuffRemainDuration(t, e)
    {
        return CombatDebugBlueprintFunctionLibrary.GetDebugBuff(t, e)?.GetRemainDuration() ?? -1
    }
    static GetBuffTotalDuration(t, e)
    {
        return CombatDebugBlueprintFunctionLibrary.GetDebugBuff(t, e)?.Duration ?? -1
    }
    static HasServerBuff(t, e)
    {
        var r = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(24);
        return !!r && (t = (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(212))?.GetFormationBuffComp()?.Entity.GetComponent(24), r.HasServerBuff(e) || t?.HasServerBuff(e) || !(r.HasBuffRequest(e) || t?.HasBuffRequest(e)))
    }
    static GetAttributeDebugString(t; e = "")
    {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        a = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        if (!e || !a) return "";
        var n = new Set(CharacterAttributeTypes_1.attributeIdsWithMax.values());
        i = new Set(CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.values());
        o = new Set(CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.values());
        let u = "";
        const s = e.ServerDebugInfo?.GSs;
        var l = new Array(CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX);
        if (s)
            for (const g of s) l[g.tSs] = g;
        for (let t = 1; t < CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX; t++)
            if (!(CharacterAttributeTypes_1.attributeIdsWithMax.has(t) || n.has(t) || CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t) || i.has(t) || o.has(t) || 0 < r.size && !r.has(t)))
            {
                var [b, C] = [a.GetBaseValue(t);
a.GetCurrentValue(t)];
                y = C.toFixed(0);
                C = C === b ? "" : (b < C ? "(+" : "(") + (C - b).toFixed(0) + ")";
                const s = l[t];
                var [b, c] = [s?.eSs ?? 0, s?.y6n ?? 0];
                m = c.toFixed(0);
                c = c === b ? "" : (b < c ? "(+" : "(") + (c - b).toFixed(0) + ")";
                u += `#${t} undefined C:${y}${C} | S:${m}${c}
`
            } return u.trim()
    }
    static GetStateAttributeDebugString(t; e = "")
    {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        a = EntitySystem_1.EntitySystem.GetComponent(t, 191);
        if (!e || !a) return "";
        let n = "";
        const i = e.ServerDebugInfo?.GSs;
        var o = new Array(CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX);
        if (i)
            for (const c of i) o[c.tSs] = c;
        for (let t = 1; t < CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX; t++)
            if ((CharacterAttributeTypes_1.attributeIdsWithMax.has(t) || CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t)) && (!(0 < r.size) || r.has(t)))
            {
                var u = a.GetBaseValue(t).toFixed(0);
                const i = o[t];
                var s, l, b, C;
                y = (i?.eSs ?? 0).toFixed(0);
                CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t) ? (s = CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.get(t) ?? 0; C = CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.get(t) ?? 0; l = a.GetCurrentValue(C).toFixed(0); C = (o[C]?.y6n ?? 0).toFixed(0); b = a.GetCurrentValue(s).toFixed(0); s = (o[s]?.y6n ?? 0).toFixed(0), n += `#${t} undefined C:${u}/${l} (${b}/s) | S:${y}/${C} (${s}/s)
`) : CharacterAttributeTypes_1.attributeIdsWithMax.has(t) && (l = CharacterAttributeTypes_1.attributeIdsWithMax.get(t) ?? 0; b = a.GetCurrentValue(l).toFixed(0); C = (o[l]?.y6n ?? 0).toFixed(0), n += `#${t} undefined C:${u}/${b} | S:${y}/${C}
`)
            } return n.trim()
    }
    static GetFormationAttributeDebugString(t; e = "")
    {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e) return "";
        let a = "";
        var n, i, o, u, s, l, b;
        t = e.ServerDebugInfo?.M6n;
        C = new Array;
        if (t)
            for (const y of t) C[y.E6n] = y;
        for (const c of FormationPropertyAll_1.configFormationPropertyAll.GetConfigList()) 0 < r.size && !r.has(c.Id) || (n = c.Id; i = FormationAttributeController_1.FormationAttributeController.GetValue(n); o = FormationAttributeController_1.FormationAttributeController.GetMax(n); u = FormationAttributeController_1.FormationAttributeController.GetSpeed(n); s = (b = C[n])?.y6n.toFixed(0) ?? "???"; l = b?.I6n.toFixed(0) ?? "???"; b = b?.L6n.toFixed(0) ?? "???", a += `#${n} C:${i?.toFixed(0)}/${o?.toFixed(0)} (${u?.toFixed(0)}/s)` + ` | S:${s}/${l} (${b}/s)
`);
        return a.trim()
    }
    static GetSquadAttributeDebugString(t; e = "")
    {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 0)?.GetPlayerId() ?? 0;
        a = FormationDataController_1.FormationDataController.GetPlayerEntity(e)?.GetComponent(392);
        if (!a) return "";
        var n, i, o, u;
        s = new Set(SquadAttributeTypes_1.squadAttrIdsWithMax.values());
        let l = "";
        for (let t = 1; t < SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX; t++) SquadAttributeTypes_1.squadStateAttributeIds.has(t) || s.has(t) || SquadAttributeTypes_1.squadAttrIdsWithMax.has(t) || 0 < r.size && !r.has(t) || (n = SquadAttributeTypes_1.ESquadAttributeType[t] ?? "#" + t; i = a.GetBaseValue(t); o = (u = a.GetCurrentValue(t)).toFixed(0); u = u === i ? "" : (i < u ? "(+" : "(") + (u - i).toFixed(0) + ")", l += `#${t} ${n} C:${o}${u} | S:
`);
        return l.trim()
    }
    static GetStateSquadAttributeDebugString(t; e = "")
    {
        var r, a, n;
        i = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 0)?.GetPlayerId() ?? 0;
        o = FormationDataController_1.FormationDataController.GetPlayerEntity(e)?.GetComponent(392);
        if (!o) return "";
        let u = "";
        for (let t = 1; t < SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX; t++) !SquadAttributeTypes_1.squadStateAttributeIds.has(t) || 0 < i.size && !i.has(t) || (r = SquadAttributeTypes_1.ESquadAttributeType[t] ?? "#" + t; a = o.GetCurrentValue(t).toFixed(0); n = void 0 !== (n = SquadAttributeTypes_1.squadAttrIdsWithMax.get(t)) ? o.GetCurrentValue(n).toFixed(0) : "???", u += `#${t} ${r} C:${a}/${n} | S:
`);
        return u.trim()
    }
    static ServerSkillMap(t)
    {
        var e = {};
        for (const a of t.split(/(?=技能:)/))
        {
            var r = /技能:(?<skillId>\d+)/.exec(a);
            r?.groups?.skillId && (e[r.groups.skillId] = a)
        }
        return e
    }
    static ExtractInt64ArrayFromString(t)
    {
        var e = UE.NewArray(UE.BuiltinInt64);
        if (t)
            for (const a of t.matchAll(/[-+]?\d+/g))
            {
                var r = a[0];
                r && e.Add(BigInt(r))
            }
        return e
    }
    static ExtractTagNameArrayFromString(t)
    {
        var e = UE.NewArray(UE.BuiltinString);
        if (t)
        {
            var r = new Set;
            for (const n of t.matchAll(/[A-Za-z_\u3400-\u9fff][A-Za-z0-9_\u3400-\u9fff]*(?:\.[A-Za-z0-9_\u3400-\u9fff]+)+/g))
            {
                var a = n[0]?.trim();
                a && r.add(a)
            }
            for (const i of r) e.Add(i)
        }
        return e
    }
    static GetPassiveCdString(t)
    {
        let e = "";
        for (var [r] of t.SkillCdFinishStampMap)
        {
            var a = t.GetCurRemainingCd(r);
            e += `entityId: ${r} CD:${a.toFixed(2)}
`
        }
        return e
    }
    static GetPassiveDebugString(t; e = "")
    {
        var r = [...e.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
        e = EntitySystem_1.EntitySystem.GetComponent(t, 28);
        a = EntitySystem_1.EntitySystem.GetComponent(t, 30);
        if (!e) return "";
        let n = "";
        if (0 < e.GetAllPassiveSkills().length)
        {
            var i = EntitySystem_1.EntitySystem.GetComponent(t, 229);
            n += "----- 客户端被动技能 -----\n";
            for (const l of e.GetAllPassiveSkills())
                if (!(0 < r.length) || r.some(t => String(l.SkillId).startsWith(t)))
                {
                    a?.GetTrigger(l.TriggerHandle);
                    var o = PassiveSkillById_1.configPassiveSkillById.GetConfig(l.SkillId);
                    u = i?.GetPassiveSkillCdInfo(l.SkillId);
                    u = u ? CombatDebugBlueprintFunctionLibrary.GetPassiveCdString(u) : "【无CD组件】";
                    n = (n = (n = (n = (n = n + `技能: ${l.SkillId} handle: ${l.TriggerHandle}
` + ("" + u)) + `说明: ${o.SkillDesc}
`) + `触发器类型: ${o.TriggerType}${void 0!==TriggerType_1.ETriggerEvent[o.TriggerType]?"":"(非法类型)"}
`) + `触发时机: undefined
` + `条件公式: undefined
`) + `执行类型: ${TriggerType_1.EExecuteType[o.ExecuteType??0]}
` + "触发行为:\n";
                    for (const b of l.Actions)
                    {
                        var s = b.Action;
                        switch (s)
                        {
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBullet:
                                n += `    添加子弹 ${b.BulletRowNames.join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBullet:
                                n += `    移除子弹 ${b.BulletRowNames.map((t,e)=>`${t}(${b.SummonChild?"创建子子弹":"不创建子子弹"})`).join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBuff:
                                n += `    添加Buff ${b.BuffId.join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBuff:
                                n += `    移除Buff ${b.BuffId.map((t,e)=>""+t+(b.StackCount[e]<=0?"":`(移除${b.StackCount[e]}层)`)).join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.StartSkill:
                                n += `    触发主动技能 ${b.SkillId}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.LockOn:
                                n += `    锁定目标 ${b.IsHardLock} ${b.LockOnConfigId} ${b.SkillTargetPriority} ${b.ShowTarget} ${b.GlobalTarget}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.Customize:
                                n += `    自定义行为 ${b.Formula?.FormulaStr} 
`;
                                break;
                            default:
                                n += `    未知行为 ${s}
`
                        }
                    }
                    n += "\n\n"
                }
        }
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24)?.ServerDebugInfo?.nT_;
        if (e)
            if (0 === r.length) n = n + "----- 服务端被动技能 -----\n" + e;
            else
            {
                t = CombatDebugBlueprintFunctionLibrary.ServerSkillMap(e);
                for (const [C, y] of Object.entries(t)) r.some(t => C.startsWith(t)) && (n += y)
            } return n.trim()
    }
    static IsRegexFuzzyMatch(t, e)
    {
        return new RegExp(e.split("").join(".*")).test(t)
    }
    static GetTagsDebugString(t; e = "")
    {
        const u = e.split(/[,，]/).map(t => t.trim());
        const o = EntitySystem_1.EntitySystem.GetComponent(t, 227)?.TagContainer;
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e || !o) return "";
        var t = e?.ServerDebugInfo?.bAs;
        e = e?.ServerDebugInfo?.qAs;
        r = new Map;
        const s = new Map([["实体", new Map], ["编队", new Map]]);
        if (t)
        {
            var a = s.get("实体");
            for (const i of t) r.set(i.m5n, r.get(i.m5n) ?? 0 + i.m9n), a.set(i.m5n, i.m9n)
        }
        if (e)
        {
            var n = s.get("编队");
            for (const l of e) r.set(l.m5n, r.get(l.m5n) ?? 0 + l.m9n), n.set(l.m5n, l.m9n)
        }
        return ("【客户端】\n" + [...o.GetAllExactTags()].map(t =>
        {
            const e = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            if (e && 0 < u.length && !u.some(t => CombatDebugBlueprintFunctionLibrary.IsRegexFuzzyMatch(e, t))) return "";
            var r = o.GetExactTagCount(t);
            let a = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${r}(`;
            for (const i of o.GetAllChannels())
            {
                var n = o.GetRawTagCount(i, t);
                n && (a += CharacterTagContainer_1.channelDebugName[i] + ` x ${n} `)
            }
            return a.trimEnd() + ")\n"
        }).sort((t, e) => t.localeCompare(e)).join("") + "\n【服务端】\n" + [...r.entries()].map(([t, e]) =>
        {
            const r = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            if (r && 0 < u.length && !u.some(t => CombatDebugBlueprintFunctionLibrary.IsRegexFuzzyMatch(r, t))) return "";
            let a = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${e}(`;
            var n, i;
            for ([n, i] of s.entries())
            {
                var o = i.get(t);
                o && (a += n + ` x ${o} `)
            }
            return a.trimEnd() + ")\n"
        }).sort((t, e) => t.localeCompare(e)).join("")).trim()
    }
    static GetCueDebugString(e; t = "")
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(e, 248);
        if (!r) return "";
        let a = "实体Cue:\n";
        var n = [...t.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
        for (const i of r.GetAllCurrentCueRef()) 0 < n.length && !n.some(t => String(i.CueConfig.Id).includes(t)) || (a += `CueId: ${i.CueConfig.Id} CueHandleId: ${[...i.CueHandleIds]} CueType: ${i.CueConfig.CueType} BuffId: ${i.BuffId}
`);
        if (ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities().some(t => t.Id === e))
        {
            a += "\n编队Cue:\n";
            t = FormationDataController_1.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.GetComponent(249);
            if (t)
                for (const o of t.GetAllCurrentCueRef()) 0 < n.length && !n.some(t => String(o.CueConfig.Id).includes(t)) || (a += `CueId: ${o.CueConfig.Id} CueHandleId: ${[...o.CueHandleIds]} CueType: ${o.CueConfig.CueType} BuffId: ${o.BuffId}
`)
        }
        return a
    }
    static LoadDataTable(t)
    {
        if (Info_1.Info.IsPlayInEditor) return ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable, "Debug")
    }
    static GetDebugStateMachine(t, e)
    {
        var r = (0, puerts_1.$unref)(e);
        e = EntitySystem_1.EntitySystem.GetComponent(t, 85)?.StateMachineGroup;
        if (e)
        {
            e.RequestServerDebugInfo();
            t = e.ToString();
            if (t)
                for (const a of t) r.Add(a)
        }
        else r.Add("无角色状态机组件"), r.Add("")
    }
    static GetSkillDebugString(e)
    {
        let r = "";
        var a = EntitySystem_1.EntitySystem.GetComponent(e, 45);
        if (a)
        {
            var n = EntitySystem_1.EntitySystem.GetComponent(e, 0)?.IsVehicle() ?? !1;
            i = n ? void 0 : EntitySystem_1.EntitySystem.GetComponent(e, 230);
            let t = !1;
            for (const C of a.GetAllActivatedSkill()) t = !0, r += `#${C.SkillId} ${C.SkillName} | 技能组: ${C.SkillInfo.GroupId} | 打断等级: ${C.InterruptLevel} | CD: ${i?.GetGroupSkillCdInfo(C.SkillId)?.CurRemainingCd?.toFixed(2)??0}s
`;
            t && (r += "\n");
            var o, u, s;
            a = (n ? EntitySystem_1.EntitySystem.GetComponent(e, 258) : EntitySystem_1.EntitySystem.GetComponent(e, 196))?.MainAnimInstance;
            n = a?.GetCurrentActiveMontage();
            l = (a?.IsAnyMontagePlaying() && n ? (e = n.GetName(); o = a.Montage_GetCurrentSection(n).toString(); u = a.Montage_GetPosition(n); s = n.GetPlayLength(); n = a.Montage_GetPlayRate(n), r += `Montage: ${e} | Section: ${o} | Time: ${u.toFixed(2)}/${s.toFixed(2)} | Rate: ` + n.toFixed(2)) : (e = a?.GetMainAnimsDebugText(), r += "" + e), a?.ActiveAnimNotifyState);
            if (l && 0 < l.Num())
            {
                r += "\n\n";
                for (let t = 0; t < l.Num(); t++)
                {
                    var b = l.Get(t);
                    b.NotifyStateClass.IsA(UE.KuroAnimNotifyState.StaticClass()) && (b = b.NotifyStateClass, r += `exportIndex:${b.exportIndex}--${b.GetNotifyName()}
`)
                }
            }
        }
        return r
    }
    static GetSkillLogString(t; e = "")
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        return t ? t.GetSkillLogString(e) : ""
    }
    static ClearSkillLogString(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        t && t.ClearSkillLogString()
    }
    static GetSkillBehaviorLogString(t; e = "")
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        return t ? t.GetSkillBehaviorLogString(e) : ""
    }
    static ClearSkillBehaviorLogString(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        t && t.ClearSkillBehaviorLogString()
    }
    static GetBulletDebugString(t)
    {
        t = ModelManager_1.ModelManager.BulletModel?.GetBulletSetByAttacker(t);
        if (!t) return "";
        let e = "";
        for (const a of t)
        {
            var r = a.GetBulletInfo();
            e += `#RowName:${r.BulletRowName}, EntityId:${a.Id}, LiveTime:${r.LiveTime}/${r.Duration}
`
        }
        return e
    }
    static GetBulletLogString(t; e = "")
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        return t?.Valid ? t.GetBulletLogString(e) : ""
    }
    static ClearBulletLogString(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        t?.Valid && t.ClearBulletLogString()
    }
    static SetEntityDebugMove(t, e)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 33);
        t && t.SetDebug(e)
    }
}
exports.default = CombatDebugBlueprintFunctionLibrary;
//# sourceMappingURL=CombatDebugBlueprintFunctionLibrary.js.map
