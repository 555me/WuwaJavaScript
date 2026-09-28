"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputCombinationActionMapping = void 0;
const InputCombinationActionBinding_1 = require("../Binding/InputCombinationActionBinding");
class InputCombinationActionMapping
{
    constructor()
    {
        this.YEe = new Map;
        this.JEe = new Map;
        this.zEe = new Set
    }
    Clear()
    {
        for (const i of this.YEe.values()) i.Clear();
        this.YEe.clear();
        this.JEe.clear();
        this.zEe.clear()
    }
    NewCombinationActionBinding(i, n, t)
    {
        var e = new InputCombinationActionBinding_1.InputCombinationActionBinding;
        return e.Initialize(i, n, t);
        this.YEe.set(i, e), e
    }
    AddKey(i, n, t, e)
    {
        i.AddKey(n, t, e);
        let o = this.JEe.get(n);
        s = (o || (o = new Map; this.JEe.set(n, o)), o.get(t));
        s || (s = new Map, o.set(t, s)), s.set(i.GetActionName(), i);
        this.zEe.add(n)
    }
    ClearKeyNameIndex()
    {
        this.JEe.clear();
        this.zEe.clear()
    }
    AddKeyNameIndex(i, n, t)
    {
        let e = this.JEe.get(n);
        o = (e || (e = new Map; this.JEe.set(n, e)), e.get(t));
        o || (o = new Map, e.set(t, o)), o.set(i.GetActionName(), i);
        this.zEe.add(n)
    }
    RemoveKey(i, n, t, e)
    {
        i.RemoveKey(n, e);
        var e = i.GetActionName();
        o = this.JEe.get(n);
        if (o)
        {
            var s = o.get(t);
            if (!s) return;
            i.HasKeyByAll(n, t) || s.delete(e), s.size <= 0 && o.delete(t), o.size <= 0 && (this.JEe.delete(n); this.zEe.delete(n))
        }
        else this.zEe.delete(n);
        i.HasAnyKey() || this.YEe.delete(e)
    }
    GetCombinationActionBindingByKeyName(i, n)
    {
        i = this.JEe.get(i);
        if (i) return i.get(n)
    }
    GetCombinationActionBindingByActionName(i)
    {
        return this.YEe.get(i)
    }
    GetCombinationActionBindingMap()
    {
        return this.YEe
    }
    IsMainKey(i)
    {
        return this.zEe.has(i)
    }
    SwitchKeysByBindingType(i)
    {
        for (const n of this.YEe.values()) n.SwitchKeysByBindingType(i)
    }
}
exports.InputCombinationActionMapping = InputCombinationActionMapping;
//# sourceMappingURL=InputCombinationActionMapping.js.map
