"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldWoodProliferationReaction = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
WoodenBoxProliferateHelper_1 = require("../../WoodenBoxProliferateHelper");
class ElementalFieldWoodProliferationReaction
{
    ExecuteEnter(e, o)
    {
        var r;
        t = WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetParamsConfig(o.Entity);
        t && (r = t.Params, o.Entity.GetComponent(218)?.ContainsTagByName(r.ProliferateReadyState)) && !0 !== (r = o.Entity.GetComponent(387))?.HasWoodenBoxProliferated() && this.CES(o, t) && r?.MarkWoodenBoxProliferated()
    }
    ExecuteLeave(e, o)
    {}
    CES(e, o)
    {
        var r = e.Entity.GetComponent(224)?.GetReferenceActor(o.ReferenceActorKey);
        t = WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.ResolvePlantLauncher(r);
        return t ? (WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.Launch(t, o.Params), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[ElementalFieldWoodProliferationReaction] 未取到增生效果 BP Actor", ["EntityId", e.Id], ["ReferenceActorKey", o.ReferenceActorKey], ["class", WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetActorClassName(r)]), !1)
    }
}
exports.ElementalFieldWoodProliferationReaction = ElementalFieldWoodProliferationReaction;
//# sourceMappingURL=ElementalFieldWoodProliferationReaction.js.map
