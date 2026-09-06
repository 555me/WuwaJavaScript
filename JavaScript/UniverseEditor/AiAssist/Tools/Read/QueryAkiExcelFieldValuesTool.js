"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QueryAkiExcelFieldValuesTool = void 0;
const IAiAkiExcelService_1 = require("../../Services/IAiAkiExcelService");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class QueryAkiExcelFieldValuesTool
{
    constructor(e, i)
    {
        this.znS = e;
        this.UdS = i;
        this.Definition = {
            Name: "query_aki_excel_field_values",
            Description: ["查询对象字段对应的 AkiBase 配置候选或指定 Key 详情。字段必须是 AkiExcelKeySelectorScheme；", "工具会从真实 Scheme 推导 ExcelType，禁止自行指定表。先用 read_object 或检查结果获取含数组下标的 FieldPath；", "可根据 AvailableDetailFields 追加 IncludeFields。写入候选后应调用 validate 做完整对象检查。"].join(" "),
            Category: "read",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "对象 UID"
                    },
                    FieldPath:
                    {
                        Type: "string",
                        Description: "AkiExcel 字段的完整 DataPath"
                    },
                    Keyword:
                    {
                        Type: "string",
                        Description: "可选；按 Key、Prompt 或配置详情字段搜索"
                    },
                    Keys:
                    {
                        Type: "array",
                        Description: "可选；精确查询指定 Key，适合解释当前配置值",
                        Items:
                        {
                            Type: "number",
                            Description: "AkiExcel Key"
                        }
                    },
                    SearchFields:
                    {
                        Type: "array",
                        Description: "可选；把关键词搜索限制在指定配置列",
                        Items:
                        {
                            Type: "string",
                            Description: "配置列名"
                        }
                    },
                    IncludeFields:
                    {
                        Type: "array",
                        Description: "可选；在默认说明、备注、名称、类型字段之外额外返回的配置列",
                        Items:
                        {
                            Type: "string",
                            Description: "配置列名"
                        }
                    },
                    Offset:
                    {
                        Type: "number",
                        Description: "可选；分页偏移，默认 0"
                    }
                },
                Required: ["Uid", "FieldPath"]
            },
            Returns:
            {
                Type: "object",
                Description: "AkiBase 配置详情、可用字段和分页信息"
            }
        }
    }
    Execute(e)
    {
        var i = String(e.Uid ?? "");
        r = String(e.FieldPath ?? "");
        t = this.znS.GetObjectData(i);
        s = this.znS.GetSchemeType(i);
        if (!t || !s) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `对象 ${i} 不存在`
            }
        };
        try
        {
            return {
                Success: !0,
                Data: this.UdS.QueryFieldValues(
                {
                    ObjectUid: i,
                    SchemeType: s,
                    Value: t,
                    FieldPath: r,
                    LevelId: (0, AiToolUtils_1.resolveSchemeLevelId)(i, s),
                    Keyword: "string" == typeof e.Keyword ? e.Keyword : void 0,
                    Keys: Array.isArray(e.Keys) ? e.Keys.map(e => Number(e)) : void 0,
                    SearchFields: Array.isArray(e.SearchFields) ? e.SearchFields.map(e => String(e)) : void 0,
                    IncludeFields: Array.isArray(e.IncludeFields) ? e.IncludeFields.map(e => String(e)) : void 0,
                    Offset: "number" == typeof e.Offset ? e.Offset : void 0
                })
            }
        }
        catch (e)
        {
            if (e instanceof IAiAkiExcelService_1.AiAkiExcelFieldPathError) return {
                Success: !1,
                Error:
                {
                    Code: "FIELD_PATH_NOT_FOUND",
                    Message: e.message
                }
            };
            if (e instanceof IAiAkiExcelService_1.AiAkiExcelUnsupportedFieldError) return {
                Success: !1,
                Error:
                {
                    Code: "UNSUPPORTED_VALUE_SOURCE",
                    Message: e.message
                }
            };
            throw e
        }
    }
}
exports.QueryAkiExcelFieldValuesTool = QueryAkiExcelFieldValuesTool;
//# sourceMappingURL=QueryAkiExcelFieldValuesTool.js.map
