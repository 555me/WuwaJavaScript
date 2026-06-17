"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("../AnimNotify/TsAnimNotifyBase"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil");
class TsAnimNotifyAddCharRendering extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.RenderType = 7
    }
    Constructor() {
        super.Constructor()
    }
    Received_Notify(e, i) {
        e = e.GetOwner();
        return e instanceof UE.KuroRecordCharacter && (e.D_AddComponentByClass(UE.CharRenderingComponent_C
                .StaticClass(), !1, e.D_GetTransform(), !1, FNameUtil_1.FNameUtil.GetDynamicFName(
                    "CharRenderingComponent"))
            .Init(this.RenderType), !0)
    }
}
exports.default = TsAnimNotifyAddCharRendering;
//# sourceMappingURL=TsAnimNotifyAddCharRendering.js.map
