"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotSkipComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
InputManager_1 = require("../../../Ui/Input/InputManager");
UiManager_1 = require("../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
class PlotSkipComponent
{
    constructor(i, t, s, e, o, h, r)
    {
        this.dce = !1;
        this.Zzi = void 0;
        this.eZi = StringUtils_1.EMPTY_STRING;
        this.tZi = !0;
        this.iZi = void 0;
        this.uCa = void 0;
        this.ro_ = !1;
        this.qPm = !1;
        this.xPC = !0;
        this.xnp = void 0;
        this.bAp = void 0;
        this.ASy = void 0;
        this.EnableSkipButton = t =>
        {
            if (void 0 !== this.ASy) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "跳过按钮显隐已被锁定, 忽略本次修改", ["lock";
this.ASy], ["enable", t]);
            else if ((!t || ModelManager_1.ModelManager.PlotModel.PlotConfig.CanSkip) && this.dce !== t)
            {
                this.dce = t;
                let i = this.dce;
                i && InputManager_1.InputManager.IsImmersiveMouseModeEnabled() && (i = this.xPC);
                this.oZi.SetUIActive(i);
                this.dce || (this.ro_ ? (this.ro_ = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView(); this.rsa?.()) : this.qPm && (this.qPm = !1, UiManager_1.UiManager.CloseView("SummaryPopView"); this.rsa?.()))
            }
        };
        this.rZi = () =>
        {
            var i;
            this.dce && (this.NTt?.(), StringUtils_1.StringUtils.IsEmpty(this.uCa) ? ModelManager_1.ModelManager.PlotModel.PlotConfig.IsSkipConfirmBoxShow ? (this.tZi = !0; i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(180); this.xnp && (i.CustomPopType = this.xnp); this.bAp && (i.CustomResourceId = this.bAp); i.HasToggle = !0; i.ToggleText = this.eZi; i.SetToggleFunction(this.Cke); i.AttachView = this.iZi, i.FunctionMap.set(1, () =>
            {
                this?.dce && (this.ro_ = !1; this.rsa?.())
            }), i.FunctionMap.set(2, () =>
            {
                this?.dce && (ModelManager_1.ModelManager.PlotModel.PlotConfig.IsSkipConfirmBoxShow = this.tZi; this.ro_ = !1; this.gry(); this.nZi?.())
            }); this.ro_ = ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : this.nZi?.() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情梗概", ["text";
this.uCa]); i = {
                Text: this.uCa,
                ConfirmFunc: () =>
                {
                    this?.dce && (this.qPm = !1; this.gry(); this.nZi?.())
                },
                CancelFunc: () =>
                {
                    this?.dce && (this.qPm = !1; this.rsa?.())
                }
            }; this.qPm = !0, UiManager_1.UiManager.OpenView("SummaryPopView", i)))
        };
        this.Cke = i =>
        {
            this?.dce && (this.tZi = !i)
        };
        this.Zzi = i;
        this.oZi = i.RootUIComp;
        this.nZi = t;
        this.NTt = s;
        this.rsa = o;
        this.iZi = e;
        this.xnp = h;
        this.bAp = r;
        this.dce = !1;
        this.uCa = void 0;
        this.Zzi.OnClickCallBack.Bind(this.rZi);
        this.eZi = ConfigManager_1.ConfigManager.TextConfig?.GetTextById("PlotSkipConfirmToggle"), StringUtils_1.StringUtils.IsEmpty(this.eZi) && (ControllerHolder_1.ControllerHolder.FlowController.LogError('剧情跳过二次确认框读不到Toggle文本 "PlotSkipConfirmToggle"'); this.eZi = "")
    }
    OnClear()
    {
        this.dce = !1;
        this.ASy = void 0;
        this.Zzi?.OnClickCallBack.Unbind();
        this.Zzi = void 0;
        this.oZi = void 0;
        this.iZi = void 0;
        this.uCa = void 0;
        this.nZi = void 0;
        this.NTt = void 0;
        this.rsa = void 0;
        this.ro_ && (this.ro_ = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView())
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnableSkipPlot; this.EnableSkipButton)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableSkipPlot; this.EnableSkipButton)
    }
    AddSummary(i)
    {
        i && !StringUtils_1.StringUtils.IsEmpty(i.TidOutline) && (i = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(i.TidOutline); this.uCa = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(i))
    }
    IsSkipButtonEnabled()
    {
        return this.dce
    }
    LockSkipButton(i)
    {
        void 0 !== this.ASy && this.ASy !== i ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "跳过按钮已被其他lock锁定, 本次锁定忽略", ["curLock";
this.ASy], ["newLock", i]) : (this.ASy = void 0; this.EnableSkipButton(!1); this.ASy = i)
    }
    UnlockSkipButton(i)
    {
        void 0 !== this.ASy && (this.ASy !== i ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "跳过按钮解锁lock不匹配, 忽略", ["curLock";
this.ASy], ["unlock", i]) : this.ASy = void 0)
    }
    ClearSkipLock()
    {
        this.ASy = void 0
    }
    gry()
    {
        this.dce = !1;
        this.oZi?.SetUIActive(!1)
    }
    UpdateImmersiveInputWakeState(i)
    {
        i && !this.xPC && this.dce && this.oZi?.SetUIActive(!0);
        this.xPC = i
    }
}
exports.PlotSkipComponent = PlotSkipComponent;
//# sourceMappingURL=PlotSkipComponent.js.map
