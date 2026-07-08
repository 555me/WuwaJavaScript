"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionLongPressHud = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class InteractionLongPressHud extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.CJs = void 0;
        this.uE0 = void 0;
        this.cE0 = void 0;
        this.cvl = void 0;
        this.vtp = t =>
        {
            void 0 !== this.cvl && t < this.cvl ? this.SetActive(!1) : (this.SetActive(!0); this.CJs?.SetFillAmount(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos.push([0, UE.UISprite]);
        this.ComponentRegisterInfos.push([1, UE.UIText])
    }
    OnStart()
    {
        this.CJs = this.GetSprite(0);
        this.uE0 = this.GetText(1);
        this.SetActive(!1)
    }
    OnBeforeDestroy()
    {
        this.UnbindEntity();
        this.CJs = void 0;
        this.uE0 = void 0
    }
    SetContentTid(t)
    {
        t && this.uE0?.SetText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? "")
    }
    SetStartProgress(t)
    {
        this.cvl = t
    }
    BindEntity(t)
    {
        this.cE0 !== t && (this.UnbindEntity(), t?.Valid) && (this.cE0 = t, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp); this.CJs?.SetFillAmount(0); this.SetActive(void 0 === this.cvl))
    }
    UnbindEntity()
    {
        this.cE0 && (EventSystem_1.EventSystem.HasWithTarget(this.cE0, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp) && EventSystem_1.EventSystem.RemoveWithTarget(this.cE0, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp); this.cE0 = void 0);
        this.SetActive(!1)
    }
}
exports.InteractionLongPressHud = InteractionLongPressHud;
//# sourceMappingURL=InteractionLongPressHud.js.map
