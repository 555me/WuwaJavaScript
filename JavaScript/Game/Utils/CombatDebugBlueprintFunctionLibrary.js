"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../Core/Common/Info"),
    FormationPropertyAll_1 = require("../../Core/Define/ConfigQuery/FormationPropertyAll"),
    PassiveSkillById_1 = require("../../Core/Define/ConfigQuery/PassiveSkillById"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    GameplayTagUtils_1 = require("../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    ModelManager_1 = require("../Manager/ModelManager"),
    FormationAttributeController_1 = require("../Module/Abilities/FormationAttributeController"),
    FormationDataController_1 = require("../Module/Abilities/FormationDataController"),
    CharacterAttributeTypes_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    CharacterPassiveSkillComponent_1 = require(
        "../NewWorld/Character/Common/Component/Abilities/CharacterPassiveSkillComponent"),
    CharacterTagContainer_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterTagContainer"),
    TriggerType_1 = require("../NewWorld/Character/Common/Component/Abilities/Trigger/TriggerType"),
    CombatDebugController_1 = require("./CombatDebugController"),
    CombatDebugDrawController_1 = require("./CombatDebugDrawController"),
    CombatLog_1 = require("./CombatLog");
class CombatDebugBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static AddPassiveSkillForDebug(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 28);
        t?.Valid && t.LearnPassiveSkill(Number(e), {
            CombatMessageId: -1n,
            PreMessageId: -1n
        })
    }
    static RemovePassiveSkillForDebug(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 28);
        t?.Valid && t.ForgetPassiveSkill(Number(e))
    }
    static GetDebugMonsterMovePath() {
        return CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterMovePath
    }
    static SetDebugMonsterMovePath(t) {
        CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterMovePath = t
    }
    static GetDebugMonsterControl() {
        return CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterControl
    }
    static SetDebugMonsterControl(t) {
        CombatDebugDrawController_1.CombatDebugDrawController.DebugMonsterControl = t
    }
    static OpenMonsterServerLogic(t) {
        t = "CloseMonsterServerLogic#" + (t ? 0 : 1);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RunGm, t)
    }
    static IsDrawEntityBoxEnabled() {
        return CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxEnabled ?? !1
    }
    static SetDrawEntityBoxEnabled(t) {
        CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxEnabled = t
    }
    static IsDrawEntityBoxInfoEnabled() {
        return CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxInfoEnabled ?? !1
    }
    static SetDrawEntityBoxInfoEnabled(t) {
        CombatDebugDrawController_1.CombatDebugDrawController.IsDrawEntityBoxInfoEnabled = t
    }
    static GetCombatScriptIndexes() {
        return CombatDebugController_1.CombatDebugController.ScriptHelper.CombatScriptIndexes
    }
    static FilterScript(t) {
        return CombatDebugController_1.CombatDebugController.FilterCmd(t)
    }
    static IsDebugPrintOpened(t) {
        return CombatLog_1.CombatLog.DebugCombatInfo.has(t)
    }
    static SetDebugPrintOpened(t, e) {
        e ? CombatLog_1.CombatLog.DebugCombatInfo.add(t) : CombatLog_1.CombatLog.DebugCombatInfo.delete(t)
    }
    static TryRefreshServerDebugInfo() {
        CombatDebugController_1.CombatDebugController.RefreshServerDebugInfo()
    }
    static GetBuffComponent(t, e) {
        t = EntitySystem_1.EntitySystem.Get(t)
            ?.GetComponent(226);
        return t?.GetBuffByHandle(e) ? t : t && (0, RegisterComponent_1.isComponentInstance)(t, 206) && t
            .GetFormationBuffComp()
            ?.GetBuffByHandle(e) ? t.GetFormationBuffComp() : void 0
    }
    static GetServerBuffRemainDuration(t, e) {
        return (CombatDebugBlueprintFunctionLibrary.GetBuffComponent(t, e)
                ?.Entity.GetComponent(24))
            ?.GetServerBuffRemainDuration(e) ?? -1
    }
    static GetServerBuffTotalDuration(t, e) {
        return (CombatDebugBlueprintFunctionLibrary.GetBuffComponent(t, e)
                ?.Entity.GetComponent(24))
            ?.GetServerBuffTotalDuration(e) ?? -1
    }
    static GetDebugBuff(t, e) {
        var t = EntitySystem_1.EntitySystem.Get(t)
            ?.GetComponent(226),
            r = t?.GetBuffByHandle(e);
        return r || (!r && (0, RegisterComponent_1.isComponentInstance)(t, 206) ? t.GetFormationBuffComp()
            .GetBuffByHandle(e) : void 0)
    }
    static GetBuffRemainDuration(t, e) {
        return CombatDebugBlueprintFunctionLibrary.GetDebugBuff(t, e)
            ?.GetRemainDuration() ?? -1
    }
    static GetBuffTotalDuration(t, e) {
        return CombatDebugBlueprintFunctionLibrary.GetDebugBuff(t, e)
            ?.Duration ?? -1
    }
    static HasServerBuff(t, e) {
        var r = EntitySystem_1.EntitySystem.Get(t)
            ?.GetComponent(24);
        return !!r && (t = (EntitySystem_1.EntitySystem.Get(t)
                ?.GetComponent(206))
            ?.GetFormationBuffComp()
            ?.Entity.GetComponent(24), r.HasServerBuff(e) || t?.HasServerBuff(e) || !(r.HasBuffRequest(e) ||
                t?.HasBuffRequest(e)))
    }
    static GetAttributeDebugString(t, e = "") {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0))),
            e = EntitySystem_1.EntitySystem.GetComponent(t, 24),
            n = EntitySystem_1.EntitySystem.GetComponent(t, 186);
        if (!e || !n) return "";
        var a = new Set(CharacterAttributeTypes_1.attributeIdsWithMax.values()),
            i = new Set(CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.values()),
            o = new Set(CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.values());
        let s = "";
        const u = e.ServerDebugInfo?.GSs;
        var l = new Array(CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX);
        if (u)
            for (const f of u) l[f.tSs] = f;
        for (let t = 1; t < CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX; t++)
            if (!(CharacterAttributeTypes_1.attributeIdsWithMax.has(t) || a.has(t) || CharacterAttributeTypes_1
                    .attrsAutoRecoverSpeedMap.has(t) || i.has(t) || o.has(t) || 0 < r.size && !r.has(t))) {
                var [C, c] = [n.GetBaseValue(t), n.GetCurrentValue(t)], b = c.toFixed(0), c = c === C ? "" : (
                        C < c ? "(+" : "(") + (c - C)
                    .toFixed(0) + ")";
                const u = l[t];
                var [C, y] = [u?.eSs ?? 0, u?.y6n ?? 0], m = y.toFixed(0), y = y === C ? "" : (C < y ? "(+" :
                        "(") + (y - C)
                    .toFixed(0) + ")";
                s += `#${t} undefined C:${b}${c} | S:${m}${y}
`
            } return s.trim()
    }
    static GetStateAttributeDebugString(t, e = "") {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0))),
            e = EntitySystem_1.EntitySystem.GetComponent(t, 24),
            n = EntitySystem_1.EntitySystem.GetComponent(t, 186);
        if (!e || !n) return "";
        let a = "";
        const i = e.ServerDebugInfo?.GSs;
        var o = new Array(CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX);
        if (i)
            for (const y of i) o[y.tSs] = y;
        for (let t = 1; t < CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX; t++)
            if ((CharacterAttributeTypes_1.attributeIdsWithMax.has(t) || CharacterAttributeTypes_1
                    .attrsAutoRecoverSpeedMap.has(t)) && (!(0 < r.size) || r.has(t))) {
                var s = n.GetBaseValue(t)
                    .toFixed(0);
                const i = o[t];
                var u, l, C, c, b = (i?.eSs ?? 0)
                    .toFixed(0);
                CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t) ? (u = CharacterAttributeTypes_1
                    .attrsAutoRecoverSpeedMap.get(t) ?? 0, c = CharacterAttributeTypes_1
                    .attrsAutoRecoverMaxMap.get(t) ?? 0, l = n.GetCurrentValue(c)
                    .toFixed(0), c = (o[c]?.y6n ?? 0)
                    .toFixed(0), C = n.GetCurrentValue(u)
                    .toFixed(0), u = (o[u]?.y6n ?? 0)
                    .toFixed(0), a += `#${t} undefined C:${s}/${l} (${C}/s) | S:${b}/${c} (${u}/s)
`) : CharacterAttributeTypes_1.attributeIdsWithMax.has(t) && (l = CharacterAttributeTypes_1.attributeIdsWithMax.get(
                    t) ?? 0, C = n.GetCurrentValue(l)
                    .toFixed(0), c = (o[l]?.y6n ?? 0)
                    .toFixed(0), a += `#${t} undefined C:${s}/${C} | S:${b}/${c}
`)
            } return a.trim()
    }
    static GetFormationAttributeDebugString(t, e = "") {
        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0))),
            e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e) return "";
        let n = "";
        var a, i, o, s, u, l, C, t = e.ServerDebugInfo?.M6n,
            c = new Array;
        if (t)
            for (const b of t) c[b.E6n] = b;
        for (const y of FormationPropertyAll_1.configFormationPropertyAll.GetConfigList()) 0 < r.size && !r.has(
            y.Id) || (a = y.Id, i = FormationAttributeController_1.FormationAttributeController.GetValue(a),
            o = FormationAttributeController_1.FormationAttributeController.GetMax(a), s =
            FormationAttributeController_1.FormationAttributeController.GetSpeed(a), u = (C = c[a])
            ?.y6n.toFixed(0) ?? "???", l = C?.I6n.toFixed(0) ?? "???", C = C?.L6n.toFixed(0) ?? "???", n +=
            `#${a} C:${i?.toFixed(0)}/${o?.toFixed(0)} (${s?.toFixed(0)}/s)` + ` | S:${u}/${l} (${C}/s)
`);
        return n.trim()
    }
    static ServerSkillMap(t) {
        var e = {};
        for (const n of t.split(/(?=技能:)/)) {
            var r = /技能:(?<skillId>\d+)/.exec(n);
            r?.groups?.skillId && (e[r.groups.skillId] = n)
        }
        return e
    }
    static ExtractInt64ArrayFromString(t) {
        var e = UE.NewArray(UE.BuiltinInt64);
        if (t)
            for (const n of t.matchAll(/[-+]?\d+/g)) {
                var r = n[0];
                r && e.Add(BigInt(r))
            }
        return e
    }
    static ExtractTagNameArrayFromString(t) {
        var e = UE.NewArray(UE.BuiltinString);
        if (t) {
            var r = new Set;
            for (const a of t.matchAll(
                    /[A-Za-z_\u3400-\u9fff][A-Za-z0-9_\u3400-\u9fff]*(?:\.[A-Za-z0-9_\u3400-\u9fff]+)+/g)) {
                var n = a[0]?.trim();
                n && r.add(n)
            }
            for (const i of r) e.Add(i)
        }
        return e
    }
    static GetPassiveCdString(t) {
        let e = "";
        for (var [r] of t.SkillCdFinishStampMap) {
            var n = t.GetCurRemainingCd(r);
            e += `entityId: ${r} CD:${n.toFixed(2)}
`
        }
        return e
    }
    static GetPassiveDebugString(t, e = "") {
        var r = [...e.matchAll(/[0-9]+/g)].map(t => t[0] ?? ""),
            e = EntitySystem_1.EntitySystem.GetComponent(t, 28),
            n = EntitySystem_1.EntitySystem.GetComponent(t, 30);
        if (!e) return "";
        let a = "";
        if (0 < e.GetAllPassiveSkills()
            .length) {
            var i = EntitySystem_1.EntitySystem.GetComponent(t, 223);
            a += "----- 客户端被动技能 -----\n";
            for (const l of e.GetAllPassiveSkills())
                if (!(0 < r.length) || r.some(t => String(l.SkillId)
                        .startsWith(t))) {
                    n?.GetTrigger(l.TriggerHandle);
                    var o = PassiveSkillById_1.configPassiveSkillById.GetConfig(l.SkillId),
                        s = i?.GetPassiveSkillCdInfo(l.SkillId),
                        s = s ? CombatDebugBlueprintFunctionLibrary.GetPassiveCdString(s) : "【无CD组件】";
                    a = (a = (a = (a = (a = a + `技能: ${l.SkillId} handle: ${l.TriggerHandle}
` + ("" + s)) + `说明: ${o.SkillDesc}
`) + `触发器类型: ${o.TriggerType}${void 0!==TriggerType_1.ETriggerEvent[o.TriggerType]?"":"(非法类型)"}
`) + `触发时机: undefined
` + `条件公式: undefined
`) + `执行类型: ${TriggerType_1.EExecuteType[o.ExecuteType??0]}
` + "触发行为:\n";
                    for (const C of l.Actions) {
                        var u = C.Action;
                        switch (u) {
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBullet:
                                a += `    添加子弹 ${C.BulletRowNames.join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBullet:
                                a += `    移除子弹 ${C.BulletRowNames.map((t,e)=>`${t}(${C.SummonChild?"创建子子弹":"不创建子子弹"})`).join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBuff:
                                a += `    添加Buff ${C.BuffId.join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBuff:
                                a += `    移除Buff ${C.BuffId.map((t,e)=>""+t+(C.StackCount[e]<=0?"":`(移除${C.StackCount[e]}层)`)).join("、")}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.StartSkill:
                                a += `    触发主动技能 ${C.SkillId}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.LockOn:
                                a += `    锁定目标 ${C.IsHardLock} ${C.LockOnConfigId} ${C.SkillTargetPriority} ${C.ShowTarget} ${C.GlobalTarget}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.Customize:
                                a += `    自定义行为 ${C.Formula?.FormulaStr} 
`;
                                break;
                            default:
                                a += `    未知行为 ${u}
`
                        }
                    }
                    a += "\n\n"
                }
        }
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24)
            ?.ServerDebugInfo?.nT_;
        if (e)
            if (0 === r.length) a = a + "----- 服务端被动技能 -----\n" + e;
            else {
                t = CombatDebugBlueprintFunctionLibrary.ServerSkillMap(e);
                for (const [c, b] of Object.entries(t)) r.some(t => c.startsWith(t)) && (a += b)
            } return a.trim()
    }
    static IsRegexFuzzyMatch(t, e) {
        return new RegExp(e.split("")
                .join(".*"))
            .test(t)
    }
    static GetTagsDebugString(t, e = "") {
        const s = e.split(/[,，]/)
            .map(t => t.trim());
        const o = EntitySystem_1.EntitySystem.GetComponent(t, 221)
            ?.TagContainer;
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e || !o) return "";
        var t = e?.ServerDebugInfo?.bAs,
            e = e?.ServerDebugInfo?.qAs,
            r = new Map;
        const u = new Map([
            ["实体", new Map],
            ["编队", new Map]
        ]);
        if (t) {
            var n = u.get("实体");
            for (const i of t) r.set(i.m5n, r.get(i.m5n) ?? 0 + i.m9n), n.set(i.m5n, i.m9n)
        }
        if (e) {
            var a = u.get("编队");
            for (const l of e) r.set(l.m5n, r.get(l.m5n) ?? 0 + l.m9n), a.set(l.m5n, l.m9n)
        }
        return ("【客户端】\n" + [...o.GetAllExactTags()].map(t => {
                    const e = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
                    if (e && 0 < s.length && !s.some(t => CombatDebugBlueprintFunctionLibrary
                            .IsRegexFuzzyMatch(e, t))) return "";
                    var r = o.GetExactTagCount(t);
                    let n = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${r}(`;
                    for (const i of o.GetAllChannels()) {
                        var a = o.GetRawTagCount(i, t);
                        a && (n += CharacterTagContainer_1.channelDebugName[i] + ` x ${a} `)
                    }
                    return n.trimEnd() + ")\n"
                })
                .sort((t, e) => t.localeCompare(e))
                .join("") + "\n【服务端】\n" + [...r.entries()].map(([t, e]) => {
                    const r = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
                    if (r && 0 < s.length && !s.some(t => CombatDebugBlueprintFunctionLibrary
                            .IsRegexFuzzyMatch(r, t))) return "";
                    let n = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${e}(`;
                    var a, i;
                    for ([a, i] of u.entries()) {
                        var o = i.get(t);
                        o && (n += a + ` x ${o} `)
                    }
                    return n.trimEnd() + ")\n"
                })
                .sort((t, e) => t.localeCompare(e))
                .join(""))
            .trim()
    }
    static GetCueDebugString(e, t = "") {
        var r = EntitySystem_1.EntitySystem.GetComponent(e, 242);
        if (!r) return "";
        let n = "实体Cue:\n";
        var a = [...t.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
        for (const i of r.GetAllCurrentCueRef()) 0 < a.length && !a.some(t => String(i.CueConfig.Id)
            .includes(t)) || (n += `CueId: ${i.CueConfig.Id} CueHandleId: ${[...i.CueHandleIds]} CueType: ${i.CueConfig.CueType} BuffId: ${i.BuffId}
`);
        if (ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()
            .some(t => t.Id === e)) {
            n += "\n编队Cue:\n";
            t = FormationDataController_1.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager
                    .CreatureModel.GetPlayerId())
                ?.GetComponent(243);
            if (t)
                for (const o of t.GetAllCurrentCueRef()) 0 < a.length && !a.some(t => String(o.CueConfig.Id)
                    .includes(t)) || (n += `CueId: ${o.CueConfig.Id} CueHandleId: ${[...o.CueHandleIds]} CueType: ${o.CueConfig.CueType} BuffId: ${o.BuffId}
`)
        }
        return n
    }
    static LoadDataTable(t) {
        if (Info_1.Info.IsPlayInEditor) return ResourceSystem_1.ResourceSystem.Load(t, UE.DataTable, "Debug")
    }
    static GetDebugStateMachine(t, e) {
        var r = (0, puerts_1.$unref)(e),
            e = EntitySystem_1.EntitySystem.GetComponent(t, 83)
            ?.StateMachineGroup;
        if (e) {
            e.RequestServerDebugInfo();
            t = e.ToString();
            if (t)
                for (const n of t) r.Add(n)
        } else r.Add("无角色状态机组件"), r.Add("")
    }
    static GetSkillDebugString(e) {
        let r = "";
        var n = EntitySystem_1.EntitySystem.GetComponent(e, 44);
        if (n) {
            var a = EntitySystem_1.EntitySystem.GetComponent(e, 0)
                ?.IsVehicle() ?? !1,
                i = a ? void 0 : EntitySystem_1.EntitySystem.GetComponent(e, 224);
            let t = !1;
            for (const c of n.GetAllActivatedSkill()) t = !0, r += `#${c.SkillId} ${c.SkillName} | 技能组: ${c.SkillInfo.GroupId} | 打断等级: ${c.InterruptLevel} | CD: ${i?.GetGroupSkillCdInfo(c.SkillId)?.CurRemainingCd?.toFixed(2)??0}s
`;
            t && (r += "\n");
            var o, s, u, n = (a ? EntitySystem_1.EntitySystem.GetComponent(e, 252) : EntitySystem_1.EntitySystem
                    .GetComponent(e, 191))
                ?.MainAnimInstance,
                a = n?.GetCurrentActiveMontage(),
                l = (n?.IsAnyMontagePlaying() && a ? (e = a.GetName(), o = n.Montage_GetCurrentSection(a)
                    .toString(), s = n.Montage_GetPosition(a), u = a.GetPlayLength(), a = n
                    .Montage_GetPlayRate(a), r +=
                    `Montage: ${e} | Section: ${o} | Time: ${s.toFixed(2)}/${u.toFixed(2)} | Rate: ` + a
                    .toFixed(2)) : (e = n?.GetMainAnimsDebugText(), r += "" + e), n?.ActiveAnimNotifyState);
            if (l && 0 < l.Num()) {
                r += "\n\n";
                for (let t = 0; t < l.Num(); t++) {
                    var C = l.Get(t);
                    C.NotifyStateClass.IsA(UE.KuroAnimNotifyState.StaticClass()) && (C = C.NotifyStateClass,
                        r += `exportIndex:${C.exportIndex}--${C.GetNotifyName()}
`)
                }
            }
        }
        return r
    }
    static GetSkillLogString(t, e = "") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        return t ? t.GetSkillLogString(e) : ""
    }
    static ClearSkillLogString(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        t && t.ClearSkillLogString()
    }
    static GetSkillBehaviorLogString(t, e = "") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        return t ? t.GetSkillBehaviorLogString(e) : ""
    }
    static ClearSkillBehaviorLogString(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        t && t.ClearSkillBehaviorLogString()
    }
    static GetBulletDebugString(t) {
        t = ModelManager_1.ModelManager.BulletModel?.GetBulletSetByAttacker(t);
        if (!t) return "";
        let e = "";
        for (const n of t) {
            var r = n.GetBulletInfo();
            e += `#RowName:${r.BulletRowName}, EntityId:${n.Id}, LiveTime:${r.LiveTime}/${r.Duration}
`
        }
        return e
    }
    static GetBulletLogString(t, e = "") {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        return t?.Valid ? t.GetBulletLogString(e) : ""
    }
    static ClearBulletLogString(t) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        t?.Valid && t.ClearBulletLogString()
    }
    static SetEntityDebugMove(t, e) {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 33);
        t && t.SetDebug(e)
    }
}
exports.default = CombatDebugBlueprintFunctionLibrary;
//# sourceMappingURL=CombatDebugBlueprintFunctionLibrary.js.map
