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
            PreMessageId: -1n,
            NeedBroadcast: !0
        })
    }
    static RemovePassiveSkillForDebug(t, e)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 28);
        t?.Valid && t.ForgetPassiveSkill(Number(e), !0)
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
        t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(234);
        return t?.GetBuffByHandle(e) ? t : t && (0, RegisterComponent_1.isComponentInstance)(t, 214) && t.GetFormationBuffComp()?.GetBuffByHandle(e) ? t.GetFormationBuffComp() : void 0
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
        var t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(234);
        r = t?.GetBuffByHandle(e);
        return r || (!r && (0, RegisterComponent_1.isComponentInstance)(t, 214) ? t.GetFormationBuffComp().GetBuffByHandle(e) : void 0)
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
        return !!r && (t = (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(214))?.GetFormationBuffComp()?.Entity.GetComponent(24), r.HasServerBuff(e) || t?.HasServerBuff(e) || !(r.HasBuffRequest(e) || t?.HasBuffRequest(e)))
    }
    static GetAttributeDebugString(e; t = "")
    {
        var r = new Set([...t.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        t = EntitySystem_1.EntitySystem.GetComponent(e, 24);
        a = EntitySystem_1.EntitySystem.GetComponent(e, 191);
        if (!t || !a) return "";
        var i = new Set(CharacterAttributeTypes_1.attributeIdsWithMax.values());
        n = new Set(CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.values());
        o = new Set(CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.values());
        let u = "";
        const s = t.ServerDebugInfo?.GSs;
        var l = new Map;
        if (s)
            for (const p of s)(0, CharacterAttributeTypes_1.isValidAttributeId)(p.tSs) || CombatLog_1.CombatLog.Info("Attribute", e, "[属性调试] 服务端下发非法属性id attrId=" + p.tSs), l.set(p.tSs, p);
        for (const $ of CharacterAttributeTypes_1.allAttributeIds)
            if (!(CharacterAttributeTypes_1.attributeIdsWithMax.has($) || i.has($) || CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has($) || n.has($) || o.has($) || 0 < r.size && !r.has($))) try
            {
                var b = CombatDebugController_1.CombatDebugController.GetAttributeName($),
                    [C, c] = [a.GetBaseValue($);
a.GetCurrentValue($)];
                y = c.toFixed(0);
                m = c === C ? "" : (C < c ? "(+" : "(") + (c - C).toFixed(0) + ")";
                const s = l.get($);
                var [g, S] = [s?.eSs ?? 0, s?.y6n ?? 0];
                _ = S.toFixed(0);
                f = S === g ? "" : (g < S ? "(+" : "(") + (S - g).toFixed(0) + ")";
                u += `#${$} ${b} C:${y}${m} | S:${_}${f}
`
            }
        catch (t)
        {
            CombatLog_1.CombatLog.Info("Attribute", e, `[GetAttributeDebugString] 单属性取值异常已跳过 i=${$} err=` + String(t))
        }
        return u.trim()
    }
    static GetStateAttributeDebugString(e; t = "")
    {
        var r = new Set([...t.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        t = EntitySystem_1.EntitySystem.GetComponent(e, 24);
        a = EntitySystem_1.EntitySystem.GetComponent(e, 191);
        if (!t || !a) return "";
        let i = "";
        const n = t.ServerDebugInfo?.GSs;
        var o = new Map;
        if (n)
            for (const p of n)(0, CharacterAttributeTypes_1.isValidAttributeId)(p.tSs) || CombatLog_1.CombatLog.Info("Attribute", e, "[属性调试] 服务端下发非法属性id attrId=" + p.tSs), o.set(p.tSs, p);
        for (const $ of CharacterAttributeTypes_1.allAttributeIds)
            if ((CharacterAttributeTypes_1.attributeIdsWithMax.has($) || CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has($)) && (!(0 < r.size) || r.has($))) try
            {
                var u = CombatDebugController_1.CombatDebugController.GetAttributeName($);
                s = a.GetBaseValue($).toFixed(0);
                const n = o.get($);
                var l, b, C, c, y, m, g, S, _;
                f = (n?.eSs ?? 0).toFixed(0);
                CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has($) ? (l = CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.get($) ?? 0; b = CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.get($) ?? 0; C = a.GetCurrentValue(b).toFixed(0); c = (o.get(b)?.y6n ?? 0).toFixed(0); y = a.GetCurrentValue(l).toFixed(0); m = (o.get(l)?.y6n ?? 0).toFixed(0), i += `#${$} ${u} C:${s}/${C} (${y}/s) | S:${f}/${c} (${m}/s)
`) : CharacterAttributeTypes_1.attributeIdsWithMax.has($) && (g = CharacterAttributeTypes_1.attributeIdsWithMax.get($) ?? 0; S = a.GetCurrentValue(g).toFixed(0); _ = (o.get(g)?.y6n ?? 0).toFixed(0), i += `#${$} ${u} C:${s}/${S} | S:${f}/${_}
`)
            }
        catch (t)
        {
            CombatLog_1.CombatLog.Info("Attribute", e, `[GetStateAttributeDebugString] 单属性取值异常已跳过 i=${$} err=` + String(t))
        }
        return i.trim()
    }
    static GetFormationAttributeDebugString(t; e = "")
    {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e) return "";
        let a = "";
        var i, n, o, u, s, l, b;
        t = e.ServerDebugInfo?.M6n;
        C = new Array;
        if (t)
            for (const c of t) C[c.E6n] = c;
        for (const y of FormationPropertyAll_1.configFormationPropertyAll.GetConfigList()) 0 < r.size && !r.has(y.Id) || (i = y.Id; n = FormationAttributeController_1.FormationAttributeController.GetValue(i); o = FormationAttributeController_1.FormationAttributeController.GetMax(i); u = FormationAttributeController_1.FormationAttributeController.GetSpeed(i); s = (b = C[i])?.y6n.toFixed(0) ?? "???"; l = b?.I6n.toFixed(0) ?? "???"; b = b?.L6n.toFixed(0) ?? "???", a += `#${i} C:${n?.toFixed(0)}/${o?.toFixed(0)} (${u?.toFixed(0)}/s)` + ` | S:${s}/${l} (${b}/s)
`);
        return a.trim()
    }
    static GetSquadAttributeDebugString(t; e = "")
    {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 0)?.GetPlayerId() ?? 0;
        a = FormationDataController_1.FormationDataController.GetPlayerEntity(e)?.GetComponent(397);
        if (!a) return "";
        var i, n, o, u;
        s = new Set(SquadAttributeTypes_1.squadAttrIdsWithMax.values());
        let l = "";
        for (let t = 1; t < SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX; t++) SquadAttributeTypes_1.squadStateAttributeIds.has(t) || s.has(t) || SquadAttributeTypes_1.squadAttrIdsWithMax.has(t) || 0 < r.size && !r.has(t) || (i = SquadAttributeTypes_1.ESquadAttributeType[t] ?? "#" + t; n = a.GetBaseValue(t); o = (u = a.GetCurrentValue(t)).toFixed(0); u = u === n ? "" : (n < u ? "(+" : "(") + (u - n).toFixed(0) + ")", l += `#${t} ${i} C:${o}${u} | S:
`);
        return l.trim()
    }
    static GetStateSquadAttributeDebugString(t; e = "")
    {
        var r, a, i;
        n = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 0)?.GetPlayerId() ?? 0;
        o = FormationDataController_1.FormationDataController.GetPlayerEntity(e)?.GetComponent(397);
        if (!o) return "";
        let u = "";
        for (let t = 1; t < SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX; t++) !SquadAttributeTypes_1.squadStateAttributeIds.has(t) || 0 < n.size && !n.has(t) || (r = SquadAttributeTypes_1.ESquadAttributeType[t] ?? "#" + t; a = o.GetCurrentValue(t).toFixed(0); i = void 0 !== (i = SquadAttributeTypes_1.squadAttrIdsWithMax.get(t)) ? o.GetCurrentValue(i).toFixed(0) : "???", u += `#${t} ${r} C:${a}/${i} | S:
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
            for (const i of t.matchAll(/[A-Za-z_\u3400-\u9fff][A-Za-z0-9_\u3400-\u9fff]*(?:\.[A-Za-z0-9_\u3400-\u9fff]+)+/g))
            {
                var a = i[0]?.trim();
                a && r.add(a)
            }
            for (const n of r) e.Add(n)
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
        let i = "";
        if (0 < e.GetAllPassiveSkills().length)
        {
            var n = EntitySystem_1.EntitySystem.GetComponent(t, 231);
            i += "----- 客户端被动技能 -----\n";
            for (const b of e.GetAllPassiveSkills())
                if (!(0 < r.length) || r.some(t => String(b.SkillId).startsWith(t)))
                {
                    var o = a?.GetTrigger(b.TriggerHandle);
                    u = PassiveSkillById_1.configPassiveSkillById.GetConfig(b.SkillId);
                    s = n?.GetPassiveSkillCdInfo(b.SkillId);
                    s = s ? CombatDebugBlueprintFunctionLibrary.GetPassiveCdString(s) : "【无CD组件】";
                    i = (i = (i = (i = (i = (i = i + `技能: ${b.SkillId} handle: ${b.TriggerHandle}
` + ("" + s)) + `说明: ${u.SkillDesc}
`) + `触发器类型: ${u.TriggerType}${void 0!==TriggerType_1.ETriggerEvent[u.TriggerType]?"":"(非法类型)"}
`) + `触发时机: ${o?.GetDebugTriggerType()}
`) + `条件公式: ${o?.GetDebugFormulaString()}
`) + `执行类型: ${TriggerType_1.EExecuteType[u.ExecuteType??0]}
` + "触发行为:\n";
                    for (const C of b.Actions)
                    {
                        var l = C.Action;
                        switch (l)
                        {
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBullet:
                                i += `    添加子弹 ${C.BulletRowNames.join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBullet:
                                i += `    移除子弹 ${C.BulletRowNames.map((t,e)=>`${t}(${C.SummonChild?"创建子子弹":"不创建子子弹"})`).join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBuff:
                                i += `    添加Buff ${C.BuffId.join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBuff:
                                i += `    移除Buff ${C.BuffId.map((t,e)=>""+t+(C.StackCount[e]<=0?"":`(移除${C.StackCount[e]}层)`)).join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.StartSkill:
                                i += `    触发主动技能 ${C.SkillId}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.LockOn:
                                i += `    锁定目标 ${C.IsHardLock} ${C.LockOnConfigId} ${C.SkillTargetPriority} ${C.ShowTarget} ${C.GlobalTarget}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.Customize:
                                i += `    自定义行为 ${C.Formula?.FormulaStr} 
`;
                                break;
                            default:
                                i += `    未知行为 ${l}
`
                        }
                    }
                    s = o?.GetLastFormulaResult() ?? "";
                    "" !== s && (i += `最后触发结果:
${s.trim().split("\n").map(t=>"    "+t).join("\n")}
`), i += "\n\n"
                }
        }
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24)?.ServerDebugInfo?.nT_;
        if (e)
            if (0 === r.length) i = i + "----- 服务端被动技能 -----\n" + e;
            else
            {
                t = CombatDebugBlueprintFunctionLibrary.ServerSkillMap(e);
                for (const [c, y] of Object.entries(t)) r.some(t => c.startsWith(t)) && (i += y)
            } return i.trim()
    }
    static IsRegexFuzzyMatch(t, e)
    {
        return new RegExp(e.split("").join(".*")).test(t)
    }
    static GetTagsDebugString(t; e = "")
    {
        const u = e.split(/[,，]/).map(t => t.trim());
        const o = EntitySystem_1.EntitySystem.GetComponent(t, 229)?.TagContainer;
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e || !o) return "";
        var t = e?.ServerDebugInfo?.bAs;
        e = e?.ServerDebugInfo?.qAs;
        r = new Map;
        const s = new Map([["实体", new Map], ["编队", new Map]]);
        if (t)
        {
            var a = s.get("实体");
            for (const n of t) r.set(n.m5n, r.get(n.m5n) ?? 0 + n.m9n), a.set(n.m5n, n.m9n)
        }
        if (e)
        {
            var i = s.get("编队");
            for (const l of e) r.set(l.m5n, r.get(l.m5n) ?? 0 + l.m9n), i.set(l.m5n, l.m9n)
        }
        return ("【客户端】\n" + [...o.GetAllExactTags()].map(t =>
        {
            const e = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            if (e && 0 < u.length && !u.some(t => CombatDebugBlueprintFunctionLibrary.IsRegexFuzzyMatch(e, t))) return "";
            var r = o.GetExactTagCount(t);
            let a = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${r}(`;
            for (const n of o.GetAllChannels())
            {
                var i = o.GetRawTagCount(n, t);
                i && (a += CharacterTagContainer_1.channelDebugName[n] + ` x ${i} `)
            }
            return a.trimEnd() + ")\n"
        }).sort((t, e) => t.localeCompare(e)).join("") + "\n【服务端】\n" + [...r.entries()].map(([t, e]) =>
        {
            const r = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            if (r && 0 < u.length && !u.some(t => CombatDebugBlueprintFunctionLibrary.IsRegexFuzzyMatch(r, t))) return "";
            let a = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${e}(`;
            var i, n;
            for ([i, n] of s.entries())
            {
                var o = n.get(t);
                o && (a += i + ` x ${o} `)
            }
            return a.trimEnd() + ")\n"
        }).sort((t, e) => t.localeCompare(e)).join("")).trim()
    }
    static GetCueDebugString(e; t = "")
    {
        var r = EntitySystem_1.EntitySystem.GetComponent(e, 250);
        if (!r) return "";
        let a = "实体Cue:\n";
        var i = [...t.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
        for (const n of r.GetAllCurrentCueRef()) 0 < i.length && !i.some(t => String(n.CueConfig.Id).includes(t)) || (a += `CueId: ${n.CueConfig.Id} CueHandleId: ${[...n.CueHandleIds]} CueType: ${n.CueConfig.CueType} BuffId: ${n.BuffId}
`);
        if (ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities().some(t => t.Id === e))
        {
            a += "\n编队Cue:\n";
            t = FormationDataController_1.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.GetComponent(251);
            if (t)
                for (const o of t.GetAllCurrentCueRef()) 0 < i.length && !i.some(t => String(o.CueConfig.Id).includes(t)) || (a += `CueId: ${o.CueConfig.Id} CueHandleId: ${[...o.CueHandleIds]} CueType: ${o.CueConfig.CueType} BuffId: ${o.BuffId}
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
            var i = EntitySystem_1.EntitySystem.GetComponent(e, 0)?.IsVehicle() ?? !1;
            n = i ? void 0 : EntitySystem_1.EntitySystem.GetComponent(e, 232);
            let t = !1;
            for (const C of a.GetAllActivatedSkill()) t = !0, r += `#${C.SkillId} ${C.SkillName} | 技能组: ${C.SkillInfo.GroupId} | 打断等级: ${C.InterruptLevel} | CD: ${n?.GetGroupSkillCdInfo(C.SkillId)?.CurRemainingCd?.toFixed(2)??0}s
`;
            t && (r += "\n");
            var o, u, s;
            a = (i ? EntitySystem_1.EntitySystem.GetComponent(e, 260) : EntitySystem_1.EntitySystem.GetComponent(e, 196))?.MainAnimInstance;
            i = a?.GetCurrentActiveMontage();
            l = (a?.IsAnyMontagePlaying() && i ? (e = i.GetName(); o = a.Montage_GetCurrentSection(i).toString(); u = a.Montage_GetPosition(i); s = i.GetPlayLength(); i = a.Montage_GetPlayRate(i), r += `Montage: ${e} | Section: ${o} | Time: ${u.toFixed(2)}/${s.toFixed(2)} | Rate: ` + i.toFixed(2)) : (e = a?.GetMainAnimsDebugText(), r += "" + e), a?.ActiveAnimNotifyState);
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
