"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateQuestTool = void 0;
const GlobalSchemeContext_1 = require("../../../EditorCommon/GlobalSchemeContext");
QuestManager_1 = require("../../../EditorCommon/QuestManager");
Quest_1 = require("../../../EditorCommon/Scheme/Var/Quest");
IQuest_1 = require("../../../Interface/IQuest");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class CreateQuestTool
{
    constructor(e, t, s, i, r, o, n)
    {
        this.WgS = e;
        this.KgS = t;
        this.QgS = s;
        this.YgS = i;
        this.zgS = r;
        this.JgS = o;
        this.eXn = n;
        this.Definition = {
            Name: "create_quest",
            Description: ["创建一个新任务（Quest）并保存到指定 QuestList 文件。", "任务 Id 由 QuestIdGenerator 自动分配，调用方无需也不应传入 Id。", "任务自动包含 questScheme.CreateDefault() 提供的全部必填字段。", "QuestListPath 缺省时，工具返回候选列表；Agent 必须调用 MCP 顶层工具 ue_ask_user 让用户选择，再带上所选路径重试。"].join(" "),
            Category: "create",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Key:
                    {
                        Type: "string",
                        Description: "任务尾号（必填）"
                    },
                    Type:
                    {
                        Type: "number",
                        Description: "可选；任务类型枚举（EQuest）"
                    },
                    RegionId:
                    {
                        Type: "number",
                        Description: "可选；任务区域枚举（EQuestRegion）"
                    },
                    DungeonId:
                    {
                        Type: "number",
                        Description: "可选；副本 Id"
                    },
                    ChapterId:
                    {
                        Type: "number",
                        Description: "可选；任务章节 Id"
                    },
                    EdTidName:
                    {
                        Type: "string",
                        Description: "可选；编辑器侧任务名"
                    },
                    EdTidDesc:
                    {
                        Type: "string",
                        Description: "可选；编辑器侧任务描述"
                    },
                    QuestListPath:
                    {
                        Type: "string",
                        Description: "可选；目标 QuestList Json 文件绝对路径"
                    }
                },
                Required: ["Key"]
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, Id, QuestListPath, DisplayName, FilePath, Validation, AppliedDefaults }"
            }
        }
    }
    Execute(s, e)
    {
        const i = this.YgS(s.Key);
        if (!i) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "Key 不能为空"
            }
        };
        const r = (0, AiToolUtils_1.parseOptionalNumber)(s.Type, "Type");
        if (r.Error) return r.Error;
        const o = (0, AiToolUtils_1.parseOptionalNumber)(s.RegionId, "RegionId");
        if (o.Error) return o.Error;
        const n = (0, AiToolUtils_1.parseOptionalNumber)(s.DungeonId, "DungeonId");
        if (n.Error) return n.Error;
        const u = (0, AiToolUtils_1.parseOptionalNumber)(s.ChapterId, "ChapterId");
        if (u.Error) return u.Error;
        var t = this.YgS(s.QuestListPath);
        if (void 0 === t) return e = this.zgS(e);
        this.JgS("create_quest", "QuestListPath", e, "任务");
        const a = t;
        c = QuestManager_1.QuestIdGenerator.Instance.GenOne();
        e = {
            Type: "Quest",
            QuestId: c,
            Path: a,
            ContextBranch: this.eXn()
        };
        let d = void 0;
        h = void 0;
        try
        {
            d = GlobalSchemeContext_1.globalSchemeContexts.WithContext(
            {
                Type: "root",
                Root: e
            }, () =>
            {
                var e = Quest_1.questScheme.CreateDefault();
                t = (e.Id = c; e.Key = i; e.Type = r.Value ?? IQuest_1.defaultQuestType; e.RegionId = o.Value ?? 100, void 0 !== n.Value && (e.DungeonId = n.Value), void 0 !== u.Value && (e.ChapterId = u.Value); this.YgS(s.EdTidName));
                t = (void 0 !== t && (e.EdTidName = t); this.YgS(s.EdTidDesc));
                return void 0 !== t && (e.EdTidDesc = t);
                h = e;
                this.WgS.CreateQuest(a, e)
            })
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "CREATE_FAILED",
                    Message: e instanceof Error ? e.message : "创建任务失败"
                }
            }
        }
        t = (0, AiToolUtils_1.validateObjectAfterChange)(d.Uid; this.KgS; this.QgS);
        return {
            Success: !0,
            Data:
            {
                Uid: d.Uid,
                Id: d.Id,
                QuestListPath: a,
                DisplayName: this.KgS.GetDisplayName(d.Uid),
                FilePath: this.KgS.GetFilePath(d.Uid),
                Validation: t,
                AppliedDefaults:
                {
                    Type: h.Type,
                    RegionId: h.RegionId,
                    DungeonId: h.DungeonId,
                    HasDefaultBehaviorTree: void 0 !== h.Tree && void 0 !== h.Tree.Root
                }
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [d.Uid]
            }
        }
    }
}
exports.CreateQuestTool = CreateQuestTool;
//# sourceMappingURL=CreateQuestTool.js.map
