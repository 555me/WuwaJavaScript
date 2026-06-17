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

        t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(225);
        return t?.GetBuffByHandle(e) ? t : t && (0, RegisterComponent_1.isComponentInstance)(t, 205) && t.GetFormationBuffComp()?.GetBuffByHandle(e) ? t.GetFormationBuffComp() : void 0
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

        var t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(225);
        r = t?.GetBuffByHandle(e);
        return r || (!r && (0, RegisterComponent_1.isComponentInstance)(t, 205) ? t.GetFormationBuffComp().GetBuffByHandle(e) : void 0)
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
        return !!r && (t = (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(205))?.GetFormationBuffComp()?.Entity.GetComponent(24), r.HasServerBuff(e) || t?.HasServerBuff(e) || !(r.HasBuffRequest(e) || t?.HasBuffRequest(e)))
    }
    static GetAttributeDebugString(t; e = "")
    {

        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        a = EntitySystem_1.EntitySystem.GetComponent(t, 185);
        if (!e || !a) return "";
        var n = new Set(CharacterAttributeTypes_1.attributeIdsWithMax.values());
        i = new Set(CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.values());
        o = new Set(CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.values());
        let s = "";
        const u = e.ServerDebugInfo?.GSs;
        var l = new Array(CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX);
        if (u)
            for (const f of u) l[f.tSs] = f;
        for (let t = 1; t < CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX; t++)
            if (!(CharacterAttributeTypes_1.attributeIdsWithMax.has(t) || n.has(t) || CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t) || i.has(t) || o.has(t) || 0 < r.size && !r.has(t)))
            {

                var [C, c] = [a.GetBaseValue(t);
a.GetCurrentValue(t)];
                b = c.toFixed(0);
                c = c === C ? "" : (C < c ? "(+" : "(") + (c - C).toFixed(0) + ")";
                const u = l[t];
                var [C, m] = [u?.eSs ?? 0, u?.y6n ?? 0];
                y = m.toFixed(0);
                m = m === C ? "" : (C < m ? "(+" : "(") + (m - C).toFixed(0) + ")";
                s += `#${

t
} undefined C:${

b
}${

c
} | S:${

y
}${

m
}
`
            } return s.trim()
    }
    static GetStateAttributeDebugString(t; e = "")
    {

        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        a = EntitySystem_1.EntitySystem.GetComponent(t, 185);
        if (!e || !a) return "";
        let n = "";
        const i = e.ServerDebugInfo?.GSs;
        var o = new Array(CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX);
        if (i)
            for (const m of i) o[m.tSs] = m;
        for (let t = 1; t < CharacterAttributeTypes_1.ATTRIBUTE_ID_MAX; t++)
            if ((CharacterAttributeTypes_1.attributeIdsWithMax.has(t) || CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t)) && (!(0 < r.size) || r.has(t)))
            {

                var s = a.GetBaseValue(t).toFixed(0);
                const i = o[t];
                var u, l, C, c;
                b = (i?.eSs ?? 0).toFixed(0);
                CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t) ? (u = CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.get(t) ?? 0; c = CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.get(t) ?? 0; l = a.GetCurrentValue(c).toFixed(0); c = (o[c]?.y6n ?? 0).toFixed(0); C = a.GetCurrentValue(u).toFixed(0); u = (o[u]?.y6n ?? 0).toFixed(0), n += `#${

t
} undefined C:${

s
}/${

l
} (${

C
}/s) | S:${

b
}/${

c
} (${

u
}/s)
`) : CharacterAttributeTypes_1.attributeIdsWithMax.has(t) && (l = CharacterAttributeTypes_1.attributeIdsWithMax.get(t) ?? 0; C = a.GetCurrentValue(l).toFixed(0); c = (o[l]?.y6n ?? 0).toFixed(0), n += `#${

t
} undefined C:${

s
}/${

C
} | S:${

b
}/${

c
}
`)
            } return n.trim()
    }
    static GetFormationAttributeDebugString(t; e = "")
    {

        var r = new Set([...e.matchAll(/[0-9]+/g)].map(t => Number(t[0] ?? 0)));
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e) return "";
        let a = "";
        var n, i, o, s, u, l, C;
        t = e.ServerDebugInfo?.M6n;
        c = new Array;
        if (t)
            for (const b of t) c[b.E6n] = b;
        for (const m of FormationPropertyAll_1.configFormationPropertyAll.GetConfigList()) 0 < r.size && !r.has(m.Id) || (n = m.Id; i = FormationAttributeController_1.FormationAttributeController.GetValue(n); o = FormationAttributeController_1.FormationAttributeController.GetMax(n); s = FormationAttributeController_1.FormationAttributeController.GetSpeed(n); u = (C = c[n])?.y6n.toFixed(0) ?? "???"; l = C?.I6n.toFixed(0) ?? "???"; C = C?.L6n.toFixed(0) ?? "???", a += `#${

n
} C:${

i?.toFixed(0)
}/${

o?.toFixed(0)
} (${

s?.toFixed(0)
}/s)` + ` | S:${

u
}/${

l
} (${

C
}/s)
`);
        return a.trim()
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
            e += `entityId: ${

r
} CD:${

a.toFixed(2)
}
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

            var i = EntitySystem_1.EntitySystem.GetComponent(t, 222);
            n += "----- 客户端被动技能 -----\n";
            for (const l of e.GetAllPassiveSkills())
                if (!(0 < r.length) || r.some(t => String(l.SkillId).startsWith(t)))
                {

                    a?.GetTrigger(l.TriggerHandle);
                    var o = PassiveSkillById_1.configPassiveSkillById.GetConfig(l.SkillId);
                    s = i?.GetPassiveSkillCdInfo(l.SkillId);
                    s = s ? CombatDebugBlueprintFunctionLibrary.GetPassiveCdString(s) : "【无CD组件】";
                    n = (n = (n = (n = (n = n + `技能: ${

l.SkillId
} handle: ${

l.TriggerHandle
}
` + ("" + s)) + `说明: ${

o.SkillDesc
}
`) + `触发器类型: ${

o.TriggerType
}${

void 0!==TriggerType_1.ETriggerEvent[o.TriggerType]?"":"(非法类型)"
}
`) + `触发时机: undefined
` + `条件公式: undefined
`) + `执行类型: ${

TriggerType_1.EExecuteType[o.ExecuteType??0]
}
` + "触发行为:\n";
                    for (const C of l.Actions)
                    {

                        var u = C.Action;
                        switch (u)
                        {

                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBullet:
                                n += `    添加子弹 ${

C.BulletRowNames.join("、")
}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBullet:
                                n += `    移除子弹 ${

C.BulletRowNames.map((t,e)=>`${

t
}(${

C.SummonChild?"创建子子弹":"不创建子子弹"
})`).join("、")
}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.AddBuff:
                                n += `    添加Buff ${

C.BuffId.join("、")
}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.RemoveBuff:
                                n += `    移除Buff ${

C.BuffId.map((t,e)=>""+t+(C.StackCount[e]<=0?"":`(移除${

C.StackCount[e]
}层)`)).join("、")
}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.StartSkill:
                                n += `    触发主动技能 ${

C.SkillId
}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.LockOn:
                                n += `    锁定目标 ${

C.IsHardLock
} ${

C.LockOnConfigId
} ${

C.SkillTargetPriority
} ${

C.ShowTarget
} ${

C.GlobalTarget
}
`;
                                break;
                            case CharacterPassiveSkillComponent_1.ESkillAction.Customize:
                                n += `    自定义行为 ${

C.Formula?.FormulaStr
} 
`;
                                break;
                            default:
                                n += `    未知行为 ${

u
}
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
                for (const [c, b] of Object.entries(t)) r.some(t => c.startsWith(t)) && (n += b)
            } return n.trim()
    }
    static IsRegexFuzzyMatch(t, e)
    {

        return new RegExp(e.split("").join(".*")).test(t)
    }
    static GetTagsDebugString(t; e = "")
    {

        const s = e.split(/[,，]/).map(t => t.trim());
        const o = EntitySystem_1.EntitySystem.GetComponent(t, 220)?.TagContainer;
        e = EntitySystem_1.EntitySystem.GetComponent(t, 24);
        if (!e || !o) return "";
        var t = e?.ServerDebugInfo?.bAs;
        e = e?.ServerDebugInfo?.qAs;
        r = new Map;
        const u = new Map([["实体", new Map], ["编队", new Map]]);
        if (t)
        {

            var a = u.get("实体");
            for (const i of t) r.set(i.m5n, r.get(i.m5n) ?? 0 + i.m9n), a.set(i.m5n, i.m9n)
        }
        if (e)
        {

            var n = u.get("编队");
            for (const l of e) r.set(l.m5n, r.get(l.m5n) ?? 0 + l.m9n), n.set(l.m5n, l.m9n)
        }
        return ("【客户端】\n" + [...o.GetAllExactTags()].map(t =>
        {

            const e = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            if (e && 0 < s.length && !s.some(t => CombatDebugBlueprintFunctionLibrary.IsRegexFuzzyMatch(e, t))) return "";
            var r = o.GetExactTagCount(t);
            let a = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${

r
}(`;
            for (const i of o.GetAllChannels())
            {

                var n = o.GetRawTagCount(i, t);
                n && (a += CharacterTagContainer_1.channelDebugName[i] + ` x ${

n
} `)
            }
            return a.trimEnd() + ")\n"
        }).sort((t, e) => t.localeCompare(e)).join("") + "\n【服务端】\n" + [...r.entries()].map(([t, e]) =>
        {

            const r = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            if (r && 0 < s.length && !s.some(t => CombatDebugBlueprintFunctionLibrary.IsRegexFuzzyMatch(r, t))) return "";
            let a = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${

e
}(`;
            var n, i;
            for ([n, i] of u.entries())
            {

                var o = i.get(t);
                o && (a += n + ` x ${

o
} `)
            }
            return a.trimEnd() + ")\n"
        }).sort((t, e) => t.localeCompare(e)).join("")).trim()
    }
    static GetCueDebugString(e; t = "")
    {

        var r = EntitySystem_1.EntitySystem.GetComponent(e, 241);
        if (!r) return "";
        let a = "实体Cue:\n";
        var n = [...t.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
        for (const i of r.GetAllCurrentCueRef()) 0 < n.length && !n.some(t => String(i.CueConfig.Id).includes(t)) || (a += `CueId: ${

i.CueConfig.Id
} CueHandleId: ${

[...i.CueHandleIds]
} CueType: ${

i.CueConfig.CueType
} BuffId: ${

i.BuffId
}
`);
        if (ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities().some(t => t.Id === e))
        {

            a += "\n编队Cue:\n";
            t = FormationDataController_1.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.GetComponent(242);
            if (t)
                for (const o of t.GetAllCurrentCueRef()) 0 < n.length && !n.some(t => String(o.CueConfig.Id).includes(t)) || (a += `CueId: ${

o.CueConfig.Id
} CueHandleId: ${

[...o.CueHandleIds]
} CueType: ${

o.CueConfig.CueType
} BuffId: ${

o.BuffId
}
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

        var t = EntitySystem_1.EntitySystem.GetComponent(t, 83);
        t = (t?.StateMachineGroup?.RequestServerDebugInfo(), t?.StateMachineGroup?.ToString());
        r = (0, puerts_1.$unref)(e);
        if (t)
            for (const a of t) r.Add(a)
    }
    static GetSkillDebugString(e)
    {

        let r = "";
        var a = EntitySystem_1.EntitySystem.GetComponent(e, 44);
        if (a)
        {

            var n = EntitySystem_1.EntitySystem.GetComponent(e, 223);
            let t = !1;
            for (const s of a.GetAllActivatedSkill()) t = !0, r += `#${

s.SkillId
} ${

s.SkillName
} | 技能组: ${

s.SkillInfo.GroupId
} | 打断等级: ${

s.InterruptLevel
} | CD: ${

n?.GetGroupSkillCdInfo(s.SkillId)?.CurRemainingCd?.toFixed(2)??0
}s
`;
            t && (r += "\n");
            var a = EntitySystem_1.EntitySystem.GetComponent(e, 190);
            e = a?.MainAnimInstance?.GetMainAnimsDebugText();
            i = (r += "" + e, a?.MainAnimInstance?.ActiveAnimNotifyState);
            if (i && 0 < i.Num())
            {

                r += "\n\n";
                for (let t = 0; t < i.Num(); t++)
                {

                    var o = i.Get(t);
                    o.NotifyStateClass.IsA(UE.KuroAnimNotifyState.StaticClass()) && (o = o.NotifyStateClass, r += `exportIndex:${

o.exportIndex
}--${

o.GetNotifyName()
}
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
            e += `#RowName:${

r.BulletRowName
}, EntityId:${

a.Id
}, LiveTime:${

r.LiveTime
}/${

r.Duration
}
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
}
exports.default = CombatDebugBlueprintFunctionLibrary;
//# sourceMappingURL=CombatDebugBlueprintFunctionLibrary.js.map
