"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TagContainer = exports.channelDebugName = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Stats_1 = require("../../../../../../Core/Common/Stats");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
StatDefine_1 = require("../../../../../Common/StatDefine");
exports.channelDebugName = {

[1]: "Tag",
    2: "Buff",
    3: "关卡服务器",
    4: "动画",
    5: "玩家编队",
    6: "Frozen",
    7: "被动技能"
};
class TagContainer
{

    constructor()
    {

        this.PQo = new Map;
        this.xQo = new Map;
        this.wQo = new Map;
        this.BQo = new Set;
        this.bQo = new Set;
        this.qQo = void 0
    }
    GetAllExactTags()
    {

        return this.xQo.keys()
    }
    GetAllChannels()
    {

        return this.PQo.keys()
    }
    BindTsTagContainer(t)
    {

        if (this.qQo = t)
        {

            for (const r of this.xQo.keys())
            {

                var a = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r);
                a && t.UpdateTagMap(a; this.xQo.get(r) ?? 0)
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 19, "绑定UE Actor并复制Tag", ["tags";
this.xQo])
        }
    }
    Clear()
    {

        return this.xQo.clear();
        this.PQo.clear();
        this.wQo.clear();
        this.BQo.clear();
        this.bQo.clear(), !(this.qQo = void 0)
    }
    ClearObject()
    {

        return this.Clear()
    }
    GQo(t, a)
    {

        if (TagContainer.P__.Start(), !a) return TagContainer.P__.Stop(), [];
        TagContainer.w__.Start();
        const r = this.xQo.get(t) ?? 0;
        e = Math.max(0, r + a);
        if (a = e - r; r === e) return TagContainer.w__.Stop(), TagContainer.P__.Stop(), [];
        e <= 0 ? this.xQo.delete(t) : this.xQo.set(t, e);
        let n = GameplayTagUtils_1.GameplayTagUtils.GetParentTag(t);
        for (var i = [[t, e, r, !0, t]]; n;)
        {

            const r = this.wQo.get(n) ?? 0;
            var s = this.xQo.get(n) ?? 0;
            const e = Math.max(0, r + a);
            e <= 0 ? this.wQo.delete(n) : this.wQo.set(n, e), i.push([n, e + s, r + s, !1, t]);
            n = GameplayTagUtils_1.GameplayTagUtils.GetParentTag(n)
        }
        TagContainer.w__.Stop(), TagContainer.U__.Start();
        var o = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        return o && this.qQo?.UpdateTagMap(o, a), TagContainer.U__.Stop(), TagContainer.P__.Stop(), i
    }
    NQo(t)
    {

        if (t && !(t.length <= 0))
        {

            TagContainer.D__.Start();
            for (var [a, r, e, n, i] of t)
            {

                if (n)
                    for (const s of this.bQo) try
                    {

                        s(a, r, e, i)
                    }
                catch (t)
                {

                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Character", 19, "执行Tag监听回调时出错", t, ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "执行Tag监听回调时出错", ["error", t])
                }
                for (const o of this.BQo) try
                {

                    o(a, r, e, i)
                }
                catch (t)
                {

                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Character", 19, "执行Tag监听回调时出错", t, ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "执行Tag监听回调时出错", ["error", t])
                }
            }
            TagContainer.D__.Stop()
        }
    }
    AddExactTag(t, a)
    {

        let r = this.PQo.get(t);
        r || this.PQo.set(t; r = new Map), r.set(a, (r.get(a) ?? 0) + 1);
        t = this.GQo(a, 1);
        this.NQo(t)
    }
    RemoveTag(t, a)
    {

        var r = this.PQo.get(t);
        if (r)
        {

            const s = r.get(a) ?? 0;
            r.delete(a);
            var e = this.GQo(a, -s) ?? [];
            if (0 < this.wQo.get(a))
            {

                var n = [];
                for (const o of r.keys()) GameplayTagUtils_1.GameplayTagUtils.IsChildTag(o, a) && n.push(o);
                for (const g of n)
                {

                    const s = r.get(g) ?? 0;
                    r.delete(g);
                    var i = this.GQo(g, -s);
                    i && e.push(...i)
                }
            }
            0 === r.size && this.PQo.delete(t);
            this.NQo(e)
        }
    }
    RemoveExactTag(a, r)
    {

        var e = this.PQo.get(a);
        if (e)
        {

            var n = e.get(r) ?? 0;
            let t = void 0;
            0 < n && (t = this.GQo(r, -n), e.delete(r));
            0 === e.size && this.PQo.delete(a);
            this.NQo(t)
        }
    }
    UpdateExactTag(t, a, r)
    {

        TagContainer.B__.Start();
        let e = this.PQo.get(t);
        if (!e)
        {

            if (!(0 < r)) return void TagContainer.B__.Stop();
            this.PQo.set(t; e = new Map)
        }
        var n = e.get(a) ?? 0;
        r = Math.max(0, n + r);
        a = (0 < r ? e.set(a, r) : e.delete(a); this.GQo(a, r - n));
        0 === e.size && this.PQo.delete(t);
        this.NQo(a), TagContainer.B__.Stop()
    }
    ContainsTag(t)
    {

        return this.xQo.has(t) || this.wQo.has(t)
    }
    ContainsExactTag(t)
    {

        return this.xQo.has(t)
    }
    GetRawTagCount(t, a)
    {

        return this.PQo.get(t)?.get(a) ?? 0
    }
    GetTagCount(t)
    {

        return (this.xQo.get(t) ?? 0) + (this.wQo.get(t) ?? 0)
    }
    GetExactTagCount(t)
    {

        return this.xQo.get(t) ?? 0
    }
    AddAnyTagListener(t)
    {

        this.BQo.add(t)
    }
    RemoveAnyTagListener(t)
    {

        this.BQo.delete(t)
    }
    AddAnyExactTagListener(t)
    {

        this.bQo.add(t)
    }
    RemoveExactAnyTagListener(t)
    {

        this.bQo.delete(t)
    }
    GetDebugString()
    {

        var t = "汇总tag:\n";
        return t + this.GetExactTagsDebugString() + "\n\n父tag:\n" + [...this.wQo.entries()].map(([t, a]) => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` * ${

a
}
`).sort((t, a) => t.localeCompare(a)).join("")
    }
    GetExactTagsDebugString()
    {

        return [...this.xQo.entries()].map(([t, a]) =>
        {

            let r = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t) + ` x ${

a
}(`;
            for (const n of this.PQo.keys())
            {

                var e = this.PQo.get(n)?.get(t);
                e && (r += exports.channelDebugName[n] + " x " + e)
            }
            return r + ")\n"
        }).sort((t, a) => t.localeCompare(a)).join("")
    }
    HasAnyTag(t)
    {

        for (const a of t.GetAllExactTags())
            if (this.ContainsTag(a)) return !0;
        return !1
    }
    HasAllTag(t)
    {

        for (const a of t.GetAllExactTags())
            if (!this.ContainsTag(a)) return !1;
        return !0
    }
    NotHasAnyTag(t)
    {

        for (const a of t.GetAllExactTags())
            if (!this.ContainsTag(a)) return !0;
        return !1
    }
    NotHasAllTag(t)
    {

        for (const a of t.GetAllExactTags())
            if (this.ContainsTag(a)) return !1;
        return !0
    }
}(exports.TagContainer = TagContainer).P__ = Stats_1.Stat.Create("TagContainer.ModifyTagInner", StatDefine_1.BATTLESTAT_GROUP);
TagContainer.w__ = Stats_1.Stat.Create("TagContainer.ModifyTagInner.ModifyCount", StatDefine_1.BATTLESTAT_GROUP);
TagContainer.U__ = Stats_1.Stat.Create("TagContainer.ModifyTagInner.UpdateUe", StatDefine_1.BATTLESTAT_GROUP);
TagContainer.D__ = Stats_1.Stat.Create("TagContainer.InvokeEvents", StatDefine_1.BATTLESTAT_GROUP);
TagContainer.B__ = Stats_1.Stat.Create("TagContainer.UpdateExactTag", StatDefine_1.BATTLESTAT_GROUP);
//# sourceMappingURL=CharacterTagContainer.js.map
