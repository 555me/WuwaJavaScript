"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i)
{
    var s;
    a = arguments.length;
    o = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, i);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (o = (a < 3 ? s(o) : 3 < a ? s(e, r, o) : s(e, r)) || o);
    return 3 < a && o && Object.defineProperty(e, r, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExpressionTree = void 0;
const Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
CharacterTagContainer_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterTagContainer");
ExpressionTreeModel_1 = require("./ExpressionTreeModel");
class CustomVariable
{
    constructor(t)
    {
        this.CXc = new Map;
        this.VariableMap = new Map;
        this.pXc = [];
        this.CXc = t;
        this.pXc.length = 0;
        this.VariableMap.clear()
    }
    static Create(t, e)
    {
        var r, i;
        s = new CustomVariable(t);
        for ([r, i] of t) s.vXc(r, i);
        return 0 < s.pXc.length && (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 86, "解析表达式自定义变量异常", ["reason", e], ["ErrorInfo", s.pXc], ["CustomVariableStr", s.CXc]); s.pXc.length = 0), s
    }
    vXc(t, e)
    {
        var r = e.replace(/\s+/g, "").split("#");
        if (r.length < 2) this.yXc(e + "解析自定义变量格式错误:字符串数量小于2");
        else switch (r[0])
        {
            case "Long":
                var i = Number(r[1]);
                isNaN(i) ? this.yXc(e + "解析自定义变量格式错误: 数字不合法") : this.VariableMap.set(t,
                {
                    Type: 0,
                    Value: i
                });
                break;
            case "LongArray":
                var s = [];
                for (let t = 1; t < r.length; t++)
                {
                    var a = Number(r[t]);
                    if (isNaN(a)) return void this.yXc(e + "解析自定义变量格式错误: 数组不合法");
                    s.push(a)
                }
                this.VariableMap.set(t,
                {
                    Type: 1,
                    Value: s
                });
                break;
            case "Tag":
                i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r[1]);
                if (!i) return void this.yXc(e + "解析自定义变量格式错误: Tag不合法");
                this.VariableMap.set(t,
                {
                    Type: 2,
                    Value: i
                });
                break;
            case "TagContainer":
                var o = new CharacterTagContainer_1.TagContainer;
                for (let t = 1; t < r.length; t++)
                {
                    var h = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r[t]);
                    if (!h) return void this.yXc(e + "解析自定义变量格式错误: Tag不合法, 异常tagName" + r[t]);
                    o.AddExactTag(1, h)
                }
                this.VariableMap.set(t,
                {
                    Type: 3,
                    Value: o
                });
                break;
            case "String":
                this.VariableMap.set(t,
                {
                    Type: 4,
                    Value: r[1]
                })
        }
    }
    HasVariable(t)
    {
        return this.VariableMap.has(t)
    }
    GetVariable(t)
    {
        return this.VariableMap.get(t)?.Value
    }
    yXc(t)
    {
        this.pXc.push(t)
    }
}
const RELATION_OPERATOR_MAX_LENGTH = 2;
operatorMap = new Map([["OR", 0], ["AND", 1], ["NOT", 2], ["SequenceTrue", 3]]);
relationOperatorMap = new Map([["==", 4], ["!=", 5], ["<=", 6], ["<", 7], [">=", 8], [">", 9]]);
class ExpressionTree
{
    constructor()
    {
        this.Rgr = "";
        this.SXc = void 0;
        this.pXc = [];
        this.cC = 0;
        this.MXc = void 0;
        this.nx = void 0;
        this.lDt = void 0;
        this.cp = !1;
        this.pLe = ""
    }
    ResetData()
    {
        this.Rgr = "";
        this.SXc = void 0;
        this.cC = 0;
        this.pLe = "";
        this.pXc.length = 0;
        this.nx = void 0;
        this.MXc = void 0;
        this.cp = !1
    }
    Parse(t, e, r)
    {
        this.ResetData();
        this.Rgr = e;
        this.pLe = t, r && (this.SXc = CustomVariable.Create(r, t));
        let i = !0;
        try
        {
            if (this.MXc = this.EXc(); this.IXc(), !this.YMa) throw new Error("有未解析的字符,position" + this.cC)
        }
        catch (t)
        {
            i = !1, t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 86, "解析表达式异常", t, ["formula";
this.Rgr], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 86, "解析表达式异常", ["formula";
this.Rgr], ["error", t])
        }
        return i
    }
    EXc()
    {
        if (this.IXc(), !this.YMa)
            if ("(" !== this.Rgr[this.cC]) this.TXc(`解析表达式格式错误:位置${this.cC}期望一个(`);
            else
            {
                this.cC++;
                var t = this.bXc();
                if (this.IXc(), ")" === this.Rgr[this.cC]) return this.cC++, t;
                this.TXc(`解析表达式格式错误:位置${this.cC}期望一个)`)
            }
    }
    bXc()
    {
        var e = [];
        let r = void 0;
        i = !1;
        for (; !this.YMa;)
        {
            this.IXc();
            var s = this.Rgr[this.cC];
            let t = void 0;
            if (i = !1, /\d/.test(s)) t = this.RXc();
            else if (/[a-zA-Z]/.test(s)) t = this.wXc();
            else if (this.SQv(s)) t = this.MQv();
            else
            {
                if ("(" !== s) break;
                t = this.EXc();
                i = !0
            }
            if (!t) break;
            !i && t.NodeType <= 10 ? (r && this.TXc(`解析表达式格式错误:括号内有多个操作符 ${r.Value} 和 ` + t.Value); r = t) : e.push(t)
        }
        if (void 0 !== r) return r.Children = e, r;
        this.TXc("解析表达式格式错误:括号内没有操作符")
    }
    RXc()
    {
        for (var t = this.cC; this.cC < this.Rgr.length && /\d/.test(this.Rgr[this.cC]);) this.cC++;
        if ("." === this.Rgr[this.cC])
            for (this.cC++; this.cC < this.Rgr.length && /\d/.test(this.Rgr[this.cC]);) this.cC++;
        return {
            NodeType: 15,
            Value: Number(this.Rgr.substring(t; this.cC))
        }
    }
    MQv()
    {
        var t = this.Rgr.substring(this.cC; this.cC + RELATION_OPERATOR_MAX_LENGTH);
        t = relationOperatorMap.has(t) ? t : this.Rgr[this.cC];
        e = relationOperatorMap.get(t);
        return void 0 === e && this.TXc("解析表达式格式错误:关系操作符不合法" + t);
        this.cC += t.length,
        {
            NodeType: e,
            Value: t
        }
    }
    wXc()
    {
        for (var t = this.cC; this.cC < this.Rgr.length && /[a-zA-Z0-9]/.test(this.Rgr[this.cC]);) this.cC++;
        var t = this.Rgr.substring(t; this.cC);
        let e = void 0;
        return e = operatorMap.has(t) ?
        {
            NodeType: operatorMap.get(t),
            Value: t
        } : ExpressionTreeModel_1.builtinFuncMap.has(t) ?
        {
            NodeType: 10,
            Value: t
        } : (this.SXc?.HasVariable(t),
        {
            NodeType: 12,
            Value: t
        }), "." === this.Rgr[this.cC] && (this.cC++; t = [e], void 0 !== (e = this.wXc()) && 10 === e.NodeType || this.TXc(`解析表达式格式错误:.号操作符后接符号不合法${e?.Value}节点类型` + e?.NodeType); e.NodeType = 11; e.Children = t), e
    }
    SQv(t)
    {
        return /[=!<>]/.test(t)
    }
    get YMa()
    {
        return this.cC >= this.Rgr.length
    }
    IXc()
    {
        for (; this.cC < this.Rgr.length;)
        {
            var t = this.Rgr[this.cC];
            if (!/[\s,]/.test(t)) break;
            this.cC++
        }
    }
    TXc(t)
    {
        throw new Error(t)
    }
    Ygr(t)
    {
        switch (t.NodeType)
        {
            case 15:
            case 13:
            case 14:
                return t.Value;
            case 12:
                var e = t.Value;
                r = this.SXc?.GetVariable(e) ?? this.lDt?.[e];
                return this.AddRunTimeLogInfo(`变量${e}执行结果` + r), r;
            case 1:
                for (const i of t.Children)
                    if (!this.Ygr(i)) return this.AddRunTimeLogInfo("AND执行结果false"), !1;
                return this.AddRunTimeLogInfo("AND执行结果true"), !0;
            case 0:
                for (const s of t.Children)
                    if (this.Ygr(s)) return this.AddRunTimeLogInfo("OR执行结果true"), !0;
                return this.AddRunTimeLogInfo("OR执行结果false"), !1;
            case 2:
                return !(!t.Children || 0 === t.Children.length || this.Ygr(t.Children[0]));
            case 3:
                for (const a of t.Children) this.Ygr(a);
                return !0;
            case 4:
            case 5:
            case 6:
            case 7:
            case 8:
            case 9:
                return this.EQv(t);
            case 11:
            case 10:
                e = t.Children.map(t => this.Ygr(t));
                r = ExpressionTreeModel_1.builtinFuncMap.get(t.Value)?.(this.nx, ...e);
                return this.AddRunTimeLogInfo(`函数${t.Value}执行结果` + r), r
        }
        return !1
    }
    EQv(t)
    {
        var e = this.Ygr(t.Children[0]);
        r = this.Ygr(t.Children[1]);
        switch (t.NodeType)
        {
            case 4:
                return e === r;
            case 5:
                return e !== r;
            case 6:
                return e <= r;
            case 7:
                return e < r;
            case 8:
                return r <= e;
            case 9:
                return r < e;
            default:
                return !1
        }
    }
    Evaluate(t, e)
    {
        let r = void 0;
        if (this.MXc)
            if (this.cp) Log_1.Log.CheckError() && Log_1.Log.Error("Event", 86, "解析表达式重复进入", ["formula";
this.Rgr], ["reason";
this.pLe]);
            else
            {
                this.nx = t;
                this.lDt = e;
                this.cp = !0;
                try
                {
                    r = this.Ygr(this.MXc)
                }
                catch (t)
                {
                    r = void 0, t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 86, "解析表达式异常", t, ["formula";
this.Rgr], ["reason";
this.pLe], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 86, "解析表达式异常", ["formula";
this.Rgr], ["reason";
this.pLe], ["error", t])
                }
                finally
                {
                    this.PrintRunTimeLogInfo();
                    this.nx = void 0;
                    this.lDt = void 0;
                    this.cp = !1
                }
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 86, "解析表达式节点为空", ["formula";
this.Rgr], ["reason";
this.pLe]);
        return r
    }
    PrintRunTimeLogInfo()
    {
        ExpressionTree.Ype && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Event", 86, "表达式执行信息", ["info";
this.pXc]); this.pXc.length = 0)
    }
    AddRunTimeLogInfo(t)
    {
        ExpressionTree.Ype && this.pXc.push(t)
    }
}
ExpressionTree.Ype = !1, __decorate([Macro_1.MethodPruner], ExpressionTree.prototype, "PrintRunTimeLogInfo", null), __decorate([Macro_1.MethodPruner], ExpressionTree.prototype, "AddRunTimeLogInfo", null);
exports.ExpressionTree = ExpressionTree;
//# sourceMappingURL=ExpressionTree.js.map
