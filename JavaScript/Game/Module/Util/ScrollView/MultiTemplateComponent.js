"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiTemplateComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    LguiUtil_1 = require("../LguiUtil");
class MultiTemplateComponent {
    constructor(t, e) {
        this.xTt = void 0, this.ypt = [], this.Kvf = new Map, this.Xvf = new Map, this.Yvf = new Map, this.zvf = [], this.xTt = t;
        for (var [i, o] of this.Kvf = e) this.Xvf.set(i, []), o.SetUIActive(!1)
    }
    RefreshByData(t) {
        this.CheckDataListValid(t) && (this.Jvf(), this.ypt = Array.from(t), this.Zvf(), this.RefreshDirectly())
    }
    RefreshDirectly() {
        if (this.zvf.length !== this.ypt.length) Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RefreshDirectly] Display items length is not equal to data list length", ["displayItemsLength", this.zvf.length], ["dataListLength", this.ypt.length]);
        else
            for (let t = 0; t < this.ypt.length; t++) {
                var e = this.ypt[t],
                    i = this.zvf[t],
                    o = this.Yvf.get(i);
                o ? o.Refresh(e.Data) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RefreshDirectly] Proxy not found for display item", ["index", t], ["item", i])
            }
    }
    Zvf() {
        for (let e = 0; e < this.ypt.length; e++) {
            var i = this.ypt[e],
                o = i.GetTemplateIndex();
            let t = this.eyf(o);
            if (!t) {
                if (!(t = this.tyf(o))) {
                    Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [AllocateDisplayItems] Failed to create item by template index", ["templateIndex", o]);
                    continue
                }
                i = i.CreateProxy();
                this.Yvf.set(t, i), i.CreateByActor(t.GetOwner())
            }
            i = this.Yvf.get(t);
            i ? (t.SetUIActive(!0), t.SetHierarchyIndex(e), i.GridIndex = e, this.zvf.push(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [AllocateDisplayItems] Proxy not found in proxy items", ["item", t], ["templateIndex", o])
        }
    }
    eyf(t) {
        t = this.Xvf.get(t);
        if (t) return t.pop()
    }
    tyf(t) {
        t = this.Kvf.get(t);
        if (t) return LguiUtil_1.LguiUtil.CopyItem(t, this.xTt)
    }
    Jvf() {
        if (0 !== this.zvf.length) {
            for (let t = 0; t < this.zvf.length; t++) this.iyf(t);
            this.zvf.length = 0
        }
    }
    iyf(t) {
        var e, i, o, n;
        t < 0 || t >= this.zvf.length ? Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Display index out of range", ["displayIndex", t], ["displayItemsLength", this.zvf.length]) : (e = this.zvf[t]) ? (i = this.Yvf.get(e)) ? (o = this.ypt[t].GetTemplateIndex(), (n = this.Xvf.get(o)) ? (e.SetUIActive(!1), n.push(e), i.Clear()) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Template index not found in pool items", ["templateIndex", o])) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Proxy not found in proxy items", ["displayIndex", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [RecycleItemByIndex] Item not found in display items", ["displayIndex", t])
    }
    CheckDataListValid(e) {
        for (let t = 0; t < e.length; t++) {
            var i = e[t].GetTemplateIndex();
            if (!this.Kvf.has(i)) return Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [CheckDataListValid] Template index not found in template items", ["dataIndex", t], ["templateIndex", i]), !1
        }
        return !0
    }
    GetDisplayItems() {
        return this.zvf
    }
    GetItemByDisplayIndex(t) {
        return this.zvf[t]
    }
    GetProxyByDisplayIndex(t) {
        t = this.zvf[t];
        if (t) return this.Yvf.get(t)
    }
    GetTemplateIndexByDisplayIndex(t) {
        return t < 0 || t >= this.ypt.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateComponent", 43, "[MultiTemplateComponent] [GetTemplateIndexByDisplayIndex] Display index out of range", ["displayIndex", t], ["dataListLength", this.ypt.length]), -1) : this.ypt[t].GetTemplateIndex()
    }
}
exports.MultiTemplateComponent = MultiTemplateComponent;
//# sourceMappingURL=MultiTemplateComponent.js.map