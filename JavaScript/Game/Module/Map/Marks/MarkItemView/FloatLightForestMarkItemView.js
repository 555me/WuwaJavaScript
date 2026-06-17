"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloatLightForestMarkItemView = void 0;
const UE = require("ue");
MarkEffectByMarkId_1 = require("../../../../../Core/Define/ConfigQuery/MarkEffectByMarkId");
ConfigMarkItemView_1 = require("./ConfigMarkItemView");
class FloatLightForestMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView
{

    constructor(e)
    {

        super(e);
        this.gRi = void 0
    }
    async OnBeforeStartAsync()
    {

        await this.fRi()
    }
    OnBeforeDestroy()
    {

        this.d8_(), super.OnBeforeDestroy()
    }
    async fRi()
    {

        var e = MarkEffectByMarkId_1.configMarkEffectByMarkId.GetConfig(this.Holder.MarkId);
        e && (e = await this.LoadPrefabAsync(e.EffectResourcePath; this.RootItem); this.gRi = e.GetComponentByClass(UE.UIItem.StaticClass()))
    }
    d8_()
    {

        this.gRi && (UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.gRi.GetOwner(), !0); this.gRi = void 0)
    }
    SetScale(e)
    {}
    GetInteractiveFlag()
    {

        return !1
    }
}
exports.FloatLightForestMarkItemView = FloatLightForestMarkItemView;
//# sourceMappingURL=FloatLightForestMarkItemView.js.map
