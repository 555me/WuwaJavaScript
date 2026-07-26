"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
TsAnimNotifyStateBase_1 = require("../AnimNotifyState/TsAnimNotifyStateBase");
class TsAnimNotifyStateAddCharRendering extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.RenderType = 7
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, i)
    {
        e = e.GetOwner();
        return e instanceof UE.KuroRecordCharacter && (e.D_AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, e.D_GetTransform(), !1, FNameUtil_1.FNameUtil.GetDynamicFName("CharRenderingComponent")).Init(this.RenderType), !0)
    }
}
exports.default = TsAnimNotifyStateAddCharRendering;
//# sourceMappingURL=TsAnimNotifyStateAddCharRendering.js.map
