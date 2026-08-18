"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionLongPressButton = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
class InteractionLongPressButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.e0t = void 0;
        this.YOv = void 0;
        this.$pt = void 0;
        this.rTt = void 0;
        this.Qtt = void 0;
        this.vE0 = void 0;
        this.eUl = !1;
        this.vtp = t =>
        {
            this.YOv?.SetFillAmount(t)
        };
        this.zOv = () =>
        {
            this.YOv?.SetFillAmount(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPressButton] OnButtonPointDown", ["hasCb", !!this.rTt]);
            this.rTt?.(!0)
        };
        this.JOv = () =>
        {
            this.YOv?.SetFillAmount(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPressButton] OnButtonPointUp", ["hasCb", !!this.rTt]);
            this.rTt?.(!1)
        }
    }
    OnRegisterComponent()
    {
        this.eUl = Info_1.Info.IsInTouch();
        this.eUl ? this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIText]] : this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        var t;
        this.eUl || (t = this.GetItem(3)) && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt.CreateByActorAsync(t.GetOwner()))
    }
    OnStart()
    {
        this.eUl;
        this.e0t = this.GetButton(0);
        this.YOv = this.GetTexture(1);
        this.$pt = this.RootItem ? new UiSequencePlayer_1.UiSequencePlayer(this.RootItem) : void 0;
        this.e0t?.SetSelfInteractive(!0);
        this.e0t?.OnPointDownCallBack.Bind(this.zOv);
        this.e0t?.OnPointUpCallBack.Bind(this.JOv);
        this.e0t?.OnPointExitCallBack.Bind(this.JOv);
        this.YOv?.SetFillAmount(0);
        this.SetActive(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPressButton] OnStart", ["ButtonResolved", !!this.e0t], ["ProgressResolved", !!this.YOv], ["Interactable";
this.e0t?.IsInteractable() ?? !1])
    }
    OnBeforeDestroy()
    {
        this.e0t?.OnPointDownCallBack.Unbind();
        this.e0t?.OnPointUpCallBack.Unbind();
        this.e0t?.OnPointExitCallBack.Unbind();
        this.e0t = void 0;
        this.YOv = void 0;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.rTt = void 0;
        this.UnbindEntity();
        this.Qtt = void 0
    }
    BindEntity(t, i)
    {
        this.vE0 !== t && (this.UnbindEntity(), t?.Valid) && (this.vE0 = t, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp); this.YOv?.SetFillAmount(0); this.eht(i); this.SetActive(!0); this.$pt?.PlaySequence("Start"))
    }
    eht(t)
    {
        this.Qtt && (t = t ?? InputMappingsDefine_1.actionMappings.通用交互; this.Qtt.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        }); this.Qtt.SetActive(!0))
    }
    UnbindEntity()
    {
        this.vE0 && (EventSystem_1.EventSystem.HasWithTarget(this.vE0, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp) && EventSystem_1.EventSystem.RemoveWithTarget(this.vE0, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.vtp); this.vE0 = void 0);
        this.Qtt?.SetActive(!1);
        this.SetActive(!1)
    }
    BindPress(t)
    {
        this.rTt = t
    }
}
exports.InteractionLongPressButton = InteractionLongPressButton;
//# sourceMappingURL=InteractionLongPressButton.js.map
