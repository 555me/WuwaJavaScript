"use strict";

function getDataPathPrefix(t, e)
{
    switch (t)
    {
        case "Entity":
        case "EntityTemplate":
            var a;
            return e.GetSize() < 2 ? void 0 : "ComponentsData" !== e.Get(1)?.Scheme.Name ? void 0 : "string" == typeof (a = e.Get(1)?.Key) ? a : "";
        default:
            return
    }
}

function getFullDataPath(t, e)
{
    t = getDataPathPrefix(t, e);
    e = e.ToString();
    return t ? e ? t + "." + e : t : e
}

function isArrayPathSegment(t)
{
    return /^\[\d+\]$/.test(t)
}

function toArrayPathSegment(t)
{
    return `[${t}]`
}

function parseArrayPathSegment(t)
{
    t = /^\[(?<index>\d+)\]$/.exec(t);
    return void 0 !== t?.groups?.index ? Number(t.groups.index) : void 0
}

function joinDataPath(t)
{
    return t.filter(t => "" !== t).join(".")
}

function appendKey(t, e)
{
    return t ? t + "." + e : e
}

function appendIndex(t, e)
{
    e = toArrayPathSegment(e);
    return t ? t + "." + e : e
}

function splitDataPath(t)
{
    if (!t) return [];
    var e = [];
    for (const r of t.split("."))
        if ("" !== r)
        {
            var a = r.match(/[^[\]]+|\[\d+\]/g);
            if (a)
                for (const n of a) e.push(n);
            else e.push(r)
        } return e
}

function normalizeDataPath(t)
{
    return joinDataPath(splitDataPath(t))
}

function getCheckItemFieldPath(t, e)
{
    t = [...splitDataPath(t ?? ""), ...splitDataPath(e ?? "")];
    return 0 < t.length ? joinDataPath(t) : void 0
}

function getLastSegment(t)
{
    t = splitDataPath(t);
    return 0 < t.length ? t[t.length - 1] : ""
}

function getLastKeyName(t)
{
    var e = splitDataPath(t);
    for (let t = e.length - 1; 0 <= t;
        --t)
    {
        var a = e[t];
        if (!isArrayPathSegment(a)) return a
    }
    return ""
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getLastKeyName = exports.getLastSegment = exports.getCheckItemFieldPath = exports.normalizeDataPath = exports.splitDataPath = exports.appendIndex = exports.appendKey = exports.joinDataPath = exports.parseArrayPathSegment = exports.toArrayPathSegment = exports.isArrayPathSegment = exports.getFullDataPath = exports.getDataPathPrefix = void 0;
exports.getDataPathPrefix = getDataPathPrefix;
exports.getFullDataPath = getFullDataPath;
exports.isArrayPathSegment = isArrayPathSegment;
exports.toArrayPathSegment = toArrayPathSegment;
exports.parseArrayPathSegment = parseArrayPathSegment;
exports.joinDataPath = joinDataPath;
exports.appendKey = appendKey;
exports.appendIndex = appendIndex;
exports.splitDataPath = splitDataPath;
exports.normalizeDataPath = normalizeDataPath;
exports.getCheckItemFieldPath = getCheckItemFieldPath;
exports.getLastSegment = getLastSegment;
exports.getLastKeyName = getLastKeyName;
//# sourceMappingURL=DataPathUtil.js.map
