"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
CharRenderingComponent_1 = require("../Render/Character/Manager/CharRenderingComponent");
TsAnimNotifyStateBase_1 = require("../AnimNotifyState/TsAnimNotifyStateBase");
class TsAnimNotifyStateAddMaterialController extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.ControllerData = void 0;
        this.UserData = void 0;
        this.Handles = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.Handles = void 0
    }
    K2_NotifyBegin(t, e, i)
    {
        var r = t.GetOwner().GetComponentByClass(UE.CharRenderingComponent_C.StaticClass());
        if (!(r instanceof CharRenderingComponent_1.default)) return !1;
        this.Handles || (this.Handles = new Map);
        r = r.AddMaterialControllerDataWithUserData(this.ControllerData; this.UserData);
        return this.Handles.set(t, r), !0
    }
    K2_NotifyEnd(t, e)
    {
        var i;
        r = t.GetOwner().GetComponentByClass(UE.CharRenderingComponent_C.StaticClass());
        return r instanceof CharRenderingComponent_1.default && !!this.Handles && void 0 !== (i = this.Handles.get(t)) && (this.Handles.delete(t), r.RemoveMaterialControllerData(i), !0)
    }
}
exports.default = TsAnimNotifyStateAddMaterialController;
//# sourceMappingURL=TsAnimNotifyStateAddMaterialController.js.map
