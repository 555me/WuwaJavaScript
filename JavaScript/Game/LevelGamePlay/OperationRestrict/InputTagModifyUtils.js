"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InputTagModifyUtils = void 0;
const Log_1 = require("../../../Core/Common/Log");
InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine");
class InputTagModifyUtils
{

    static JK1()
    {

        this.ZK1.clear();
        this.eX1.clear();
        for (const i of InputDistributeDefine_1.initializeInputDistributeTagDefine)
            if (i.Tag !== InputDistributeDefine_1.inputDistributeTagDefine.BlockAllInputTag)
            {

                this.ZK1.set(i.Tag, i.ParentTag);
                let t = this.eX1.get(i.ParentTag);
                t || (t = new Set; this.eX1.set(i.ParentTag, t)), t.add(i.Tag)
            }
    }
    static tX1(t, i; e = !1)
    {

        this.ZK1.size && !this.eX1.size || this.JK1();
        t = this.eX1.get(t);
        if (t?.size)
        {

            if (i instanceof Set)
                for (const s of t) i.add(s);
            else i.push(...t);
            if (e)
                for (const a of t) this.tX1(a, i, !0)
        }
    }
    static iX1(t)
    {

        return this.ZK1.size && !this.eX1.size || this.JK1();
        this.ZK1.get(t)
    }
    static GetIsInputTagEnable(t, i; e = !1)
    {

        if (this.ZK1.size && !this.eX1.size || this.JK1(), e) return t.includes(i);
        var s = new Set(t);
        let a = i;
        for (; a;)
        {

            if (s.has(a)) return !0;
            a = this.ZK1.get(a)
        }
        return !1
    }
    static rX1(t, i, e)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 39, "[修改输入Tag] 直接增删Tag", ["新增Tag", i], ["删除Tag", e], ["目标Tag列表", t]);
        for (const a of e)
        {

            var s = t.indexOf(a); -
            1 !== s && t.splice(s, 1)
        }
        for (const n of i) - 1 !== t.indexOf(n) || t.push(n)
    }
    static oX1(t, e)
    {

        if (!this.GetIsInputTagEnable(t, e, !1))
        {

            var s = this.iX1(e);
            const n = new Set;
            this.tX1(s, n);
            var a = new Set;
            this.tX1(e, a, !0);
            this.rX1(t, [e], [...a]);
            let i = 0;
            t.forEach(t =>
            {

                n.has(t) && ++i
            });
            i === n.size && s && this.oX1(t, s)
        }
    }
    static nX1(t, i)
    {

        if (this.GetIsInputTagEnable(t, i, !1))
        {

            var e = this.iX1(i);
            s = new Set;
            a = (this.tX1(e, s), new Set);
            n = (this.tX1(i, a, !0); this.rX1(t, [], [i, ...a]), []);
            for (const o of s) o !== i && this.GetIsInputTagEnable(t, o, !1) && n.push(o);
            e && this.nX1(t, e);
            for (const r of n) this.oX1(t, r)
        }
    }
    static SetEnableInputTag(t, i, e)
    {

        e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 39, "[修改输入Tag] 添加:开始", ["目标Tag", i], ["当前Tag列表", t]); this.oX1(t, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 39, "[修改输入Tag] 添加:完成", ["目标Tag", i], ["当前Tag列表", t])) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 39, "[修改输入Tag] 删除", ["目标Tag", i], ["当前Tag列表", t]); this.nX1(t, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 39, "[修改输入Tag] 删除:完成", ["目标Tag", i], ["当前Tag列表", t]))
    }
}(exports.InputTagModifyUtils = InputTagModifyUtils).ZK1 = new Map;
InputTagModifyUtils.eX1 = new Map;
//# sourceMappingURL=InputTagModifyUtils.js.map
