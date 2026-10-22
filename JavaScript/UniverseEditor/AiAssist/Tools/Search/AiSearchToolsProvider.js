"use strict";
var __decorate = this && this.__decorate || function (e, r, i, o)
{
    var t;
    c = arguments.length;
    a = c < 3 ? r : null === o ? o = Object.getOwnPropertyDescriptor(r, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, r, i, o);
    else
        for (var l = e.length - 1; 0 <= l; l--)(t = e[l]) && (a = (c < 3 ? t(a) : 3 < c ? t(r, i, a) : t(r, i)) || a);
    return 3 < c && a && Object.defineProperty(r, i, a), a
};
__param = this && this.__param || function (i, o)
{
    return function (e, r)
    {
        o(e, r, i)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiSearchTool = exports.AiSearchToolsProvider = void 0;
const IAiObjectReaderService_1 = require("../../Services/IAiObjectReaderService");
IAiRelationService_1 = require("../../Services/IAiRelationService");
IAiSearchService_1 = require("../../Services/IAiSearchService");
FindEntityTemplateTool_1 = require("./FindEntityTemplateTool");
SearchFieldTool_1 = require("./SearchFieldTool");
SearchObjectTool_1 = require("./SearchObjectTool");
SearchReferenceTool_1 = require("./SearchReferenceTool");
let AiSearchToolsProvider = class AiSearchToolsProvider
{
    constructor(e, r, i)
    {
        this.nfS = e;
        this.sfS = r;
        this.KgS = i
    }
    GetTools()
    {
        return [new SearchObjectTool_1.SearchObjectTool(this.nfS), new SearchFieldTool_1.SearchFieldTool(this.nfS), new SearchReferenceTool_1.SearchReferenceTool(this.sfS), new FindEntityTemplateTool_1.FindEntityTemplateTool(this.KgS)]
    }
};
AiSearchToolsProvider = __decorate([__param(0, IAiSearchService_1.IAiSearchService), __param(1, IAiRelationService_1.IAiRelationService), __param(2, IAiObjectReaderService_1.IAiObjectReaderService)], AiSearchToolsProvider);
exports.AiSearchToolsProvider = AiSearchToolsProvider;
exports.AiSearchTool = AiSearchToolsProvider;
//# sourceMappingURL=AiSearchToolsProvider.js.map
