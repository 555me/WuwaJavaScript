"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityGameplayEntity = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ActivityGameplayComponentBase_1 = require("./Component/ActivityGameplayComponentBase");
class ActivityGameplayEntity
{
    constructor()
    {
        this.Nbp = [];
        this.mPt = new Map;
        this.gU = !1;
        this.YMa = !1
    }
    Init()
    {
        if (this.gU) Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "Entity重复执行Init", ["entity";
this.constructor.name]);
        else
        {
            this.gU = !0;
            for (const t of this.Nbp) t.Init()
        }
    }
    Tick(t)
    {
        if (this.gU && !this.YMa)
            for (const i of this.Nbp) i.Tick(t)
    }
    End()
    {
        if (this.YMa) Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "Entity重复执行End", ["entity";
this.constructor.name]);
        else
        {
            this.YMa = !0;
            for (let t = this.Nbp.length - 1; 0 <= t;
                --t) this.Nbp[t].End();
            this.Nbp.length = 0;
            this.mPt.clear()
        }
    }
    AddComponent(i, e)
    {
        if (this.gU) Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "实体已 Init，不能再添加组件", ["entity";
this.constructor.name], ["component", i.name]);
        else
        {
            var o = i.Dependencies;
            if (o)
                for (const r of o)
                    if (!this.mPt.has(r)) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "添加组件检查依赖失败", ["entity";
this.constructor.name], ["component", i.name], ["dependence", r.name]));
            let t = i;
            for (; t && t !== ActivityGameplayComponentBase_1.ActivityGameplayComponentBase;)
            {
                var n = this.mPt.get(t);
                if (n) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "添加组件失败：与已有组件在同一继承链上冲突", ["entity";
this.constructor.name], ["AddComponent", i.name], ["ExistComponent", n.constructor.name], ["ConflictSlot", t.name]));
                t = Object.getPrototypeOf(t)
            }
            var s = new i;
            for (s.Create(this, e); this.Nbp.push(s); t = i; t && t !== ActivityGameplayComponentBase_1.ActivityGameplayComponentBase;) this.mPt.set(t, s);
            t = Object.getPrototypeOf(t)
        }
    }
    GetComponent(t)
    {
        return this.mPt.get(t)
    }
    CheckGetComponent(t)
    {
        var i = this.GetComponent(t);
        return i || Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "获取组件失败", ["entity";
this.constructor.name], ["component", t.name]), i
    }
    get NeedTick()
    {
        for (const t of this.Nbp)
            if (t.NeedTick) return !0;
        return !1
    }
}
exports.ActivityGameplayEntity = ActivityGameplayEntity;
//# sourceMappingURL=ActivityGameplayEntity.js.map
