"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateLevelPlayTool = void 0;
const GlobalSchemeContext_1 = require("../../../EditorCommon/GlobalSchemeContext");
LevelPlayManager_1 = require("../../../EditorCommon/LevelPlayManager");
LevelPlay_1 = require("../../../EditorCommon/Scheme/Var/LevelPlay");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class CreateLevelPlayTool
{
    constructor(e, t, i, l, o, s, a)
    {
        this.YnS = e;
        this.znS = t;
        this.JnS = i;
        this.esS = l;
        this.rsS = o;
        this.isS = s;
        this.eXn = a;
        this.Definition = {
            Name: "create_level_play",
            Description: "创建一个新玩法（LevelPlay）并保存到指定 LevelPlayList 文件。",
            Category: "create",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Key:
                    {
                        Type: "string",
                        Description: "玩法内部名称（必填）"
                    },
                    LevelId:
                    {
                        Type: "number",
                        Description: "可选；玩法所属关卡 Id"
                    },
                    EdTidName:
                    {
                        Type: "string",
                        Description: "可选；玩法对外名称"
                    },
                    LevelPlayListPath:
                    {
                        Type: "string",
                        Description: "可选；目标 LevelPlayList Json 文件绝对路径"
                    }
                },
                Required: ["Key"]
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, Id, LevelId, LevelPlayListPath, DisplayName, FilePath, Validation, AppliedDefaults }"
            }
        }
    }
    Execute(i, e)
    {
        const l = this.esS(i.Key);
        if (!l) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "Key 不能为空"
            }
        };
        var t = (0, AiToolUtils_1.inferToolContext)(e; this.znS);
        t = "resolved" === t.Level.Type ? t.Level.LevelId : void 0;
        o = (0, AiToolUtils_1.parseOptionalNumber)(i.LevelId, "LevelId");
        if (o.Error) return o.Error;
        const s = o.Value ?? t;
        o = this.esS(i.LevelPlayListPath);
        if (void 0 === o) return e = this.rsS(e);
        this.isS("create_level_play", "LevelPlayListPath", e, "玩法");
        const a = o;
        r = LevelPlayManager_1.LevelPlayIdGenerator.Instance.GenOne();
        e = {
            Type: "LevelPlay",
            LevelPlayId: r,
            LevelId: s ?? 0,
            Path: a,
            ContextBranch: this.eXn()
        };
        let v = void 0;
        d = void 0;
        try
        {
            v = GlobalSchemeContext_1.globalSchemeContexts.WithContext(
            {
                Type: "root",
                Root: e
            }, () =>
            {
                var e = LevelPlay_1.levelPlayScheme.CreateDefault();
                t = (e.Id = r; e.Key = l, void 0 !== s && (e.LevelId = s); this.esS(i.EdTidName));
                return void 0 !== t && (e.EdTidName = t);
                d = e;
                this.YnS.CreateLevelPlay(a, e)
            })
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "CREATE_FAILED",
                    Message: e instanceof Error ? e.message : "创建玩法失败"
                }
            }
        }
        o = (0, AiToolUtils_1.validateObjectAfterChange)(v.Uid; this.znS; this.JnS);
        return {
            Success: !0,
            Data:
            {
                Uid: v.Uid,
                Id: v.Id,
                LevelId: d.LevelId,
                LevelPlayListPath: a,
                DisplayName: this.znS.GetDisplayName(v.Uid),
                FilePath: this.znS.GetFilePath(v.Uid),
                Validation: o,
                AppliedDefaults:
                {
                    LevelId: void 0 === i.LevelId && void 0 !== t,
                    HasDefaultBehaviorTree: void 0 !== d.Tree && void 0 !== d.Tree.Root
                }
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [v.Uid]
            }
        }
    }
}
exports.CreateLevelPlayTool = CreateLevelPlayTool;
//# sourceMappingURL=CreateLevelPlayTool.js.map
