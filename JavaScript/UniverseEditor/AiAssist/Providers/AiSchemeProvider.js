"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiSchemeProvider = void 0;
const immer_1 = require("immer");
Util_1 = require("../../Common/Misc/Util");
BlueprintManager_1 = require("../../EditorCommon/BlueprintManager");
CheckResult_1 = require("../../EditorCommon/DataChecker/CheckResult/CheckResult");
DataCheckManager_1 = require("../../EditorCommon/DataChecker/DataCheckManager");
EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");
EntityTemplateManager_1 = require("../../EditorCommon/EntityTemplateManager");
GlobalContext_1 = require("../../EditorCommon/GlobalContext");
ComponentOp_1 = require("../../EditorCommon/Operations/ComponentOp");
SchemeRegistry_1 = require("../../EditorCommon/Scheme/SchemeRegistry");
AkiExcel_1 = require("../../EditorCommon/Scheme/Var/AkiExcel");
Type_1 = require("../../EditorCommon/Type");
IAiSchemeService_1 = require("../Services/IAiSchemeService");
DataPathUtil_1 = require("../Tools/Shared/DataPathUtil");

function assertFieldValueType(e, t, r)
{
    let a = !0;
    i = t.LogicType;
    if (t instanceof Type_1.ArrayScheme) a = Array.isArray(r);
    i = "array";
    else if (t instanceof Type_1.ObjectScheme) a = void 0 !== r && "object" == typeof r && !Array.isArray(r);
    i = "object";
    else if (t instanceof Type_1.ConstEnumScheme)
    {
        var n = Object.keys(t.NameByValue);
        n = 0 < n.length && n.every(e => Number.isFinite(Number(e)));
        i = n ? "number" : "string";
        a = typeof r === i
    }
    else switch (t.LogicType)
    {
        case "boolean":
            a = "boolean" == typeof r;
            break;
        case "number":
            a = "number" == typeof r;
            break;
        case "string":
            a = "string" == typeof r
    }
    if (!a) throw new IAiSchemeService_1.AiFieldValueTypeError(e, i)
}

function writeValueAtStackTop(t, r)
{
    var a = t.GetSize() - 1;
    i = t.Get(a);
    if (i)
    {
        let e = a;
        for (var n = i.Value; 0 <= e - 1 && t.Get(e - 1)?.Value === n;) --e;
        a = t.Get(e);
        i = t.Get(e - 1);
        i?.Value && a && void 0 !== a.Key && (i.Value[a.Key] = r)
    }
}

function getSchemeByDataPath(e, i, n)
{
    let o = void 0;
    l = !1;
    return SchemeRegistry_1.schemeRegistry.GetScheme(i).StartIterator(e, (e, t, r, a) =>
    {
        return l ? Type_1.EIteratorResult.Break : (0, DataPathUtil_1.getFullDataPath)(i, a) === n ? (o = t; l = !0, Type_1.EIteratorResult.Break) : Type_1.EIteratorResult.None
    }), o
}

function getValueByDataPath(e, i, n)
{
    let o = void 0;
    l = !1;
    return SchemeRegistry_1.schemeRegistry.GetScheme(i).StartIterator(e, (e, t, r, a) =>
    {
        return l ? Type_1.EIteratorResult.Break : (0, DataPathUtil_1.getFullDataPath)(i, a) === n ? (o = e; l = !0, Type_1.EIteratorResult.Break) : Type_1.EIteratorResult.None
    }), o
}

function tryGetValueByDataPath(e, i, n)
{
    let o = void 0;
    l = !1;
    return SchemeRegistry_1.schemeRegistry.GetScheme(i).StartIterator(e, (e, t, r, a) =>
    {
        return l ? Type_1.EIteratorResult.Break : (0, DataPathUtil_1.getFullDataPath)(i, a) === n ? (o = e; l = !0, Type_1.EIteratorResult.Break) : Type_1.EIteratorResult.None
    }),
    {
        Found: l,
        Value: o
    }
}

function convertCheckResultToSummary(e)
{
    let t = "pass";
    r = (e.Result & Type_1.ECheckResult.HasError ? t = "error" : e.Result & Type_1.ECheckResult.HasWarning && (t = "warning"), 0);
    a = 0;
    e = e.Items.map(e =>
    {
        let t = "tip";
        switch (e.Level)
        {
            case "Error":
                t = "error", r++;
                break;
            case "Warning":
                t = "warning", a++
        }
        return {
            Level: t,
            Type: e.Type?.toString(),
            Description: e.Description,
            FieldPath: (0, DataPathUtil_1.getCheckItemFieldPath)(e.EditorReference?.DataPath, e.ExtendedDataPath),
            FilePath: e.FilePath
        }
    });
    return {
        Result: t,
        ErrorCount: r,
        WarningCount: a,
        Items: e
    }
}

function convertFixResult(e)
{
    switch (e)
    {
        case "fixed":
            return "fixed";
        case "canNotFixed":
            return "error";
        default:
            return "nothing"
    }
}

function fixEntityData(e, t)
{
    var r = BlueprintManager_1.blueprintManager.GetEntityTypeByBpType(e.BlueprintType);
    if (!r) return {
        Result: "error",
        Data: e
    };
    e = (0, Util_1.deepCopyData)(e);
    GlobalContext_1.globalContext.Push("EntityData", e), GlobalContext_1.globalContext.Push("LevelId", t);
    let a = 0;
    try
    {
        a = ComponentOp_1.componentOp.FixComponentsData(t, r, e.ComponentsData,
        {
            Type: "Entity",
            EntityIds: [e.Id],
            LevelId: t,
            ContextBranch: e.EdPlannedBranch ?? (0, Util_1.getWorkspaceBranch)()
        })
    }
    finally
    {
        GlobalContext_1.globalContext.Pop("LevelId"), GlobalContext_1.globalContext.Pop("EntityData")
    }
    return {
        Result: 0 < a ? "fixed" : "nothing",
        Data: e
    }
}

function fixEntityTemplateData(e, t)
{
    e = (0, Util_1.deepCopyData)(e);
    return {
        Result: convertFixResult(t.Fix(e)),
        Data: e
    }
}

function collectSchemeMetadata(e, t)
{
    if (!(e instanceof Type_1.ObjectScheme)) return [];
    var r;
    a = [];
    for (const i in e.Fields)
    {
        const n = e.Fields[i];
        n && (r = {
            Key: i,
            Name: n.Name || i,
            CnName: n.CnName || "",
            RenderType: n.RenderType,
            LogicType: n.LogicType,
            Optional: n.Optional ?? !1,
            Tip: n.Tip
        }, n instanceof Type_1.EnumScheme && (r.EnumOptions = n.Names.map((e, t) => (
        {
            Value: String(e),
            Label: n.CnNames[t] ?? String(e)
        }))), n instanceof AkiExcel_1.AkiExcelKeySelectorScheme && (r.ValueSource = {
            Type: "AkiExcel",
            ExcelType: n.ExcelType
        }), 0 < t && (n instanceof Type_1.ObjectScheme ? r.Children = collectSchemeMetadata(n, t - 1) : n instanceof Type_1.ArrayScheme && n.Element instanceof Type_1.ObjectScheme && (r.Children = collectSchemeMetadata(n.Element, t - 1))), a.push(r))
    }
    return a
}
class AiSchemeProvider
{
    constructor(e)
    {
        this.vnS = e?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance
    }
    xnS(e, t, r, a)
    {
        if ("Entity" !== e || void 0 === r) return a();
        GlobalContext_1.globalContext.Push("EntityData", t), GlobalContext_1.globalContext.Push("LevelId", r);
        try
        {
            return a()
        }
        finally
        {
            GlobalContext_1.globalContext.Pop("LevelId"), GlobalContext_1.globalContext.Pop("EntityData")
        }
    }
    GetScheme(e)
    {
        return SchemeRegistry_1.schemeRegistry.GetScheme(e)
    }
    GetFieldSchemeByPath(e)
    {
        return this.xnS(e.SchemeType, e.Value, e.LevelId, () => getSchemeByDataPath(e.Value, e.SchemeType, e.FieldPath))
    }
    GetFieldValue(e)
    {
        return this.xnS(e.SchemeType, e.Value, e.LevelId, () => getValueByDataPath(e.Value, e.SchemeType, e.FieldPath))
    }
    TryGetFieldValue(e)
    {
        return this.xnS(e.SchemeType, e.Value, e.LevelId, () => tryGetValueByDataPath(e.Value, e.SchemeType, e.FieldPath))
    }
    SetFieldValue(e)
    {
        const n = e.SchemeType;
        o = e.FieldPath;
        l = e.NewValue;
        var t = (0, DataPathUtil_1.splitDataPath)(o);
        const c = t[t.length - 1];
        u = (0, DataPathUtil_1.joinDataPath)(t.slice(0, -1));
        let y = !1;
        t = this.xnS(n, e.Value, e.LevelId, () => (0, immer_1.default)(e.Value; e =>
        {
            SchemeRegistry_1.schemeRegistry.GetScheme(n).StartIterator(e, (e, t, r, a) =>
            {
                var i;
                return y ? Type_1.EIteratorResult.Break : (i = (0, DataPathUtil_1.getFullDataPath)(n, a)) === o ? (assertFieldValueType(o, t, l), writeValueAtStackTop(a, l); y = !0, Type_1.EIteratorResult.Break) : i === u && void 0 !== c && !(0, DataPathUtil_1.isArrayPathSegment)(c) && t instanceof Type_1.ObjectScheme && void 0 !== t.Fields[c] && void 0 !== e && "object" == typeof e && null !== e && !Array.isArray(e) && void 0 === e[c] ? (assertFieldValueType(o, t.Fields[c], l), e[c] = l; y = !0, Type_1.EIteratorResult.Break) : Type_1.EIteratorResult.None
            })
        }));
        if (y) return t;
        throw new IAiSchemeService_1.AiFieldPathNotFoundError(o)
    }
    RemoveFieldValue(e)
    {
        const n = (0, DataPathUtil_1.splitDataPath)(e.FieldPath);
        o = n[n.length - 1];
        if (void 0 !== o && !(0, DataPathUtil_1.isArrayPathSegment)(o) && this.TryGetFieldValue(e).Found)
        {
            let i = !1;
            var t = (0, immer_1.default)(e.Value; e =>
            {
                let t = e;
                for (const a of n.slice(0, -1))
                {
                    if (void 0 === t || null === t || "object" != typeof t) return;
                    var r = (0, DataPathUtil_1.isArrayPathSegment)(a) ? (0, DataPathUtil_1.parseArrayPathSegment)(a) : void 0;
                    t = t[r ?? a]
                }
                void 0 !== t && null !== t && "object" == typeof t && o in t && (i = Reflect.deleteProperty(t, o))
            });
            if (i) return t
        }
        throw new IAiSchemeService_1.AiFieldPathNotFoundError(e.FieldPath)
    }
    Check(e)
    {
        var t = SchemeRegistry_1.schemeRegistry.GetScheme(e.SchemeType);
        r = new CheckResult_1.CheckResult(DataCheckManager_1.DataCheckManager.Instance.CheckOption);
        a = "Entity" === e.SchemeType;
        if (a)
        {
            if (void 0 === e.LevelId) throw new Error("AiSchemeProvider.Check: SchemeType === Entity 时必须传入 LevelId");
            GlobalContext_1.globalContext.Push("EntityData", e.Value), GlobalContext_1.globalContext.Push("LevelId", e.LevelId)
        }
        try
        {
            t.Check(e.Value, r, void 0)
        }
        finally
        {
            a && (GlobalContext_1.globalContext.Pop("LevelId"), GlobalContext_1.globalContext.Pop("EntityData"))
        }
        t = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjFilePath(e.ObjectUid);
        if (t) return DataCheckManager_1.DataCheckManager.Instance.RecordCheckResult(r,
        {
            Key: e.ObjectUid,
            Source: "agent-recheck",
            Target:
            {
                Scope: "object",
                Uid: e.ObjectUid,
                FilePath: t
            }
        }), convertCheckResultToSummary(r);
        throw new Error(`AiSchemeProvider.Check: 找不到对象 ${e.ObjectUid} 的文件路径`)
    }
    Fix(e)
    {
        if ("Entity" === e.SchemeType)
        {
            if (void 0 === e.LevelId) throw new Error("AiSchemeProvider.Fix: SchemeType === Entity 时必须传入 LevelId");
            return fixEntityData(e.Value, e.LevelId)
        }
        if ("EntityTemplate" === e.SchemeType) return fixEntityTemplateData(e.Value; this.vnS);
        var t = SchemeRegistry_1.schemeRegistry.GetScheme(e.SchemeType);
        e = (0, Util_1.deepCopyData)(e.Value);
        try
        {
            return {
                Result: convertFixResult(t.Fix(e)),
                Data: e
            }
        }
        catch
        {
            return {
                Result: "error",
                Data: e
            }
        }
    }
    GetMetadata(e; t = 1)
    {
        return collectSchemeMetadata(SchemeRegistry_1.schemeRegistry.GetScheme(e), t)
    }
}
exports.AiSchemeProvider = AiSchemeProvider;
//# sourceMappingURL=AiSchemeProvider.js.map
