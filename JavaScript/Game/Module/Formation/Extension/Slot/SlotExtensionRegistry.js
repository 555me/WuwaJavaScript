"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SlotExtensionRegistry = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
DangoExtension_1 = require("./DangoExtension");
PhantomExtension_1 = require("./PhantomExtension");
SkillBranchExtension_1 = require("./SkillBranchExtension");
TrialExtension_1 = require("./TrialExtension");
defaultExtensions = [DangoExtension_1.DangoExtension, PhantomExtension_1.PhantomExtension, TrialExtension_1.TrialExtension, SkillBranchExtension_1.SkillBranchExtension];
class SlotExtensionRegistry
{
    static async AttachAll(o, e)
    {
        var t = defaultExtensions.map(t => new t);
        return await Promise.all(t.map(async t =>
        {
            try
            {
                await t.OnAttach(o, e)
            }
            catch (t)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[SlotExtensionRegistry.AttachAll] OnAttach failed position=" + e, ["err", t])
            }
        })), t
    }
    static DetachAll(t)
    {
        for (const o of t) try
        {
            o.OnDetach()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[SlotExtensionRegistry.DetachAll] OnDetach failed", ["err", t])
        }
    }
    static InvokeRefresh(t, o)
    {
        for (const e of t) try
        {
            e.OnRefresh(o)
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[SlotExtensionRegistry.InvokeRefresh] OnRefresh failed", ["err", t])
        }
    }
    static QueryGuideItem(t, o)
    {
        for (const n of t)
        {
            var e = n.QueryGuideItem?.(o);
            if (void 0 !== e) return e
        }
    }
    static InvokeStartMove(t)
    {
        for (const o of t) try
        {
            o.OnSlotStartMove?.()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[SlotExtensionRegistry.InvokeStartMove] OnSlotStartMove failed", ["err", t])
        }
    }
    static InvokeStopMove(t)
    {
        for (const o of t) try
        {
            o.OnSlotStopMove?.()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, "[SlotExtensionRegistry.InvokeStopMove] OnSlotStopMove failed", ["err", t])
        }
    }
}
exports.SlotExtensionRegistry = SlotExtensionRegistry;
//# sourceMappingURL=SlotExtensionRegistry.js.map
