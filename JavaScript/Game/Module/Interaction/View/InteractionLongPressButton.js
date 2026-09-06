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
        this.OSS = void 0;
        this.rTt = void 0;
        this.vE0 = void 0;
        this.vtp = t =>
        {
            this.SetProgress(t)
        };
        this.NWv = () =>
        {
            this.SetProgress(0);
            this.rTt?.(!0)
        };
        this.VWv = () =>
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
this.constructor.name], ["ButtonResolved", !!this.OSS])
    }
    OnBeforeDestroy()
    {
        this.OSS?.OnPointDownCallBack.Unbind();
        this.OSS?.OnPointUpCallBack.Unbind();
        this.OSS?.OnPointExitCallBack.Unbind();
        this.OSS = void 0;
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
        this.OSS = t;
        this.OSS?.SetSelfInteractive(!0);
        this.OSS?.OnPointDownCallBack.Bind(this.NWv);
        this.OSS?.OnPointUpCallBack.Bind(this.VWv);
        this.OSS?.OnPointExitCallBack.Bind(this.VWv)
    }
}
exports.InteractionLongPressButton = InteractionLongPressButton;
//# sourceMappingURL=InteractionLongPressButton.js.map
