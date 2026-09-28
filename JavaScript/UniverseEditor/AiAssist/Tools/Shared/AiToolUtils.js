"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.resolveSchemeLevelId = exports.hasNewValidationErrors = exports.validateObjectAfterChange = exports.fixObjectByUid = exports.checkObjectByUid = exports.inferToolContext = exports.getPrimaryContextObject = exports.clampNumber = exports.parseOptionalNumber = exports.buildTransform = exports.parseVector = exports.isObject = void 0;
const EditorObject_1 = require("../../../Common/Operation/EditorObject");
Entity_1 = require("../../../Common/Operation/Entity");

function isObject(e)
{
    return void 0 !== e && "object" == typeof e && !Array.isArray(e) && null !== e
}

function parseVector(e)
{
    if (isObject(e))
    {
        var t = e.X ?? e.x;
        r = e.Y ?? e.y;
        e = e.Z ?? e.z;
        if (void 0 !== t || void 0 !== r || void 0 !== e) return {
            X: Number(t ?? 0),
            Y: Number(r ?? 0),
            Z: Number(e ?? 0)
        }
    }
}

function buildTransform(e, t, r)
{
    var e = parseVector(e);
    if (e) return t = parseVector(t);
    r = parseVector(r);
    e = {
        Pos: e
    }, t && (e.Rot = t), r && (e.Scale = r), e
}

function parseOptionalNumber(e, t)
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
                Message: t + " 必须为数字"
            }
        }
    })
}

function clampNumber(e, t, r, o)
{
    return "number" != typeof e || !Number.isFinite(e) || (e = Math.trunc(e)) < r ? t : o < e ? o : e
}

function getPrimaryContextObject(e)
{
    return e.PrimaryObject
}

function resolveLevelContext(e, t)
{
    t = t?.GetCurrentLevelId();
    return void 0 !== e && void 0 !== t && e !== t ?
    {
        Type: "conflict",
        PrimaryLevelId: e,
        EditorLevelId: t
    } : void 0 !== e ?
    {
        Type: "resolved",
        LevelId: e,
        Source: "primary"
    } : void 0 !== t ?
    {
        Type: "resolved",
        LevelId: t,
        Source: "editor"
    } :
    {
        Type: "none"
    }
}

function inferToolContext(e, t, r)
{
    e = getPrimaryContextObject(e);
    if (!e) return {
        Level: resolveLevelContext(void 0, r)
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
    let c = void 0;
    return "Entity" === e.ObjectType ? (c = (0, EditorObject_1.getLevelIdByObjUid)(e.Uid), (o = t.GetObjectData(e.Uid)) && (n.BlueprintType = o.BlueprintType, (i = t.GetEntityTemplateByBpType(o.BlueprintType)) && (n.TemplateId = i.Id; n.TemplateName = i.Name), o.Transform?.Pos && (n.ReferencePos = o.Transform.Pos), o.EdTransientData?.EdFolderPath) && (n.FolderPath = o.EdTransientData.EdFolderPath)) : "LevelPlay" === e.ObjectType ? c = (0, EditorObject_1.getLevelIdByObjUid)(e.Uid) : "EntityTemplate" === e.ObjectType && (i = t.GetEntityTemplateByBpType((0, EditorObject_1.getIdByUid)(e.Uid))) && (n.TemplateId = i.Id; n.TemplateName = i.Name; n.BlueprintType = i.BlueprintType);
    n.Level = resolveLevelContext(c, r), n
}

function checkObjectByUid(e, t, r, o)
{
    return "Entity" === t ? o.Check(
    {
        SchemeType: "Entity",
        Value: r,
        LevelId: (0, Entity_1.getLevelIdByEntityUid)(e),
        ObjectUid: e
    }) : o.Check(
    {
        SchemeType: t,
        Value: r,
        ObjectUid: e
    })
}

function fixObjectByUid(e, t, r, o)
{
    return "Entity" === t ? o.Fix(
    {
        SchemeType: "Entity",
        Value: r,
        LevelId: (0, Entity_1.getLevelIdByEntityUid)(e),
        ObjectUid: e
    }) : o.Fix(
    {
        SchemeType: t,
        Value: r,
        ObjectUid: e
    })
}
exports.isObject = isObject;
exports.parseVector = parseVector;
exports.buildTransform = buildTransform;
exports.parseOptionalNumber = parseOptionalNumber;
exports.clampNumber = clampNumber;
exports.getPrimaryContextObject = getPrimaryContextObject;
exports.inferToolContext = inferToolContext;
exports.checkObjectByUid = checkObjectByUid;
exports.fixObjectByUid = fixObjectByUid;
const validateObjectAfterChange = (e, t, r) =>
{
    var o = t.GetObjectData(e);
    t = t.GetSchemeType(e);
    if (o && t) return checkObjectByUid(e, t, o, r);
    throw new Error(`对象 ${e} 不存在`)
};

function validationItemKey(e)
{
    return JSON.stringify([e.Type, e.Description, e.FieldPath, e.FilePath])
}

function hasNewValidationErrors(e, t)
{
    var r;
    o = new Map;
    for (const c of e.Items) "error" === c.Level && (r = validationItemKey(c), o.set(r, (o.get(r) ?? 0) + 1));
    for (const s of t.Items)
        if ("error" === s.Level)
        {
            var i = validationItemKey(s);
            n = o.get(i) ?? 0;
            if (0 === n) return !0;
            o.set(i, n - 1)
        } return !1
}

function resolveSchemeLevelId(e, t)
{
    if ("Entity" === t) return (0, Entity_1.getLevelIdByEntityUid)(e)
}
exports.validateObjectAfterChange = validateObjectAfterChange;
exports.hasNewValidationErrors = hasNewValidationErrors;
exports.resolveSchemeLevelId = resolveSchemeLevelId;
//# sourceMappingURL=AiToolUtils.js.map
