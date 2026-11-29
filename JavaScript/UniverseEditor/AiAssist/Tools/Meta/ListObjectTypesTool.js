"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ListObjectTypesTool = void 0;
class ListObjectTypesTool
{
    constructor(e)
    {
        this.VvS = e;
        this.Definition = {
            Name: "list_object_types",
            Description: "列出当前编辑器支持的对象类型",
            Category: "meta",
            Parameters:
            {
                Type: "object",
                Properties:
                {}
            },
            Returns:
            {
                Type: "object",
                Description: "对象类型列表"
            }
        }
    }
    Execute(e)
    {
        return {
            Success: !0,
            Data:
            {
                ObjectTypes: this.VvS,
                TotalCount: this.VvS.length
            }
        }
    }
}
exports.ListObjectTypesTool = ListObjectTypesTool;
//# sourceMappingURL=ListObjectTypesTool.js.map
