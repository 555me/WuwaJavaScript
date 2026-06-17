"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HandleCursorButton = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class HandleCursorButton extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.d5o = !1;
        this.e0t = void 0;
        this.C5o = void 0
    }
    async Initialize(t, e)
    {

        this.C5o = e, await this.CreateThenShowByActorAsync(t.GetOwner())
    }
    OnStart()
    {

        this.RootItem?.SetRaycastTarget(!1);
        this.e0t = this.GetRootActor().GetComponentByClass(UE.UIButtonComponent.StaticClass());
        this.e0t.OnClickCallBack.Bind(this.C5o)
    }
    OnBeforeDestroy()
    {

        this.e0t.OnClickCallBack.Unbind()
    }
    SetSelected(t)
    {

        Info_1.Info.IsInGamepad() && this.d5o !== t && ((this.d5o = t) ? this.e0t.SetSelectionState(1) : this.e0t.SetSelectionState(0))
    }
    SetCursorActive(t)
    {

        Info_1.Info.IsInGamepad() && t ? this.SetActive(!0) : this.SetActive(!1)
    }
}
exports.HandleCursorButton = HandleCursorButton;
//# sourceMappingURL=HandleCursorButton.js.map
