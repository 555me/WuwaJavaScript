"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPlatformState = exports.PlatformTraits = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class PlatformTraits
{
    constructor(t, e)
    {
        this.DragAnchorOffset = t;
        this.SupportsSticky = e
    }
}
exports.PlatformTraits = PlatformTraits;
class DangoBrawlPlatformState
{
    constructor()
    {
        this._7 = new Map;
        this._7.set(DangoBrawlDefine_1.EInputPlatform.Pc, new PlatformTraits(new UE.Vector2D, !0));
        this._7.set(DangoBrawlDefine_1.EInputPlatform.Mobile, new PlatformTraits(new UE.Vector2D(0, DangoBrawlDefine_1.DangoBrawlConst.GridSize), !1));
        this._7.set(DangoBrawlDefine_1.EInputPlatform.Gamepad, new PlatformTraits(new UE.Vector2D, !0));
        this.Current = DangoBrawlPlatformState.Eay()
    }
    get Traits()
    {
        return this._7.get(this.Current) ?? this._7.get(DangoBrawlDefine_1.EInputPlatform.Pc)
    }
    get SupportsSticky()
    {
        return this.Traits.SupportsSticky
    }
    DragAnchorOffset(t)
    {
        return this.Traits.DragAnchorOffset
    }
    Switch(t)
    {
        this.Current = t
    }
    UpdatePlatform()
    {
        this.Switch(DangoBrawlPlatformState.Eay())
    }
    static Eay()
    {
        return Info_1.Info.IsGamepadPlatform() || Info_1.Info.IsInGamepad() ? DangoBrawlDefine_1.EInputPlatform.Gamepad : Info_1.Info.IsMobilePlatform() || Info_1.Info.IsMobileInputModel() ? DangoBrawlDefine_1.EInputPlatform.Mobile : DangoBrawlDefine_1.EInputPlatform.Pc
    }
}
exports.DangoBrawlPlatformState = DangoBrawlPlatformState;
//# sourceMappingURL=DangoBrawlPlatformState.js.map
