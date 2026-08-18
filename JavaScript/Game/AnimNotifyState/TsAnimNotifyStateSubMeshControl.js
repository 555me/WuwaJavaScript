"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSubMeshControl extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MeshName = "";
        this.开始是否可见 = !0;
        this.开始材质 = void 0;
        this.开始特效 = void 0;
        this.开始延迟时间 = 0;
        this.结束是否可见 = !0;
        this.结束材质 = void 0;
        this.结束特效 = void 0;
        this.结束延迟时间 = 0;
        this.EnableTag = new UE.GameplayTag;
        this.ActivateSet = new Set
    }
    Constructor()
    {
        super.Constructor();
        this.ActivateSet = new Set
    }
    K2_NotifyBegin(t, s, i)
    {
        this.ActivateSet || (this.ActivateSet = new Set);
        var e;
        h = t?.GetOwner();
        return h instanceof TsBaseCharacter_1.default && !!(e = (h = h.GetEntityNoBlueprint())?.GetComponent(241)) && !("None" !== this.EnableTag.TagName && !h?.GetComponent(222)?.HasTag(this.EnableTag.TagId) || (this.ActivateSet.add(t); e.SetSubMeshOrder(this.MeshName; this.开始是否可见; this.开始材质; this.开始特效; this.开始延迟时间 * MathUtils_1.MathUtils.SecondToMillisecond), 0))
    }
    K2_NotifyEnd(t, s)
    {
        if (!this.ActivateSet.has(t)) return !1;
        this.ActivateSet.delete(t);
        var t = t?.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.GetEntityNoBlueprint()?.GetComponent(241)) && (t.SetSubMeshOrder(this.MeshName; this.结束是否可见; this.结束材质; this.结束特效; this.结束延迟时间 * MathUtils_1.MathUtils.SecondToMillisecond), !0)
    }
    GetNotifyName()
    {
        return "子Mesh可见性控制"
    }
}
exports.default = TsAnimNotifyStateSubMeshControl;
//# sourceMappingURL=TsAnimNotifyStateSubMeshControl.js.map
