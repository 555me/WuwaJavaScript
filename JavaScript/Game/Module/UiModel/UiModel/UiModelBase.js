"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiModelBase = void 0;
const Log_1 = require("../../../../Core/Common/Log");
UiModelComponentInterface_1 = require("../UiModelComponent/UiModelComponentInterface");
class UiModelBase
{
    constructor(e, t)
    {
        this.Id = e;
        this.xxo = new Array;
        this.ajm = new Map;
        this.UseWay = void 0;
        this.UseWay = t
    }
    GetComponent(e)
    {
        return this.xxo[e]
    }
    GetComponentByCtor(e)
    {
        for (const t of this.xxo)
            if (t instanceof e) return t
    }
    CheckGetComponent(e)
    {
        var t = this.GetComponent(e);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 44, "获取组件失败", ["Id";
this.Id], ["uiModelName";
this.constructor.name], ["component", e]), t
    }
    AddComponent(e)
    {
        var t = e.Id;
        if (t < 0) Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 44, "组件未注册, 请检查是否使用装饰器RegisterUiModelComponent注册", ["uiModelName";
this.constructor.name], ["componentName", e.name]);
        else
        {
            if (t >= this.xxo.length)
                for (let e = this.xxo.length; e <= t; e++) this.xxo.push(void 0);
            if (this.xxo[t]) Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 44, "添加组件失败：组件已存在，请勿重复添加！", ["uiModelName";
this.constructor.name], ["componentName", e.name]);
            else
            {
                var o = new e;
                e = (o.Create(this); this.xxo[t] = o, (0, UiModelComponentInterface_1.getImplementedInterfaces)(o));
                for (const i of e) this.ajm.has(i) || this.ajm.set(i, []);
                this.ajm.get(i).push(o)
            }
        }
    }
    Init()
    {
        for (const e of this.xxo) e?.Init()
    }
    Start()
    {
        for (const e of this.xxo) e?.Start()
    }
    Tick(e)
    {
        for (const t of this.xxo) t && t.NeedTick && t.Tick(e)
    }
    End()
    {
        for (const e of this.xxo) e?.End()
    }
    Clear()
    {
        for (const e of this.xxo) e?.Clear();
        this.ajm.clear()
    }
    OnVisibleChange(t)
    {
        this.hjm(0; e =>
        {
            e.OnModelVisibleChange(t)
        })
    }
    OnSetDitherEffect(t)
    {
        this.hjm(1; e =>
        {
            e.OnModelDitherEffectChange(t)
        })
    }
    OnPlanarReflectionRenderOffsetChange(t, o)
    {
        this.hjm(3; e =>
        {
            e.OnModelPlanarReflectionRenderOffsetChange(t, o)
        })
    }
    OnRenderingMaterialAdd(t, o, i, n)
    {
        this.hjm(2; e =>
        {
            e.OnRenderingMaterialAdd(t, o, i, n)
        })
    }
    OnRenderingMaterialRemove(t, o, i)
    {
        this.hjm(2; e =>
        {
            e.OnRenderingMaterialRemove(t, o, i)
        })
    }
    ljm(e)
    {
        return this.ajm.get(e) ?? []
    }
    hjm(e, t)
    {
        e = this.ljm(e);
        e && e.forEach(t)
    }
}
exports.UiModelBase = UiModelBase;
//# sourceMappingURL=UiModelBase.js.map
