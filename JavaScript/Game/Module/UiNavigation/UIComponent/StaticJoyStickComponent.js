"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.StaticJoyStickRightComponent = exports.StaticJoyStickLeftComponent = void 0;
const Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
UiNavigationNewController_1 = require("../New/UiNavigationNewController");
HotKeyComponent_1 = require("./HotKeyComponent");
ERROR_THRESHOLD = .01;
class StaticJoyStickComponentBase extends HotKeyComponent_1.HotKeyComponent
{

    constructor()
    {

        super(...arguments);
        this.Pivot = Vector2D_1.Vector2D.Create(.5, .5)
    }
    OnPress(t)
    {

        this.SimulationPoint(t, !0; this.Pivot)
    }
    OnRelease(t)
    {

        this.SimulationPoint(t, !1; this.Pivot)
    }
    SimulationPoint(t, e, o)
    {

        e ? UiNavigationNewController_1.UiNavigationNewController.SimulationPointDown(t.BindButtonTag, t.Id, o) : UiNavigationNewController_1.UiNavigationNewController.SimulationPointUp(t.BindButtonTag, t.Id, o)
    }
    OnRefreshSelfHotKeyState(t)
    {

        var e = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(e) || (t = t.GetActiveListenerByTag(e); this.SetVisibleMode(2, t?.IsListenerActive() ?? !1))
    }
}
class StaticJoyStickLeftComponent extends StaticJoyStickComponentBase
{

    constructor()
    {

        super(...arguments);
        this.Pivot = Vector2D_1.Vector2D.Create(0 + ERROR_THRESHOLD, .5)
    }
}
exports.StaticJoyStickLeftComponent = StaticJoyStickLeftComponent;
class StaticJoyStickRightComponent extends StaticJoyStickComponentBase
{

    constructor()
    {

        super(...arguments);
        this.Pivot = Vector2D_1.Vector2D.Create(1 - ERROR_THRESHOLD, .5)
    }
}
exports.StaticJoyStickRightComponent = StaticJoyStickRightComponent;
//# sourceMappingURL=StaticJoyStickComponent.js.map
