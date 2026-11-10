"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReadSchemeMetadataTool = void 0;
class ReadSchemeMetadataTool
{
    constructor(e)
    {
        this.QgS = e;
        this.Definition = {
            Name: "read_scheme_metadata",
            Description: "读取 Scheme 元数据",
            Category: "read",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    SchemeType:
                    {
                        Type: "string",
                        Description: "Scheme 类型"
                    }
                },
                Required: ["SchemeType"]
            },
            Returns:
            {
                Type: "object",
                Description: "Scheme 元数据"
            }
        }
    }
    Execute(e)
    {
        var t = String(e.SchemeType ?? "");
        return {
            Success: !0,
            Data:
            {
                SchemeType: t,
                Fields: this.QgS.GetMetadata(t, e.RecursiveDepth)
            }
        }
    }
}
exports.ReadSchemeMetadataTool = ReadSchemeMetadataTool;
//# sourceMappingURL=ReadSchemeMetadataTool.js.map
