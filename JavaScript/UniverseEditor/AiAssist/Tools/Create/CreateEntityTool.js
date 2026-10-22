"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateEntityTool = void 0;
const EditorObject_1 = require("../../../Common/Operation/EditorObject");
PlannedBranchOperations_1 = require("../../../EditorCommon/Branch/PlannedBranchOperations");
EntityTemplateManager_1 = require("../../../EditorCommon/EntityTemplateManager");
LevelDataManager_1 = require("../../../EditorCommon/LevelDataManager");
EntityIdGeneratorHub_1 = require("../../../EditorCommon/Operations/EntityIdGeneratorHub");
AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
class CreateEntityTool
{
    constructor(e, t, i, r, o)
    {
        this.WgS = e;
        this.KgS = t;
        this.QgS = i;
        this.XgS = r;
        this.Definition = {
            Name: "create_entity",
            Description: ["根据实体模板在指定关卡中创建一个新实体。", "该实体始终带 EdTransientData 标记（不依赖 UE External Actor），WP 大世界关卡与普通关卡均可使用。", '默认放入大纲文件夹 "AiCreated"，用户可后续移动。', "LevelId / TemplateId / Position 三者均可缺省：", "  - 若工具上下文 primary 是某个 Entity，将自动推断 LevelId、TemplateId（取该实体同模板）和参考 Position（参考实体附近）；", "  - 若 primary 是 LevelPlay，仅推断 LevelId；", "  - 若 primary 是 EntityTemplate，仅推断 TemplateId；", "  - 若以上均推断不出 LevelId，则回退到当前 UE 编辑器正在打开的关卡；", "  - 若参考对象所在关卡与当前编辑器打开的关卡不一致（关卡归属冲突），不会盲选；Agent 必须调用 MCP 顶层工具 ue_ask_user 让用户选择；", "  - 若 LevelId 始终无法确定，Agent 必须通过 ue_ask_user 要求用户提供关卡；", "TemplateId / Position 推断不出时，工具会返回候选项（模板列表 / 视线焦点·参考位置·原点）；Agent 必须通过 ue_ask_user 让用户选择，也允许用户手动输入。取得结果后，应带上明确参数重试本工具。"].join(" "),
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
                    }
                },
                Required: []
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, EntityId, LevelId, DisplayName, Validation, AppliedDefaults }"
            }
        };
        this.mgS = o?.LdmHub ?? LevelDataManager_1.LevelDataManagerHub.Instance;
        this.ggS = o?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance;
        this.pgS = o?.EntityIdGenHub ?? EntityIdGeneratorHub_1.EntityIdGeneratorHub.Instance
    }
    Execute(e, t)
    {
        var t = (0, AiToolUtils_1.inferToolContext)(t; this.KgS; this.XgS);
        i = (0, AiToolUtils_1.parseOptionalNumber)(e.LevelId, "LevelId");
        if (i.Error) return i.Error;
        let r = i.Value;
        if (void 0 === r)
        {
            if ("resolved" !== t.Level.Type) return (0, ResponseUtil_1.buildNeedLevelDecisionResponse)(t.Level);
            r = t.Level.LevelId
        }
        i = (0, AiToolUtils_1.parseOptionalNumber)(e.TemplateId, "TemplateId");
        if (i.Error) return i.Error;
        var i = i.Value ?? t.TemplateId;
        o = (0, AiToolUtils_1.parseVector)(e.PositionOffset);
        s = (void 0 !== e.Position ? (0, AiToolUtils_1.parseVector)(e.Position) : void 0) ?? t.ReferencePos;
        let a = s;
        if (s && o && (a = {
                X: (s.X ?? 0) + (o.X ?? 0),
                Y: (s.Y ?? 0) + (o.Y ?? 0),
                Z: (s.Z ?? 0) + (o.Z ?? 0)
            }), void 0 === i) return (0, ResponseUtil_1.buildNeedTemplateDecisionResponse)(t; this.KgS);
        if (!a) return (0, ResponseUtil_1.buildNeedPositionDecisionResponse)(t; this.XgS);
        if (!this.mgS.GetLevelDataManagerById(r)) return {
            Success: !1,
            Error:
            {
                Code: "LEVEL_NOT_FOUND",
                Message: `关卡 ${r} 不存在`
            }
        };
        s = this.ggS.GetTemplateById(i);
        if (!s) return {
            Success: !1,
            Error:
            {
                Code: "TEMPLATE_NOT_FOUND",
                Message: `实体模板 ${i} 不存在`
            }
        };
        var n = this.ggS.GenTemplateComponentsDataOnAdded(s.BlueprintType, r);
        if (!n) return {
            Success: !1,
            Error:
            {
                Code: "TEMPLATE_INVALID",
                Message: `实体模板 ${i} (BlueprintType=${s.BlueprintType}) 无法生成组件数据`
            }
        };
        o = (0, AiToolUtils_1.isObject)(e.InitialComponents) ? e.InitialComponents : void 0;
        if (o)
            for (var [l, d] of Object.entries(o)) n[l] = d;
        var i = this.efS(s, r, e.Name);
        o = this.pgS.GenOneByLevel(r);
        p = (0, AiToolUtils_1.buildTransform)(a, e.Rotation, e.Scale);
        c = "string" == typeof e.FolderPath && 0 < e.FolderPath.length ? e.FolderPath : ResponseUtil_1.AI_CREATED_FOLDER_PATH;
        T = {
            EdFolderPath: c
        };
        m = (void 0 !== e.ParentEntityId && (m = Number(e.ParentEntityId), Number.isFinite(m)) && (T.EdParentEntityId = m),
        {
            ObjType: "Entity",
            Id: o,
            Name: i,
            BlueprintType: s.BlueprintType,
            EdPlannedBranch: PlannedBranchOperations_1.plannedBranchOp.GetDefaultPlannedBranch(),
            ComponentsData: n,
            EdTransientData: T,
            ...p ?
            {
                Transform: p
            } :
            {}
        });
        s = (0, LevelDataManager_1.getEntityPathByIdAndName)(r, o, i);
        try
        {
            this.WgS.CreateEntity(r, m, s)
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
        T = (0, EditorObject_1.genEntityUid)(r, o);
        m = (0, AiToolUtils_1.validateObjectAfterChange)(T; this.KgS; this.QgS);
        return {
            Success: !0,
            Data:
            {
                Uid: T,
                EntityId: o,
                LevelId: r,
                DisplayName: this.KgS.GetDisplayName(T),
                FilePath: this.KgS.GetFilePath(T),
                Validation: m,
                AppliedDefaults:
                {
                    LevelId: void 0 === e.LevelId && "resolved" === t.Level.Type,
                    TemplateId: void 0 === e.TemplateId && void 0 !== t.TemplateId,
                    Position: void 0 === e.Position && void 0 !== t.ReferencePos,
                    FolderPath: c,
                    Name: i,
                    Transform: p
                }
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [T]
            }
        }
    }
    efS(e, t, i)
    {
        return "string" == typeof i && 0 < i.length ? i : (i = this.ggS.GetClassNameByBpType(e.BlueprintType); t = this.WgS.QueryEntityNameNumberInLevel(e.BlueprintType, t), i ? "" + i + t : "" + e.Name + t)
    }
}
exports.CreateEntityTool = CreateEntityTool;
//# sourceMappingURL=CreateEntityTool.js.map
