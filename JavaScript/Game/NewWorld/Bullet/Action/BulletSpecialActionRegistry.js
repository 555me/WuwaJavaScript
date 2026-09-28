"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletSpecialActionRegistry = exports.BulletSpecialAction = void 0;
const Log_1 = require("../../../../Core/Common/Log");

function BulletSpecialAction(l)
{
    return t =>
    {
        for (const i of l.Bullets)
        {
            var e = {
                Type: l.Type,
                ActionClass: t,
                IsPersistentAction: l.IsPersistentAction
            };
            if (i.RowNames && 0 < i.RowNames.length)
                for (const o of i.RowNames) BulletSpecialActionRegistry.AddSlot(i.ModelId, o, e);
            else BulletSpecialActionRegistry.AddSlot(i.ModelId, void 0, e)
        }
    }
}
exports.BulletSpecialAction = BulletSpecialAction;
class BulletSpecialActionRegistry
{
    static AddSlot(t, e, i)
    {
        var o;
        l = this.fly.get(t);
        if (void 0 === e) return l instanceof Map ? void(Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 21, "该发射者已按RowName注册特殊子弹，不能再注册全量", ["modelId", t])) : void 0 === l ? void this.fly.set(t, [i]) : void this.Cly(l, i, t, e);
        void 0 === l ? ((o = new Map).set(e, [i]); this.fly.set(t, o)) : l instanceof Map ? (o = l.get(e)) ? this.Cly(o, i, t, e) : l.set(e, [i]) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 21, "该发射者已注册全量特殊子弹，不能再按RowName注册", ["modelId", t], ["bulletRowName", e])
    }
    static Cly(t, e, i, o)
    {
        if (this.ply.has(t)) Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 21, "特殊Action注册过晚：该替换集已被子弹配置使用，新增槽位不会生效", ["modelId", i], ["bulletRowName", o ?? ""], ["type", e.Type]);
        else
        {
            for (const l of t)
                if (l.Type === e.Type) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 21, "特殊Action槽位重复注册", ["modelId", i], ["bulletRowName", o ?? ""], ["type", e.Type]));
            t.push(e)
        }
    }
    static GetOverrides(t, e)
    {
        var i = this.fly.get(t);
        if (void 0 !== i)
        {
            if (i instanceof Map)
            {
                var o = i.get(e);
                if (!o) return;
                const l = this.vly(o);
                return l !== o && i.set(e, l), l
            }
            const l = this.vly(i);
            return l !== i && this.fly.set(t, l), l
        }
    }
    static vly(t)
    {
        if (!this.ply.has(t))
        {
            t.sort((t, e) => t.Type - e.Type);
            for (const e of this.yly)
                if (BulletSpecialActionRegistry.Sly(e, t)) return e;
            this.yly.push(t);
            this.ply.add(t)
        }
        return t
    }
    static Sly(e, i)
    {
        if (e.length !== i.length) return !1;
        for (let t = 0; t < e.length; t++)
        {
            var o = e[t];
            l = i[t];
            if (o.Type !== l.Type || o.ActionClass !== l.ActionClass || o.IsPersistentAction !== l.IsPersistentAction) return !1
        }
        return !0
    }
}(exports.BulletSpecialActionRegistry = BulletSpecialActionRegistry).fly = new Map;
BulletSpecialActionRegistry.ply = new WeakSet;
BulletSpecialActionRegistry.yly = [];
//# sourceMappingURL=BulletSpecialActionRegistry.js.map
