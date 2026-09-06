"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.selectCdnScoreFormula = exports.validateCdnScoreFormula = exports.evalCdnScoreFormulaResult = exports.evalCdnScoreFormula = exports.buildCdnScoreVars = exports.CLIENT_BUILTIN_CDN_SCORE_FORMULA_NAME = exports.CDN_SCORE_OK = void 0;
exports.CDN_SCORE_OK = "ok";
exports.CLIENT_BUILTIN_CDN_SCORE_FORMULA_NAME = "client_builtin";
const cdnScoreOpSet = new Set(["add", "div", "gt", "gte", "lt", "lte", "max", "min", "mul", "neg", "sub"]);

function buildCdnScoreVars(e)
{
    return {
        ...e
    }
}

function resolveOperand(e, r, o)
{
    return "number" == typeof e ? e : "string" != typeof e ? "bad_operand" : r.has(e) ? r.get(e) : Object.prototype.hasOwnProperty.call(o, e) ? o[e] : "missing_operand:" + e
}

function applyOp(e, r, o)
{
    switch (e)
    {
        case "add":
            return r + o;
        case "sub":
            return r - o;
        case "mul":
            return r * o;
        case "div":
            return 0 === o ? "divide_by_zero" : r / o;
        case "min":
            return Math.min(r, o);
        case "max":
            return Math.max(r, o);
        case "neg":
            return -r;
        case "gt":
            return o < r ? 1 : 0;
        case "gte":
            return o <= r ? 1 : 0;
        case "lt":
            return r < o ? 1 : 0;
        case "lte":
            return r <= o ? 1 : 0;
        default:
            return Number.NaN
    }
}

function evalCdnScoreFormula(e, r)
{
    return evalCdnScoreFormulaResult(e, r).Value ?? Number.NaN
}

function evalCdnScoreFormulaResult(e, r)
{
    var o = new Map;
    for (const s of e.Steps)
    {
        if (Object.prototype.hasOwnProperty.call(r, s.Let)) return {
            Error: "duplicate_let:" + s.Let
        };
        var t = resolveOperand(s.A, o, r);
        if ("string" == typeof t) return {
            Error: t
        };
        var n = void 0 === s.B ? 0 : resolveOperand(s.B, o, r);
        if ("string" == typeof n) return {
            Error: n
        };
        t = applyOp(s.Op, t, n);
        if ("string" == typeof t) return {
            Error: t
        };
        if (!Number.isFinite(t)) return {
            Error: "non_finite"
        };
        o.set(s.Let, t)
    }
    var a = o.has(e.Output) ? o.get(e.Output) : Object.prototype.hasOwnProperty.call(r, e.Output) ? r[e.Output] : void 0;
    return void 0 === a ?
    {
        Error: "missing_output:" + e.Output
    } : Number.isFinite(a) ?
    {
        Value: a
    } :
    {
        Error: "non_finite"
    }
}

function checkShape(e)
{
    return e && "object" == typeof e && !Array.isArray(e) && "string" == typeof e.Name && e.Name && "string" == typeof e.Output && e.Output ? "asc" !== e.Order && "desc" !== e.Order ? "bad_order" : Array.isArray(e.Steps) ? exports.CDN_SCORE_OK : "bad_steps" : "bad_shape"
}

function checkNames(e)
{
    var r = new Set;
    for (const o of e.Steps)
    {
        if (!o || "object" != typeof o || Array.isArray(o)) return "bad_step";
        if ("string" != typeof o.Let || !o.Let || r.has(o.Let)) return "bad_let:" + o.Let;
        if ("string" != typeof o.Op || !cdnScoreOpSet.has(o.Op)) return "bad_op:" + o.Op;
        if ("neg" !== o.Op && void 0 === o.B) return "missing_b:" + o.Let;
        r.add(o.Let)
    }
    return exports.CDN_SCORE_OK
}

function validateCdnScoreFormula(e)
{
    var r = checkShape(e);
    return r !== exports.CDN_SCORE_OK || (r = checkNames(e)) !== exports.CDN_SCORE_OK ? r : exports.CDN_SCORE_OK
}

function selectCdnScoreFormula(r)
{
    var e, o;
    return !r || "object" != typeof r || Array.isArray(r) ?
    {
        Formula: void 0,
        Reason: "no_config"
    } : Array.isArray(r.Candidates) ? r.Candidates.length <= 0 ?
    {
        Formula: void 0,
        Reason: "empty_candidates"
    } : void 0 === r.UsedCandidate || null === r.UsedCandidate || "" === r.UsedCandidate ?
    {
        Formula: void 0,
        Reason: "no_config"
    } : "string" != typeof r.UsedCandidate ?
    {
        Formula: void 0,
        Reason: "bad_used_candidate"
    } : void 0 === (e = r.Candidates.find(e => null !== e && "object" == typeof e && !Array.isArray(e) && e.Name === r.UsedCandidate)) ?
    {
        Formula: void 0,
        Reason: "used_not_found:" + r.UsedCandidate
    } : (o = validateCdnScoreFormula(e)) !== exports.CDN_SCORE_OK ?
    {
        Formula: void 0,
        Reason: o
    } :
    {
        Formula: e,
        Reason: exports.CDN_SCORE_OK
    } :
    {
        Formula: void 0,
        Reason: "bad_candidates"
    }
}
exports.buildCdnScoreVars = buildCdnScoreVars;
exports.evalCdnScoreFormula = evalCdnScoreFormula;
exports.evalCdnScoreFormulaResult = evalCdnScoreFormulaResult;
exports.validateCdnScoreFormula = validateCdnScoreFormula;
exports.selectCdnScoreFormula = selectCdnScoreFormula;
//# sourceMappingURL=CdnScoreFormula.js.map
