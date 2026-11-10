"use strict";
var __decorate = this && this.__decorate || function (e, r, i, t)
{
    var c;
    o = arguments.length;
    a = o < 3 ? r : null === t ? t = Object.getOwnPropertyDescriptor(r, i) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, r, i, t);
    else
        for (var n = e.length - 1; 0 <= n; n--)(c = e[n]) && (a = (o < 3 ? c(a) : 3 < o ? c(r, i, a) : c(r, i)) || a);
    return 3 < o && a && Object.defineProperty(r, i, a), a
};
__param = this && this.__param || function (i, t)
{
    return function (e, r)
    {
        t(e, r, i)
    }
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiAkiExcelProvider = void 0;
const AkiExcel_1 = require("../../EditorCommon/Scheme/Var/AkiExcel");
TableParserRegister_1 = require("../../EditorCommon/TableParsers/TableParserRegister");
IAiAkiExcelService_1 = require("../Services/IAiAkiExcelService");
IAiSchemeService_1 = require("../Services/IAiSchemeService");
PAGE_SIZE = 50;

function clampInteger(e, r, i, t)
{
    return void 0 !== e && Number.isFinite(e) ? Math.min(t, Math.max(i, Math.trunc(e))) : r
}

function createQueryItem(r, e, i)
{
    var t = Object.fromEntries(Object.entries(r.Fields).filter(([e]) => !i.has(e)));
    return {
        Key: r.Key,
        Prompt: r.Prompt,
        Fields: t,
        MissingFields: e.filter(e => !r.AvailableFields.includes(e)),
        Source: r.Source
    }
}
let AiAkiExcelProvider = class AiAkiExcelProvider
{
    constructor(e, r)
    {
        this.QgS = e;
        this.gIS = r?.DataSource ?? (0, TableParserRegister_1.getTableParser)("ExcelToKeyPromptPair")
    }
    QueryFieldValues(e)
    {
        const i = this.QgS.GetFieldSchemeByPath(e);
        if (!i) throw new IAiAkiExcelService_1.AiAkiExcelFieldPathError(e.FieldPath);
        if (!(i instanceof AkiExcel_1.AkiExcelKeySelectorScheme)) throw new IAiAkiExcelService_1.AiAkiExcelUnsupportedFieldError(e.FieldPath);
        var r = Array.from(new Set([...e.IncludeFields ?? [], ...e.SearchFields ?? []]));
        r = this.gIS.GetCandidateSnapshot(i.ExcelType, r, i.PromptCustomizer, i.KeyFilter ? (e, r) => i.KeyFilter(e, r, i) : void 0);
        const t = e.Keys ? new Set(e.Keys) : void 0;
        c = e.Keyword?.trim().toLowerCase();
        o = e.SearchFields ? new Set(e.SearchFields) : void 0;
        var a = r.filter(e => !(t && !t.has(e.Key)) && (!c || !(String(e.Key) !== c && !String(e.Key).startsWith(c) && !e.Prompt.toLowerCase().includes(c)) || Object.entries(e.Fields).some(([e, r]) => (!o || o.has(e)) && r.toLowerCase().includes(c))));
        n = clampInteger(e.Offset, 0, 0, Number.MAX_SAFE_INTEGER);
        s = a.slice(n, n + PAGE_SIZE);
        const l = e.IncludeFields ?? [];
        u = new Set((e.SearchFields ?? []).filter(e => !l.includes(e)));
        e = s.map(e => createQueryItem(e, l, u));
        s = new Set(r.flatMap(e => e.AvailableFields));
        r = Array.from(s).sort((e, r) => e.localeCompare(r));
        s = n + e.length < a.length;
        return {
            ExcelType: i.ExcelType,
            Items: e,
            AvailableDetailFields: r,
            Pagination:
            {
                Total: a.length,
                Returned: e.length,
                HasMore: s,
                NextOffset: s ? n + e.length : void 0
            }
        }
    }
};
AiAkiExcelProvider = __decorate([__param(0, IAiSchemeService_1.IAiSchemeService)], AiAkiExcelProvider);
exports.AiAkiExcelProvider = AiAkiExcelProvider;
//# sourceMappingURL=AiAkiExcelProvider.js.map
