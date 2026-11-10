"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FindEntityTemplateTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class FindEntityTemplateTool
{
    constructor(e)
    {
        this.KgS = e;
        this.Definition = {
            Name: "find_entity_template",
            Description: "列出实体模板（可按名称/蓝图类型关键字过滤），返回 { TemplateId, Name, BlueprintType, EntityType }；专为 create_entity 准备 TemplateId 与 BlueprintType。",
            Category: "search",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Keyword:
                    {
                        Type: "string",
                        Description: "可选；按名称或 BlueprintType 子串不区分大小写过滤"
                    },
                    MaxResults:
                    {
                        Type: "number",
                        Description: "可选；最大返回条数，默认 50，上限 200"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "{ Items, TotalCount, Truncated }"
            }
        }
    }
    Execute(e)
    {
        var t = "string" == typeof e.Keyword ? e.Keyword : void 0;
        e = (0, AiToolUtils_1.clampNumber)(e.MaxResults, 50, 1, 200);
        t = this.KgS.ListEntityTemplatesDetailed(t);
        i = t.length > e;
        return {
            Success: !0,
            Data:
            {
                Items: i ? t.slice(0, e) : t,
                TotalCount: t.length,
                Truncated: i
            }
        }
    }
}
exports.FindEntityTemplateTool = FindEntityTemplateTool;
//# sourceMappingURL=FindEntityTemplateTool.js.map
