"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.resolveSchemeLevelId = exports.hasNewValidationErrors = exports.getValidationErrors = exports.validateObjectAfterChange = exports.fixObjectByUid = exports.checkObjectByUid = exports.inferToolContext = exports.getPrimaryContextObject = exports.clampNumber = exports.parseOptionalBoolean = exports.parseOptionalNumber = exports.buildTransform = exports.parseVector = exports.isObject = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
EntityUid_1 = require("../../../Common/Operation/EntityUid");

function isObject(e)
{
    return void 0 !== e && "object" == typeof e && !Array.isArray(e) && null !== e
}

function parseVector(e)
{
    if (isObject(e))
    {
        var r = e.X ?? e.x;
        t = e.Y ?? e.y;
        e = e.Z ?? e.z;
        if (void 0 !== r || void 0 !== t || void 0 !== e) return {
            X: Number(r ?? 0),
            Y: Number(t ?? 0),
            Z: Number(e ?? 0)
        }
    }
}

function buildTransform(e, r, t)
{
    var e = parseVector(e);
    if (e) return r = parseVector(r);
    t = parseVector(t);
    e = {
        Pos: e
    }, r && (e.Rot = r), t && (e.Scale = t), e
}

function parseOptionalNumber(e, r)
{
    return void 0 === e ?
    {} : (e = Number(e), Number.isFinite(e) ?
    {
        Value: e
    } :
    {
        Error:
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: r + " 必须为数字"
            }
        }
    })
}

function parseOptionalBoolean(e, r)
{
    return void 0 === e ?
    {} : "boolean" == typeof e ?
    {
        Value: e
    } : "true" === e ?
    {
        Value: !0
    } : "false" === e ?
    {
        Value: !1
    } :
    {
        Error:
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: r + " 必须为布尔值"
            }
        }
    }
}

function clampNumber(e, r, t, o)
{
    return "number" != typeof e || !Number.isFinite(e) || (e = Math.trunc(e)) < t ? r : o < e ? o : e
}

function getPrimaryContextObject(e)
{
    return e.PrimaryObject
}

function resolveLevelContext(e, r)
{
    r = r?.GetCurrentLevelId();
    return void 0 !== e && void 0 !== r && e !== r ?
    {
        Type: "conflict",
        PrimaryLevelId: e,
        EditorLevelId: r
    } : void 0 !== e ?
    {
        Type: "resolved",
        LevelId: e,
        Source: "primary"
    } : void 0 !== r ?
    {
        Type: "resolved",
        LevelId: r,
        Source: "editor"
    } :
    {
        Type: "none"
    }
}

function inferToolContext(e, r, t)
{
    e = getPrimaryContextObject(e);
    if (!e) return {
        Level: resolveLevelContext(void 0, t)
    };
    var o, i;
    n = {
        Uid: e.Uid,
        ObjectType: e.ObjectType,
        Level:
        {
            Type: "none"
        }
    };
    let s = void 0;
    return "Entity" === e.ObjectType ? (s = (0, EditorObjectUid_1.getLevelIdByObjUid)(e.Uid), (o = r.GetObjectData(e.Uid)) && (n.BlueprintType = o.BlueprintType, (i = r.GetEntityTemplateByBpType(o.BlueprintType)) && (n.TemplateId = i.Id; n.TemplateName = i.Name), o.Transform?.Pos && (n.ReferencePos = o.Transform.Pos), o.EdTransientData?.EdFolderPath) && (n.FolderPath = o.EdTransientData.EdFolderPath)) : "LevelPlay" === e.ObjectType ? s = (0, EditorObjectUid_1.getLevelIdByObjUid)(e.Uid) : "EntityTemplate" === e.ObjectType && (i = r.GetEntityTemplateByBpType((0, EditorObjectUid_1.getIdByUid)(e.Uid))) && (n.TemplateId = i.Id; n.TemplateName = i.Name; n.BlueprintType = i.BlueprintType);
    n.Level = resolveLevelContext(s, t), n
}

function checkObjectByUid(e, r, t, o)
{
    return "Entity" === r ? o.Check(
    {
        SchemeType: "Entity",
        Value: t,
        LevelId: (0, EntityUid_1.getLevelIdByEntityUid)(e),
        ObjectUid: e
    }) : o.Check(
    {
        SchemeType: r,
        Value: t,
        ObjectUid: e
    })
}

function fixObjectByUid(e, r, t, o)
{
    return "Entity" === r ? o.Fix(
    {
        SchemeType: "Entity",
        Value: t,
        LevelId: (0, EntityUid_1.getLevelIdByEntityUid)(e),
        ObjectUid: e
    }) : o.Fix(
    {
        SchemeType: r,
        Value: t,
        ObjectUid: e
    })
}
exports.isObject = isObject;
exports.parseVector = parseVector;
exports.buildTransform = buildTransform;
exports.parseOptionalNumber = parseOptionalNumber;
exports.parseOptionalBoolean = parseOptionalBoolean;
exports.clampNumber = clampNumber;
exports.getPrimaryContextObject = getPrimaryContextObject;
exports.inferToolContext = inferToolContext;
exports.checkObjectByUid = checkObjectByUid;
exports.fixObjectByUid = fixObjectByUid;
const validateObjectAfterChange = (e, r, t) =>
{
    var o = r.GetObjectData(e);
    r = r.GetSchemeType(e);
    if (o && r) return checkObjectByUid(e, r, o, t);
    throw new Error(`对象 ${e} 不存在`)
};

function validationItemKey(e)
{
    return JSON.stringify([e.Type, e.Description, e.FieldPath, e.FilePath])
}

function getValidationErrors(e)
{
    e = e.Items.filter(e => "error" === e.Level);
    return {
        Result: "error",
        ErrorCount: e.length,
        WarningCount: 0,
        Items: e
    }
}

function hasNewValidationErrors(e, r)
{
    var t;
    o = new Map;
    for (const s of e.Items) "error" === s.Level && (t = validationItemKey(s), o.set(t, (o.get(t) ?? 0) + 1));
    for (const a of r.Items)
        if ("error" === a.Level)
        {
            var i = validationItemKey(a);
            n = o.get(i) ?? 0;
            if (0 === n) return !0;
            o.set(i, n - 1)
        } return !1
}

function resolveSchemeLevelId(e, r)
{
    if ("Entity" === r) return (0, EntityUid_1.getLevelIdByEntityUid)(e)
}
exports.validateObjectAfterChange = validateObjectAfterChange;
exports.getValidationErrors = getValidationErrors;
exports.hasNewValidationErrors = hasNewValidationErrors;
exports.resolveSchemeLevelId = resolveSchemeLevelId;
//# sourceMappingURL=AiToolUtils.js.map
