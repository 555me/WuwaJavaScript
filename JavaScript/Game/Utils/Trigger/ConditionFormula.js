"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i)
{
    var s;
    a = arguments.length;
    h = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, r, i);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (a < 3 ? s(h) : 3 < a ? s(e, r, h) : s(e, r)) || h);
    return 3 < a && h && Object.defineProperty(e, r, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Formula = void 0;
const Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
class Lexer
{
    constructor(t)
    {
        this.ygr = t;
        this.cC = 0
    }
    Tokenize()
    {
        for (var t = []; this.cC < this.ygr.length;)
        {
            var e = this.ygr[this.cC];
            if (/\d/.test(e)) t.push(this.Igr());
            else if (/[a-zA-Z]/.test(e)) t.push(this.Tgr());
            else if (/['"`]/.test(e)) t.push(this.Lgr());
            else if (/\+|-|\*|\/|%|>|<|=|!|&|\|/.test(e)) t.push(this.Dgr());
            else
            {
                if ("," === e) t.push(
                {
                    TokenType: 5,
                    TokenString: ","
                });
                else if ("(" === e) t.push(
                {
                    TokenType: 6,
                    TokenString: "("
                });
                else if (")" === e) t.push(
                {
                    TokenType: 7,
                    TokenString: ")"
                });
                else if ("[" === e) t.push(
                {
                    TokenType: 8,
                    TokenString: "["
                });
                else if ("]" === e) t.push(
                {
                    TokenType: 9,
                    TokenString: "]"
                });
                else if (!/\s/.test(e)) throw new Error("Invalid character: " + e);
                this.cC++
            }
        }
        return t.push(
        {
            TokenType: 10,
            TokenString: ""
        }), t
    }
    Igr()
    {
        let t = "";
        for (; this.cC < this.ygr.length && /\d/.test(this.ygr[this.cC]);) t += this.ygr[this.cC];
        this.cC++;
        if ("." === this.ygr[this.cC])
            for (t += "."; this.cC++; this.cC < this.ygr.length && /\d/.test(this.ygr[this.cC]);) t += this.ygr[this.cC];
        this.cC++;
        return {
            TokenType: 0,
            TokenString: t
        }
    }
    Tgr()
    {
        let t = "";
        for (; this.cC < this.ygr.length && /[a-zA-Z0-9]/.test(this.ygr[this.cC]);) t += this.ygr[this.cC++];
        return "TRUE" === t || "FALSE" === t ?
        {
            TokenType: 1,
            TokenString: t.toLowerCase()
        } : "AND" === t ?
        {
            TokenType: 4,
            TokenString: "&&"
        } : "OR" === t ?
        {
            TokenType: 4,
            TokenString: "||"
        } : "XOR" === t ?
        {
            TokenType: 4,
            TokenString: "!="
        } : "NOT" === t ?
        {
            TokenType: 4,
            TokenString: "!"
        } :
        {
            TokenType: 3,
            TokenString: t
        }
    }
    Lgr()
    {
        var t = this.ygr[this.cC++];
        let e = "";
        for (; this.cC < this.ygr.length;)
        {
            var r = this.ygr[this.cC++];
            if (r === t) return {
                TokenType: 2,
                TokenString: e
            };
            e += r
        }
        throw new Error("Invalid string: " + e)
    }
    Dgr()
    {
        let t = "";
        for (; this.cC < this.ygr.length && /\+|-|\*|\/|%|>|<|=|!|&|\|/.test(this.ygr[this.cC]);) t += this.ygr[this.cC];
        this.cC++;
        return {
            TokenType: 4,
            TokenString: t
        }
    }
}
class Parser
{
    constructor(t)
    {
        this.Ugr = t;
        this.Rgr = "";
        this.cC = 0
    }
    Parse(t)
    {
        this.Rgr = t;
        var e = this.Agr();
        if (this.cC !== this.Ugr.length - 1) throw new Error("Unexpected token when parsing expression " + t);
        return e
    }
    Agr()
    {
        return this.Pgr()
    }
    Pgr()
    {
        let t = this.xgr();
        for (; this.wgr("||");)
        {
            var e = this.Bgr().TokenString;
            r = this.xgr();
            t = {
                NodeType: 5,
                Operator: e,
                Args: [t, r]
            }
        }
        return t
    }
    xgr()
    {
        let t = this.bgr();
        for (; this.wgr("&&");)
        {
            var e = this.Bgr().TokenString;
            r = this.bgr();
            t = {
                NodeType: 5,
                Operator: e,
                Args: [t, r]
            }
        }
        return t
    }
    bgr()
    {
        let t = this.qgr();
        for (; this.wgr("==", "!=");)
        {
            var e = this.Bgr().TokenString;
            r = this.qgr();
            t = {
                NodeType: 5,
                Operator: e,
                Args: [t, r]
            }
        }
        return t
    }
    qgr()
    {
        let t = this.Ggr();
        for (; this.wgr(">", ">=", "<", "<=");)
        {
            var e = this.Bgr().TokenString;
            r = this.Ggr();
            t = {
                NodeType: 5,
                Operator: e,
                Args: [t, r]
            }
        }
        return t
    }
    Ggr()
    {
        let t = this.Ngr();
        for (; this.wgr("+", "-");)
        {
            var e = this.Bgr().TokenString;
            r = this.Ngr();
            t = {
                NodeType: 5,
                Operator: e,
                Args: [t, r]
            }
        }
        return t
    }
    Ngr()
    {
        let t = this.Ogr();
        for (; this.wgr("*", "/", "%");)
        {
            var e = this.Bgr().TokenString;
            r = this.Ogr();
            t = {
                NodeType: 5,
                Operator: e,
                Args: [t, r]
            }
        }
        return t
    }
    Ogr()
    {
        return this.wgr("+", "-", "!") ?
        {
            NodeType: 6,
            Operator: this.Bgr().TokenString,
            Args: [this.Ogr()]
        } : this.kgr()
    }
    kgr()
    {
        var e = this.Fgr();
        if (0 === e.TokenType) return this.Vgr(), e.TokenString.includes(".") ?
        {
            NodeType: 0,
            Value: parseFloat(e.TokenString)
        } : 10 < e.TokenString.length ?
        {
            NodeType: 0,
            Value: BigInt(e.TokenString)
        } :
        {
            NodeType: 0,
            Value: parseInt(e.TokenString)
        };
        if (1 === e.TokenType) return this.Vgr(),
        {
            NodeType: 1,
            Value: "true" === e.TokenString
        };
        if (2 === e.TokenType) return this.Vgr(),
        {
            NodeType: 2,
            Value: e.TokenString
        };
        if (3 === e.TokenType)
        {
            var r = e.TokenString;
            if (this.Vgr(); this.Hgr(6)) return this.jgr(r);
            let t = {
                NodeType: 4,
                Value: r
            };
            for (; this.Hgr(8);)
            {
                var i = this.Agr();
                this.Wgr(9, "Expected ']' after array when parsing expression " + this.Rgr);
                t = {
                    NodeType: 9,
                    Value: t,
                    Index: i
                }
            }
            return t
        }
        if (this.Hgr(6)) return r = this.Agr();
        this.Wgr(7, "Expected ')' after expression when parsing " + this.Rgr),
        {
            NodeType: 8,
            Value: r
        };
        if (this.Hgr(8)) return this.Kgr();
        throw new Error(e.TokenString + " when parsing expression " + this.Rgr)
    }
    jgr(t)
    {
        var e = [];
        if (!this.Ii(7))
            for (; e.push(this.Agr()); this.Hgr(5););
        return this.Wgr(7, "Expected ')' after arguments when parsing expression " + this.Rgr),
        {
            NodeType: 7,
            Value: t,
            Args: e
        }
    }
    Kgr()
    {
        var t = [];
        if (!this.Ii(9))
            for (; t.push(this.Agr()); this.Hgr(5););
        this.Wgr(9, "Expected ']' after array when parsing expression " + this.Rgr);
        let e = {
            NodeType: 3,
            Value: t
        };
        for (; this.Hgr(8);)
        {
            var r = this.Agr();
            this.Wgr(9, "Expected ']' after array when parsing expression " + this.Rgr);
            e = {
                NodeType: 9,
                Value: e,
                Index: r
            }
        }
        return e
    }
    Hgr(...t)
    {
        for (const e of t)
            if (this.Ii(e)) return this.Vgr(), !0;
        return !1
    }
    wgr(...t)
    {
        for (const e of t)
            if (this.Ii(4) && this.Fgr().TokenString === e) return this.Vgr(), !0;
        return !1
    }
    Wgr(t, e)
    {
        if (!this.Ii(t)) throw new Error(e);
        this.Vgr()
    }
    Ii(t)
    {
        return !this.Qgr() && this.Fgr().TokenType === t
    }
    Vgr()
    {
        return this.Qgr() || this.cC++;
        this.Bgr()
    }
    Qgr()
    {
        return 10 === this.Fgr().TokenType
    }
    Fgr()
    {
        return this.Ugr[this.cC]
    }
    Bgr()
    {
        return this.Ugr[this.cC - 1]
    }
}
class FormulaCacheManager
{
    static Acquire(t)
    {
        var e = this.ve.get(t);
        return e ? (e.RefCount++, e.Ast) : (e = new Lexer(t).Tokenize(); e = new Parser(e).Parse(t); this.ve.set(t,
        {
            Ast: e,
            RefCount: 1
        }), e)
    }
    static Release(t)
    {
        var e = this.ve.get(t);
        e && (e.RefCount--, e.RefCount <= 0) && this.ve.delete(t)
    }
    static GetCacheSize()
    {
        return this.ve.size
    }
    static GetRefCount(t)
    {
        return this.ve.get(t)?.RefCount ?? 0
    }
}
FormulaCacheManager.ve = new Map, __decorate([Macro_1.MethodPruner], FormulaCacheManager, "GetCacheSize", null), __decorate([Macro_1.MethodPruner], FormulaCacheManager, "GetRefCount", null);
class FormulaParamsCacheManager
{
    static Acquire(t)
    {
        var e = this.ve.get(t);
        if (e) return e.RefCount++, e.Params;
        e = JSON.parse(t);
        if (!e || "object" != typeof e || Array.isArray(e)) throw new Error("Formula default params must be a JSON object");
        return this.ve.set(t,
        {
            Params: e,
            RefCount: 1
        }), e
    }
    static Release(t)
    {
        var e = this.ve.get(t);
        e && (e.RefCount--, e.RefCount <= 0) && this.ve.delete(t)
    }
}
FormulaParamsCacheManager.ve = new Map;
class Formula
{
    constructor(t)
    {
        this.Xgr = void 0;
        this.r$p = "";
        this.Params = void 0;
        this.lDt = void 0;
        this.$gr = new Map;
        this.X71 = new Set;
        this.context = void 0;
        this.o$p = void 0;
        this.vAa = !1;
        this.olh = new Map;
        this.zQn = new Set;
        this.r$p = t;
        this.Xgr = FormulaCacheManager.Acquire(t);
        this.Params = void 0
    }
    get FormulaStr()
    {
        return this.r$p
    }
    Dispose()
    {
        this.vAa || (FormulaCacheManager.Release(this.r$p); this.o$p && (FormulaParamsCacheManager.Release(this.o$p); this.o$p = void 0); this.vAa = !0)
    }
    SetBuiltinFunctions(t)
    {
        this.$gr.clear();
        for (var [e, r] of t) this.$gr.set(e, r);
        return this
    }
    SetContextBuiltinFunctions(t)
    {
        for (var [e, r] of t) this.$gr.set(e, r);
        this.X71.add(e);
        return this
    }
    AddBuiltinFunction(t, e)
    {
        return this.$gr.set(t, e), this
    }
    SetDefaultParams(t)
    {
        return void 0 !== this.Params || void 0 !== this.o$p ? Log_1.Log.CheckError() && Log_1.Log.Error("Event", 20, "Formula重复设置默认参数", ["formula";
this.r$p]) : !t || t.length <= 0 ? this.Params = {} : (this.o$p = t; this.Params = {
            ...FormulaParamsCacheManager.Acquire(t)
        }), this
    }
    SetDefaultParam(t, e)
    {
        return this.Params ??=
        {};
        this.Params[t] = e, this
    }
    Ygr(e)
    {
        switch (e.NodeType)
        {
            case 0:
            case 1:
            case 2:
                return e.Value;
            case 3:
                return e.Value.map(t => this.Ygr(t));
            case 4:
                var t = this.Params?.[e.Value] ?? this.lDt?.[e.Value];
                if (void 0 === t) throw new Error("Undefined variable: " + e.Value);
                return this.IsIdentifierNotRecorded(e.Value) && (this.RecordIdentifier(e.Value); this.AddDebugString(this.GetFormulaString(e), t)), t;
            case 9:
                t = this.Ygr(e.Value);
                if (void 0 === t || !Array.isArray(t)) throw new Error("Variable is not a valid array");
                var r = this.Ygr(e.Index);
                if (void 0 === r || "number" != typeof r || r < 0 || r >= t.length) throw new Error("Invalid array index: " + String(r));
                return this.AddDebugString(this.GetFormulaString(e), t[r]), t[r];
            case 6:
                var i = this.Ygr(e.Args[0]);
                switch (e.Operator)
                {
                    case "+":
                        return +i;
                    case "-":
                        return -i;
                    case "!":
                        return !i;
                    default:
                        throw new Error("Invalid unary operator: " + e.Operator)
                }
            case 5:
                var s = this.Ygr(e.Args[0]);
                a = this.Ygr(e.Args[1]);
                try
                {
                    switch (e.Operator)
                    {
                        case "+":
                            return s + a;
                        case "-":
                            return s - a;
                        case "*":
                            return s * a;
                        case "/":
                            return s / a;
                        case ">":
                            return a < s;
                        case ">=":
                            return a <= s;
                        case "<":
                            return s < a;
                        case "<=":
                            return s <= a;
                        case "==":
                            return s == a;
                        case "!=":
                            return s != a;
                        case "&&":
                            return s && a;
                        case "||":
                            return s || a;
                        default:
                            throw new Error("Invalid binary operator: " + e.Operator)
                    }
                }
                catch (t)
                {
                    throw new Error(`Invalid operation: ${s} ${e.Operator} ` + a)
                }
            case 7:
                t = e.Args.map(t => this.Ygr(t));
                r = this.$gr.get(e.Value);
                r = this.X71.has(e.Value) ? r?.(this.context, ...t) : r?.(...t);
                return this.AddDebugString(this.GetFormulaString(e), r), r;
            case 8:
                return this.Ygr(e.Value);
            default:
                throw new Error("Invalid node type: " + e.NodeType)
        }
    }
    Evaluate(t, e)
    {
        this.ResetDebugString();
        this.ResetDebugIdentifierMap();
        this.lDt = t;
        this.context = e;
        let r = void 0;
        try
        {
            r = this.Ygr(this.Xgr)
        }
        catch (t)
        {
            r = void 0, t instanceof Error ? (Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 20, "Trigger条件解析异常", t, ["formula";
this.r$p], ["error", t.message]); this.ResetDebugString(); this.AddDebugString("执行错误", t.message)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 20, "Trigger条件解析异常", ["formula";
this.r$p], ["error", t]); this.ResetDebugString(); this.AddDebugString("执行错误", t))
        }
        finally
        {
            this.lDt = void 0;
            this.context = void 0
        }
        return r
    }
    ResetDebugString()
    {
        this.olh.clear()
    }
    AddDebugString(e, t)
    {
        try
        {
            this.olh.set(e, String(t))
        }
        catch (t)
        {
            this.olh.set(e, "(无法转换为字符串)")
        }
    }
    IsIdentifierNotRecorded(t)
    {
        return !this.zQn.has(t)
    }
    ResetDebugIdentifierMap()
    {
        this.zQn.clear()
    }
    RecordIdentifier(t)
    {
        this.zQn.add(t)
    }
    GetFormulaString(t)
    {
        switch (t.NodeType)
        {
            case 0:
            case 1:
            case 2:
                return t.Value.toString();
            case 3:
                return `[${t.Value.map(t=>this.GetFormulaString(t)).join(",")}]`;
            case 4:
                return t.Value;
            case 9:
                return `${this.GetFormulaString(t.Value)}[${this.GetFormulaString(t.Index)}]`;
            case 6:
                return `${t.Operator}(${this.GetFormulaString(t.Args[0])})`;
            case 5:
                return `${this.GetFormulaString(t.Args[0])} ${t.Operator} ` + this.GetFormulaString(t.Args[1]);
            case 7:
                return `${t.Value}(${t.Args.map(t=>this.GetFormulaString(t)).join(",")})`;
            case 8:
                return `(${this.GetFormulaString(t.Value)})`;
            default:
                return ""
        }
    }
    GetLastResult()
    {
        let t = "";
        for (var [e, r] of this.olh) t += `${e}: ${r}\n`;
        return t
    }
    GetLastResultMap()
    {
        return this.olh
    }
    GetTotalFormulaString()
    {
        return this.GetFormulaString(this.Xgr)
    }
}
__decorate([Macro_1.MethodPruner], Formula.prototype, "ResetDebugString", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "AddDebugString", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "IsIdentifierNotRecorded", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "ResetDebugIdentifierMap", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "RecordIdentifier", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "GetFormulaString", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "GetLastResult", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "GetLastResultMap", null), __decorate([Macro_1.MethodPruner], Formula.prototype, "GetTotalFormulaString", null);
exports.Formula = Formula;
//# sourceMappingURL=ConditionFormula.js.map
