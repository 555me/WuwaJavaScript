"use strict";
var __decorate = this && this.__decorate || function (e, t, n, o) {
    var s, r = arguments.length,
        i = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, n, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (i = (r < 3 ? s(i) : 3 < r ? s(t, n, i) : s(t, n)) ||
            i);
    return 3 < r && i && Object.defineProperty(t, n, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiModelAnsControllerComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    UiModelComponentDefine_1 = require("../../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../../UiModelComponentBase");
class AnsContextSet {
    constructor() {
        this.AnsContextSet = new Set
    }
    Has(e) {
        if (this.AnsContextSet.has(e)) return e;
        for (const t of this.AnsContextSet)
            if (t.IsEqual(e)) return t
    }
    Add(e) {
        this.Has(e) || this.AnsContextSet.add(e)
    }
    Delete(e) {
        return this.AnsContextSet.delete(e)
    }
    Clear() {
        this.AnsContextSet.clear()
    }
}
class AnsContextTrigger {
    constructor(e, t) {
        this.OnBegin = e, this.OnEnd = t
    }
}
let UiModelAnsControllerComponent = class UiModelAnsControllerComponent extends UiModelComponentBase_1
    .UiModelComponentBase {
        constructor() {
            super(...arguments), this.Hwr = new Map, this.jwr = new Map, this.Wwr = new AnsContextSet
        }
        OnInit() {
            this.NeedTick = !0
        }
        RegisterAnsTrigger(e, t, n) {
            this.jwr.set(e, new AnsContextTrigger(t, n))
        }
        AddAns(e, t) {
            let n = this.Hwr.get(e),
                o = (n || (n = new AnsContextSet, this.Hwr.set(e, n)), n.Has(t));
            o || (n.Add(t), o = t), this.MBd(o), o.ExistCount++
        }
        ReduceAns(e, t) {
            var e = this.Hwr.get(e);
            e ? (e = e.Has(t)) ? (t = e.ExistCount) <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Character",
                    43, "Ans不成对,Ans数量为0,无法减少", ["AnsCount", t]) : (this.MBd(e), e.ExistCount--) : Log_1.Log
                .CheckError() && Log_1.Log.Error("Character", 43, "Ans不成对,查找不到对应的AnsContext") : Log_1.Log
                .CheckError() && Log_1.Log.Error("Character", 43, "Ans不成对,Set不存在")
        }
        MBd(e) {
            this.Wwr.Has(e) || (this.Wwr.Add(e), e.CacheCount = e.ExistCount)
        }
        Tick(e) {
            var t = this.Wwr.AnsContextSet;
            if (0 < t.size) {
                for (const r of t) {
                    var n, o = r.CacheCount,
                        s = r.ExistCount;
                    0 === o && 0 < s ? (n = this.jwr.get(r.constructor.name)) && n.OnBegin(r) : 0 < o && 0 === s &&
                        (n = r.constructor.name, (o = this.jwr.get(n)) && o.OnEnd(r), this.Hwr.get(n)
                            ?.Delete(r))
                }
                this.Wwr.Clear()
            }
        }
        GetAnsContextSet(e) {
            var t = this.Hwr.get(e);
            return t || (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "获取AnsContextSet失败, Set不存在", [
                "Type", e
            ]), new AnsContextSet)
        }
    };
UiModelAnsControllerComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(6)],
    UiModelAnsControllerComponent), exports.UiModelAnsControllerComponent = UiModelAnsControllerComponent;
//# sourceMappingURL=UiModelAnsControllerComponent.js.map
