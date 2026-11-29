"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateEntityTool = void 0;
const immer_1 = require("immer");
EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
PlannedBranchOperations_1 = require("../../../EditorCommon/Branch/PlannedBranchOperations");
EntityTemplateManager_1 = require("../../../EditorCommon/EntityTemplateManager");
LevelDataManager_1 = require("../../../EditorCommon/LevelDataManager");
EntityIdGeneratorHub_1 = require("../../../EditorCommon/Operations/EntityIdGeneratorHub");
AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
class CreateEntityTool
{
    constructor(e, t, i, r, o, a, s)
    {
        this.AvS = e;
        this.UvS = t;
        this.HvS = i;
        this.NvS = r;
        this.xvS = o;
        this.BvS = a;
        this.Definition = {
            Name: "create_entity",
            Description: ["根据实体模板在指定关卡中创建一个新实体。", "该实体始终带 EdTransientData 标记（不依赖 UE External Actor），WP 大世界关卡与普通关卡均可使用。", '若该实体要由任务/玩法/行为树的唤醒列表在运行时创建，请在本次调用里直接传 InSleep=true 勾选"外部触发"：', "实体一旦创建完成，该字段无法再用 set_field 补写（缺省字段在实体根节点上不可寻址），只能删掉重建。", "若目标关卡正是编辑器当前打开的关卡，创建后会把实体 Actor 加载进视口（只加载、不跳镜头，失败不影响创建结果）；", "传 LoadActor=false 可关掉该默认行为，传 LoadActor=true 则强制加载（此时目标关卡不是当前打开的关卡只会回报 LEVEL_NOT_OPEN）；", "或创建后另行调用 focus_entity（可跳镜头、可重试）。", '默认放入大纲文件夹 "AiCreated"，用户可后续移动。', "LevelId / TemplateId / Position 三者均可缺省：", "  - 若工具上下文 primary 是某个 Entity，将自动推断 LevelId、TemplateId（取该实体同模板）和参考 Position（参考实体附近）；", "  - 若 primary 是 LevelPlay，仅推断 LevelId；", "  - 若 primary 是 EntityTemplate，仅推断 TemplateId；", "  - 若以上均推断不出 LevelId，则回退到当前 UE 编辑器正在打开的关卡；", "  - 若参考对象所在关卡与当前编辑器打开的关卡不一致（关卡归属冲突），不会盲选；Agent 必须调用 MCP 顶层工具 ue_ask_user 让用户选择；", "  - 若 LevelId 始终无法确定，Agent 必须通过 ue_ask_user 要求用户提供关卡；", "TemplateId / Position 推断不出时，工具会返回候选项（模板列表 / 视线焦点·参考位置·原点）；Agent 必须通过 ue_ask_user 让用户选择，也允许用户手动输入。取得结果后，应带上明确参数重试本工具。"].join(" "),
            Category: "create",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    LevelId:
                    {
                        Type: "number",
                        Description: "可选；目标关卡 ID。缺省时按工具上下文 primary 推断"
                    },
                    TemplateId:
                    {
                        Type: "number",
                        Description: "可选；实体模板 ID。缺省时按工具上下文 primary 推断"
                    },
                    Name:
                    {
                        Type: "string",
                        Description: '可选；实体名称。缺省时使用 "<ClassName><自动序号>"'
                    },
                    Position:
                    {
                        Type: "object",
                        Description: "可选；初始位置 { X, Y, Z }（兼容小写 x/y/z），单位厘米。缺省时按 primary 实体的 Transform.Pos 推断"
                    },
                    Rotation:
                    {
                        Type: "object",
                        Description: "可选；旋转 { X, Y, Z }，单位度"
                    },
                    Scale:
                    {
                        Type: "object",
                        Description: "可选；缩放 { X, Y, Z }；缺省即 (1,1,1)"
                    },
                    ParentEntityId:
                    {
                        Type: "number",
                        Description: "可选；附加到的父实体 Id（写入 EdTransientData.EdParentEntityId）"
                    },
                    FolderPath:
                    {
                        Type: "string",
                        Description: `可选；大纲文件夹路径，缺省 "${ResponseUtil_1.AI_CREATED_FOLDER_PATH}"`
                    },
                    InitialComponents:
                    {
                        Type: "object",
                        Description: "可选；覆盖到模板组件之上的初始组件配置（按 EComponent 键浅合并）"
                    },
                    PositionOffset:
                    {
                        Type: "object",
                        Description: "可选；当 Position 由 primary 实体推断而来时，叠加在参考位置上的偏移 { X, Y, Z }"
                    },
                    LoadActor:
                    {
                        Type: "boolean",
                        Description: "可选；创建成功后是否把实体 Actor 加载到编辑器视口。缺省时自动判定：当目标关卡正是编辑器当前打开的关卡、且本次调用来自 MCP 客户端时自动加载（等价 true），否则不加载。传 true 强制加载；传 false 强制不加载。只加载、不跳镜头；仅对当前编辑器已打开的关卡生效。加载失败不影响创建结果，结果见 Data.ActorLoad（其 Source 标明是调用方显式要求 explicit，还是工具自动判定 auto）。"
                    },
                    InSleep:
                    {
                        Type: "boolean",
                        Description: '可选；是否勾选"外部触发"（写入实体数据 InSleep=true）。勾选后实体初始不创建，由任务/玩法/行为树的唤醒列表在运行时创建，因此凡是出现在唤醒配置里的实体都必须勾选。缺省（或 false）不勾选。勾选若引入新的校验错误（数据实体、配了 DataLayer/AoiGroupKey、与唤醒者 PackId 不一致等），本次创建会整体回滚、实体不予保留，并回报 INSLEEP_REJECTED 与具体错误。'
                    }
                },
                Required: []
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, EntityId, LevelId, DisplayName, FilePath, InSleep, Validation, AppliedDefaults, ActorLoad? }；InSleep 为实体最终的外部触发状态（等于调用方传入的 InSleep，未能勾选时不会走到这里，而是回 INSLEEP_REJECTED）；ActorLoad 出现即表示本次真的发生过加载：Loaded/ErrorCode/Hint 描述结果，Source=auto|explicit 说明是工具按缺省规则自动判定还是调用方显式要求；不出现表示本次没有加载（显式 LoadActor=false，或缺省且目标关卡不是当前打开的关卡）"
            }
        };
        this.evS = s?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.tvS = s?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.ovS = s?.EntityIdGenHub ?? EntityIdGeneratorHub_1.EntityIdGeneratorHub.Instance
    }
    Execute(e, t)
    {
        var t = (0, AiToolUtils_1.inferToolContext)(t; this.UvS; this.BvS);
        i = (0, AiToolUtils_1.parseOptionalNumber)(e.LevelId, "LevelId");
        if (i.Error) return i.Error;
        var r = (0, AiToolUtils_1.parseOptionalBoolean)(e.InSleep, "InSleep");
        if (r.Error) return r.Error;
        r = !0 === r.Value;
        let o = i.Value;
        if (void 0 === o)
        {
            if ("resolved" !== t.Level.Type) return (0, ResponseUtil_1.buildNeedLevelDecisionResponse)(t.Level);
            o = t.Level.LevelId
        }
        i = (0, AiToolUtils_1.parseOptionalNumber)(e.TemplateId, "TemplateId");
        if (i.Error) return i.Error;
        var i = i.Value ?? t.TemplateId;
        a = (0, AiToolUtils_1.parseVector)(e.PositionOffset);
        s = (void 0 !== e.Position ? (0, AiToolUtils_1.parseVector)(e.Position) : void 0) ?? t.ReferencePos;
        let n = s;
        if (s && a && (n = {
                X: (s.X ?? 0) + (a.X ?? 0),
                Y: (s.Y ?? 0) + (a.Y ?? 0),
                Z: (s.Z ?? 0) + (a.Z ?? 0)
            }), void 0 === i) return (0, ResponseUtil_1.buildNeedTemplateDecisionResponse)(t; this.UvS);
        if (!n) return (0, ResponseUtil_1.buildNeedPositionDecisionResponse)(t; this.BvS);
        if (!this.evS.GetLevelDataManagerById(o)) return {
            Success: !1,
            Error:
            {
                Code: "LEVEL_NOT_FOUND",
                Message: `关卡 ${o} 不存在`
            }
        };
        s = this.tvS.GetTemplateById(i);
        if (!s) return {
            Success: !1,
            Error:
            {
                Code: "TEMPLATE_NOT_FOUND",
                Message: `实体模板 ${i} 不存在`
            }
        };
        var l = this.tvS.GenTemplateComponentsDataOnAdded(s.BlueprintType, o);
        if (!l) return {
            Success: !1,
            Error:
            {
                Code: "TEMPLATE_INVALID",
                Message: `实体模板 ${i} (BlueprintType=${s.BlueprintType}) 无法生成组件数据`
            }
        };
        a = (0, AiToolUtils_1.isObject)(e.InitialComponents) ? e.InitialComponents : void 0;
        if (a)
            for (var [d, p] of Object.entries(a)) l[d] = p;
        var i = this.FvS(s, o, e.Name);
        a = this.ovS.GenOneByLevel(o);
        c = (0, AiToolUtils_1.buildTransform)(n, e.Rotation, e.Scale);
        u = "string" == typeof e.FolderPath && 0 < e.FolderPath.length ? e.FolderPath : ResponseUtil_1.AI_CREATED_FOLDER_PATH;
        E = {
            EdFolderPath: u
        };
        _ = (void 0 !== e.ParentEntityId && (_ = Number(e.ParentEntityId), Number.isFinite(_)) && (E.EdParentEntityId = _),
        {
            ObjType: "Entity",
            Id: a,
            Name: i,
            BlueprintType: s.BlueprintType,
            EdPlannedBranch: PlannedBranchOperations_1.plannedBranchOp.GetDefaultPlannedBranch(),
            ComponentsData: l,
            EdTransientData: E,
            ...c ?
            {
                Transform: c
            } :
            {}
        });
        s = this.AvS.GenEntityPath(o, a, i);
        try
        {
            this.AvS.CreateEntity(o, _, s)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "CREATE_FAILED",
                    Message: e instanceof Error ? e.message : "创建实体失败"
                }
            }
        }
        E = (0, EditorObjectUid_1.genEntityUid)(o, a);
        _ = (0, AiToolUtils_1.validateObjectAfterChange)(E; this.UvS; this.xvS);
        let T = _;
        if (r)
        {
            s = this.vCE(E, o, a, _);
            if ("Failure" in s) return s.Failure;
            T = s.Validation
        }
        _ = this.SCE(e.LoadActor, o);
        s = _.Load ? this.yCE(o, a, _.Source) : void 0;
        return {
            Success: !0,
            Data:
            {
                Uid: E,
                EntityId: a,
                LevelId: o,
                DisplayName: this.UvS.GetDisplayName(E),
                FilePath: this.UvS.GetFilePath(E),
                InSleep: r,
                Validation: T,
                ...void 0 !== s ?
                {
                    ActorLoad: s
                } :
                {},
                AppliedDefaults:
                {
                    LevelId: void 0 === e.LevelId && "resolved" === t.Level.Type,
                    TemplateId: void 0 === e.TemplateId && void 0 !== t.TemplateId,
                    Position: void 0 === e.Position && void 0 !== t.ReferencePos,
                    FolderPath: u,
                    Name: i,
                    Transform: c
                }
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [E]
            }
        }
    }
    SCE(e, t)
    {
        return void 0 !== e ?
        {
            Load: Boolean(e),
            Source: "explicit"
        } :
        {
            Load: this.BvS.IsMcpClientConnected() && this.BvS.IsLevelLoaded(t),
            Source: "auto"
        }
    }
    yCE(e, t, i)
    {
        if (this.BvS.IsInPie()) return {
            Source: i,
            Loaded: !1,
            ErrorCode: "IN_PIE",
            Hint: "当前处于 PIE 运行态，未生成编辑态 Actor；退出 PIE 后调用 focus_entity 即可显现。"
        };
        try
        {
            var r = this.BvS.FocusEntity(t, !1, e);
            return this.MCE(r, e, i)
        }
        catch (e)
        {
            return {
                Source: i,
                Loaded: !1,
                ErrorCode: "LOAD_FAILED",
                ErrorMessage: e instanceof Error ? e.message : "加载实体 Actor 失败",
                Hint: "实体已创建、数据已落盘，仅视口加载失败；可稍后调用 focus_entity 重试，或 open_level 切走再切回当前关卡整图重载。"
            }
        }
    }
    MCE(e, t, i)
    {
        i = {
            Source: i,
            Loaded: e.Loaded
        };
        return void 0 !== e.ErrorCode && (i.ErrorCode = e.ErrorCode), void 0 !== e.ErrorMessage && (i.ErrorMessage = e.ErrorMessage), void 0 !== e.Hint ? i.Hint = e.Hint : "LEVEL_NOT_OPEN" === e.ErrorCode && (i.Hint = `请先调用 open_level 切到关卡 ${t}，再调用 focus_entity 让实体显现。`), i
    }
    vCE(e, t, i, r)
    {
        var o = this.UvS.GetObjectData(e);
        return o ? (o = (0, immer_1.default)(o; e =>
        {
            e.InSleep = !0
        }); this.HvS.SaveObject(o, e); o = (0, AiToolUtils_1.validateObjectAfterChange)(e; this.UvS; this.xvS), (0, AiToolUtils_1.hasNewValidationErrors)(r, o) ? (r = (0, AiToolUtils_1.getValidationErrors)(o),
        {
            Failure: this.ECE(e, r.Items[0]?.Description ?? "施加后校验未通过"; this.ICE(t, i), r)
        }) :
        {
            Validation: o
        }) :
        {
            Failure: this.ECE(e, "创建后读不回实体数据，无法写入 InSleep"; this.ICE(t, i))
        }
    }
    ICE(e, t)
    {
        try
        {
            return this.NvS.DeleteEntity(e, t), !0
        }
        catch
        {
            return !1
        }
    }
    ECE(e, t, i, r)
    {
        return {
            Success: !1,
            Error:
            {
                Code: "INSLEEP_REJECTED",
                Message: `无法为该实体勾选外部触发（InSleep=true）：${t}；` + (i ? "本次创建已回滚，实体未保留" : `本次创建未能回滚，实体 ${e} 仍留在关卡中，请调用 delete_entity 清理`),
                ...void 0 !== r ?
                {
                    Details: r
                } :
                {}
            },
            ...i ?
            {} :
            {
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [e]
                }
            }
        }
    }
    FvS(e, t, i)
    {
        return "string" == typeof i && 0 < i.length ? i : (i = this.tvS.GetClassNameByBpType(e.BlueprintType); t = this.AvS.QueryEntityNameNumberInLevel(e.BlueprintType, t), i ? "" + i + t : "" + e.Name + t)
    }
}
exports.CreateEntityTool = CreateEntityTool;
//# sourceMappingURL=CreateEntityTool.js.map
