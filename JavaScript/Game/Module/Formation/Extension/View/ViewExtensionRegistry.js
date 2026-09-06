"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ViewExtensionRegistry = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class ViewExtensionRegistry
{
    static AttachAll(t)
    {
        var e = [];
        for (const o of t) try
        {
            o.ShouldActivate() && e.push(o)
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[ViewExtensionRegistry] ShouldActivate failed", ["err", t])
        }
        for (const r of e) try
        {
            r.OnViewStart()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[ViewExtensionRegistry] OnViewStart failed", ["err", t])
        }
        return e
    }
    static DetachAll(t)
    {
        for (const e of t) try
        {
            e.OnDetach()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[ViewExtensionRegistry] OnDetach failed", ["err", t])
        }
    }
    static InvokeViewRefresh(t)
    {
        for (const e of t) try
        {
            e.OnViewRefresh()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[ViewExtensionRegistry] OnViewRefresh failed", ["err", t])
        }
    }
    static CollectEnterGate(t)
    {
        for (const o of t)
        {
            var e = o.ContributeEnterGate?.();
            if (e && !e.Ok) return e
        }
        return {
            Ok: !0
        }
    }
}
exports.ViewExtensionRegistry = ViewExtensionRegistry;
//# sourceMappingURL=ViewExtensionRegistry.js.map
