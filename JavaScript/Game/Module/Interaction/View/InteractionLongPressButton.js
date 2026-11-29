"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionLongPressButton = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class InteractionLongPressButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.S8S = void 0;
        this.rTt = void 0;
        this.vE0 = void 0;
        this.vtp = t =>
        {
            this.SetProgress(t)
        };
        this.WWv = () =>
        {
            this.SetProgress(0);
            this.rTt?.(!0)
        };
        this.KWv = () =>
        {
            this.SetProgress(0);
            this.rTt?.(!1)
        }
    }
    RefreshKeyItem(t)
    {}
    HideKeyItem()
    {}
    PlayEnterSequence()
    {}
    OnStart()
    {
        this.ResolveComponents();
        this.SetProgress(0);
        this.SetActive(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 102, "[LongPressButton] OnStart", ["Class";
this.constructor.name], ["ButtonResolved", !!this.S8S])
    }
    OnBeforeDestroy()
    {
        this.S8S?.OnPointDownCallBack.Unbind();
        this.S8S?.OnPointUpCallBack.Unbind();
        this.S8S?.OnPointExitCallBack.Unbind();
        this.S8S = void 0;
        this.rTt = void 0;
        this.UnbindEntity()
    }
    BindEntity(t, s)
    {
        this.vE0 !== t && (this.UnbindEntity(), t?.Valid) && (this.vE0 = t, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp); this.SetProgress(0); this.RefreshKeyItem(s); this.SetActive(!0); this.PlayEnterSequence())
    }
    UnbindEntity()
    {
        this.vE0 && (EventSystem_1.EventSystem.HasWithTarget(this.vE0, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp) && EventSystem_1.EventSystem.RemoveWithTarget(this.vE0, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp); this.vE0 = void 0);
        this.HideKeyItem();
        this.SetActive(!1)
    }
    BindPress(t)
    {
        this.rTt = t
    }
    SetupPressButton(t)
    {
        this.S8S = t;
        this.S8S?.SetSelfInteractive(!0);
        this.S8S?.OnPointDownCallBack.Bind(this.WWv);
        this.S8S?.OnPointUpCallBack.Bind(this.KWv);
        this.S8S?.OnPointExitCallBack.Bind(this.KWv)
    }
}
exports.InteractionLongPressButton = InteractionLongPressButton;
//# sourceMappingURL=InteractionLongPressButton.js.map
