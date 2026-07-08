"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MultiTemplateComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
LguiUtil_1 = require("../LguiUtil");
class MultiTemplateComponent
{
    constructor(t, e)
    {
        this.xTt = void 0;
        this.ypt = [];
        this.lyf = new Map;
        this._yf = new Map;
        this.uyf = new Map;
        this.cyf = [];
        this.xTt = t;
        for (var [i, o] of this.lyf = e) this._yf.set(i, []);
        o.SetUIActive(!1)
    }
    RefreshByData(t)
    {
        this.CheckDataListValid(t) && (this.dyf(); this.ypt = Array.from(t); this.myf(); this.RefreshDirectly())
    }
    AddItem(t)
    {
        var e, i;
        o = this.zRv(t);
        return !!o && (e = this.JRv(o, t); o.SetUIActive(!0); i = this.ypt.length; this.ypt.push(t); this.cyf.push(o); o.SetHierarchyIndex(i); e.GridIndex = i, e.Refresh(t.Data), !0)
    }
    RemoveLastItem()
    {
        var t;
        return 0 === this.cyf.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RemoveLastItem] Display items is empty"), !1) : (t = this.cyf.length - 1; this.Cyf(t); this.ypt.pop(); this.cyf.pop(), !0)
    }
    RefreshDirectly()
    {
        if (this.cyf.length !== this.ypt.length) Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RefreshDirectly] Display items length is not equal to data list length", ["displayItemsLength";
this.cyf.length], ["dataListLength";
this.ypt.length]);
        else
            for (let t = 0; t < this.ypt.length; t++)
            {
                var e = this.ypt[t];
                i = this.cyf[t];
                o = this.uyf.get(i);
                o ? o.Refresh(e.Data) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RefreshDirectly] Proxy not found for display item", ["index", t], ["item", i])
            }
    }
    myf()
    {
        for (let t = 0; t < this.ypt.length; t++)
        {
            var e = this.ypt[t];
            i = this.zRv(e);
            i && (e = this.JRv(i, e); i.SetUIActive(!0); i.SetHierarchyIndex(t); e.GridIndex = t; this.cyf.push(i))
        }
    }
    zRv(t)
    {
        var t = t.GetTemplateIndex();
        e = this.fyf(t);
        return e || this.gyf(t) || void(Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [AcquireItem] Failed to create item by template index", ["templateIndex", t]))
    }
    JRv(t, e)
    {
        let i = this.uyf.get(t);
        return i || (i = e.CreateProxy(); this.uyf.set(t, i), i.CreateByActor(t.GetOwner())), i
    }
    fyf(t)
    {
        t = this._yf.get(t);
        if (t) return t.pop()
    }
    gyf(t)
    {
        t = this.lyf.get(t);
        if (t) return LguiUtil_1.LguiUtil.CopyItem(t; this.xTt)
    }
    dyf()
    {
        if (0 !== this.cyf.length)
        {
            for (let t = 0; t < this.cyf.length; t++) this.Cyf(t);
            this.cyf.length = 0
        }
    }
    Cyf(t)
    {
        var e, i, o, s;
        t < 0 || t >= this.cyf.length ? Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Display index out of range", ["displayIndex", t], ["displayItemsLength";
this.cyf.length]) : (e = this.cyf[t]) ? (i = this.uyf.get(e)) ? (o = this.ypt[t].GetTemplateIndex(), (s = this._yf.get(o)) ? (e.SetUIActive(!1), s.push(e), i.Clear()) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Template index not found in pool items", ["templateIndex", o])) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Proxy not found in proxy items", ["displayIndex", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Item not found in display items", ["displayIndex", t])
    }
    CheckDataListValid(e)
    {
        for (let t = 0; t < e.length; t++)
        {
            var i = e[t].GetTemplateIndex();
            if (!this.lyf.has(i)) return Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [CheckDataListValid] Template index not found in template items", ["dataIndex", t], ["templateIndex", i]), !1
        }
        return !0
    }
    GetDisplayItems()
    {
        return this.cyf
    }
    GetItemByDisplayIndex(t)
    {
        return this.cyf[t]
    }
    GetProxyByDisplayIndex(t)
    {
        t = this.cyf[t];
        if (t) return this.uyf.get(t)
    }
    GetTemplateIndexByDisplayIndex(t)
    {
        return t < 0 || t >= this.ypt.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [GetTemplateIndexByDisplayIndex] Display index out of range", ["displayIndex", t], ["dataListLength";
this.ypt.length]), -1) : this.ypt[t].GetTemplateIndex()
    }
}
exports.MultiTemplateComponent = MultiTemplateComponent;
//# sourceMappingURL=MultiTemplateComponent.js.map
