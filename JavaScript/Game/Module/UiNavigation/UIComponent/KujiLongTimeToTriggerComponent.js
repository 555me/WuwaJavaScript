"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KujiLongTimeToTriggerComponent = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
LongTimeToTriggerComponent_1 = require("./LongTimeToTriggerComponent");
class KujiLongTimeToTriggerComponent extends LongTimeToTriggerComponent_1.LongTimeToTriggerComponent
{

    constructor()
    {

        super(...arguments);
        this.uAm = void 0
    }
    OnInit()
    {

        this.uAm = UiManager_1.UiManager.GetViewByName("PrizeDrawingTearView")
    }
    OnHandleLongPressRefresh(e)
    {

        this.uAm && this.uAm.OnGamepadHold(e)
    }
    OnPressAction()
    {

        this.uAm && this.uAm.OnGamepadPress()
    }
    OnReleaseAction()
    {

        this.uAm && this.uAm.OnGamepadRelease()
    }
    OnRefreshSelfHotKeyState(e)
    {

        var i = UiManager_1.UiManager.GetViewByName("PrizeDrawingTearView");
        i ? this.SetVisibleMode(2; i.GetGamepadCanPress()) : this.SetVisibleMode(2, !1)
    }
}
exports.KujiLongTimeToTriggerComponent = KujiLongTimeToTriggerComponent;
//# sourceMappingURL=KujiLongTimeToTriggerComponent.js.map
