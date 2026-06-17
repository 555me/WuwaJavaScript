"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ViewHotKeyHandleContainer = void 0;
class ViewHotKeyHandleContainer
{

    constructor()
    {

        this.iIa = new Map;
        this.HZc = new Map;
        this.$Zc = new Map
    }
    Add(t)
    {

        var s;
        e = t.ViewName;
        e && ((s = this.iIa.get(e)) ? s.push(t) : this.iIa.set(e, [t]), (s = this.HZc.get(e)) && t.BindOpenViewCallback(s); s = this.$Zc.get(e)) && t.BindCloseViewCallback(s)
    }
    Remove(t)
    {

        var s, e;
        o = t.ViewName;
        !o || !(s = this.iIa.get(o)) || (e = s.indexOf(t)) < 0 || (t.Destroy(), s.splice(e, 1); 0 === s.length && this.iIa.delete(o))
    }
    Clear()
    {

        for (const t of this.iIa.values())
            for (const s of t) s.Destroy();
        this.iIa.clear()
    }
    Get(t)
    {

        return this.iIa.get(t)
    }
    GetAll()
    {

        let t = [];
        for (const s of this.iIa.values()) t = t.concat(s);
        return t
    }
    ForEach(t)
    {

        for (const s of this.iIa.values())
            for (const e of s) t(e)
    }
    IsDataExist(t)
    {

        for (const s of this.iIa.values())
            for (const e of s)
                if (e.ConfigId === t) return !0;
        return !1
    }
    RegisterOpenViewFunc(t, s)
    {

        this.HZc.set(t, s)
    }
    RegisterCloseViewFunc(t, s)
    {

        this.$Zc.set(t, s)
    }
}
exports.ViewHotKeyHandleContainer = ViewHotKeyHandleContainer;
//# sourceMappingURL=ViewHotKeyHandleContainer.js.map
