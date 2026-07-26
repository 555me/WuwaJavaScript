"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotKeyComponent = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
InputManager_1 = require("../../../Ui/Input/InputManager");
HotKeyCombineComponent_1 = require("../HotKeyCombineComponent");
HotKeyViewDefine_1 = require("../HotKeyViewDefine");
UiNavigationUtil_1 = require("../UiNavigationUtil");
class HotKeyComponent extends UiPanelBase_1.UiPanelBase
{
    constructor(t)
    {
        super();
        this.HotKeyMapIndex = 0;
        this.CurComponent = void 0;
        this.IsPress = !1;
        this.nqo = void 0;
        this.sqo = 0;
        this.HotKeyTextId = void 0;
        this.w7t = void 0;
        this.aqo = void 0;
        this.Xnl = void 0;
        this.$4g = !1;
        this.L4v = t =>
        {
            this.SetVisibleMode(256, !t)
        };
        this.Dut = t =>
        {
            var i = this.GetActionName();
            StringUtils_1.StringUtils.IsEmpty(i) || i !== t || this.hqo()
        };
        this.lqo = !1;
        this._qo = !1;
        this.HotKeyMapIndex = t;
        this.nqo = ConfigManager_1.ConfigManager.UiNavigationConfig.GetHotKeyMapConfig(this.HotKeyMapIndex)
    }
    OnBeforeCreateImplement()
    {
        this.OnInit()
    }
    async OnBeforeStartAsync()
    {
        this._qo = this.GetIsLongPress();
        this.CurComponent = new HotKeyCombineComponent_1.HotKeyCombineComponent;
        this.CurComponent.SetConfig(this.GetHotKeyConfig());
        this.CurComponent.SetIsNeedLongPress(this._qo), await this.CurComponent.BeforeStartAsync(this.RootActor);
        this.aqo = UiNavigationUtil_1.UiNavigationUtil.GetFullPathOfActor(this.CurComponent.GetRootActor())
    }
    cqo()
    {
        return 0 === this.sqo
    }
    mqo(t)
    {
        t ? this.OnRefreshMode() : this.IsPress && this.ReleaseWithoutCheck();
        this.CurComponent.SetVisible(t)
    }
    OnRefreshMode()
    {
        this.dqo();
        this.RefreshHotKeyNameText()
    }
    dqo()
    {
        this.CurComponent.RefreshKeyIcon()
    }
    hqo()
    {
        this.CurComponent.RefreshKeyIconWithoutActive()
    }
    GetHotKeyConfig()
    {
        return this.nqo
    }
    Cqo(t, i)
    {
        ModelManager_1.ModelManager.UiNavigationModel.IsOpenLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigationHotKey", 10, "[LogicMode]模式设置", ["配置id";
this.HotKeyMapIndex], ["Tag";
this.GetBindButtonTag()], ["模式", HotKeyViewDefine_1.logicModeLogString[t]], ["值", i]), i ? this.sqo & t && (this.sqo = this.sqo ^ t) : this.sqo = this.sqo | t
    }
    RefreshHotKeyNameText()
    {
        var t = this.HotKeyTextId ?? this.GetHotKeyConfig().TextId;
        this.CurComponent.RefreshNameText(t)
    }
    OnRefreshSelfHotKeyState(t)
    {
        var i = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(i) || (t = t.GetActiveListenerByTag(i); this.SetVisibleMode(2, void 0 !== t))
    }
    OnRefreshHotKeyText(t)
    {}
    OnRefreshHotKeyTextId(t)
    {
        var i;
        this.CurComponent.GetIsForceSetText() || (i = this.GetBindButtonTag(), StringUtils_1.StringUtils.IsEmpty(i)) || (t = t.GetActiveListenerByTag(i)?.GetTipsTextIdByState(); this.SetHotKeyTextId(t); this.RefreshHotKeyNameText())
    }
    OnRefreshHotKeyShield(t)
    {
        t = t.GetFocusListener();
        this.SetVisibleMode(8, !t?.ShieldHotKeyIndexArray.Contains(this.HotKeyMapIndex))
    }
    gqo(t = !1)
    {
        var i, e;
        s = this.nqo.ApplicableType;
        0 === s ? this.SetVisibleMode(64, !0, !0) : 1 === s ? this.SetVisibleMode(64, Info_1.Info.IsInKeyBoard(), t) : 2 === s ? this.SetVisibleMode(64, Info_1.Info.IsInGamepad(), t) : 3 === s ? (e = Info_1.Info.IsInKeyBoard(); this.RootItem.SetAlpha(e ? 0 : 1); this.SetVisibleMode(64, !0, t), ModelManager_1.ModelManager.UiNavigationModel.IsOpenLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigationHotKey", 10, "仅键鼠透明", ["配置id";
this.HotKeyMapIndex], ["Tag";
this.GetBindButtonTag()])) : 4 === s ? (e = Info_1.Info.IsInGamepad(); this.RootItem.SetAlpha(e ? 0 : 1); this.SetVisibleMode(64, !0, t), ModelManager_1.ModelManager.UiNavigationModel.IsOpenLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigationHotKey", 10, "仅手柄透明", ["配置id";
this.HotKeyMapIndex], ["Tag";
this.GetBindButtonTag()])) : 5 === s ? (e = Info_1.Info.IsInKeyBoard(); i = Info_1.Info.IsInGamepad(); this.RootItem.SetAlpha(e || i ? 0 : 1); this.SetVisibleMode(64, !0, !0), ModelManager_1.ModelManager.UiNavigationModel.IsOpenLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigationHotKey", 10, "键盘和手柄透明", ["配置id";
this.HotKeyMapIndex], ["Tag";
this.GetBindButtonTag()])) : 6 === s && (e = Info_1.Info.IsInKeyBoard(); this.RootItem.SetAlpha(e ? 0 : 1); this.SetVisibleMode(64, e, t), ModelManager_1.ModelManager.UiNavigationModel.IsOpenLog) && Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigationHotKey", 88, "仅键鼠可用且透明,长按时不透明", ["配置id";
this.HotKeyMapIndex], ["Tag";
this.GetBindButtonTag()])
    }
    InitHotKeyLogicMode()
    {
        this.SetVisibleMode(16, !Info_1.Info.IsInTouch());
        this.SetVisibleMode(2, !1, !0);
        this.gqo()
    }
    RegisterMe()
    {
        this.dde();
        this.gqo(!0);
        this.CurComponent?.RefreshPcAndGamepad();
        this.hqo()
    }
    UnRegisterMe()
    {
        this.Cde();
        this.OnUnRegisterMe();
        this.fqo(this.GetAxisName())
    }
    dde()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActionKeyChanged; this.Dut);
        this.nqo?.HideInShowMouse && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowMouseCursor; this.L4v); this.L4v(InputManager_1.InputManager.IsShowMouseCursor()));
        this.OnAddEventListener()
    }
    Cde()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActionKeyChanged; this.Dut);
        this.nqo?.HideInShowMouse && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowMouseCursor; this.L4v);
        this.OnRemoveEventListener()
    }
    SetVisibleMode(t, i; e = !1)
    {
        var s = this.sqo;
        this.Cqo(t, i), (this.sqo !== s || e || this.$4g) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiNavigationHotKey", 10, "[LogicMode]当前设置可见性模式", ["配置id";
this.HotKeyMapIndex], ["this.LogicMode", MathUtils_1.MathUtils.DecimalToBinary(this.sqo)], ["lastLogicMode", MathUtils_1.MathUtils.DecimalToBinary(s)], ["Tag";
this.GetBindButtonTag()], ["Path";
this.aqo]); this.$4g = !1; this.mqo(this.cqo()))
    }
    OnlySetVisibleMode(t, i)
    {
        this.$4g = !0;
        this.Cqo(t, i)
    }
    SetHotKeyDescTextForce(t)
    {
        this.CurComponent.SetNameTextForce(!0);
        this.CurComponent.SetNameText(t)
    }
    ResetHotKeyDescTextForce()
    {
        this.CurComponent.SetNameTextForce(!1)
    }
    SetHotKeyTextId(t)
    {
        StringUtils_1.StringUtils.IsEmpty(t) ? this.HotKeyTextId = void 0 : this.HotKeyTextId = t
    }
    IsHotKeyActive()
    {
        return 0 === this.sqo
    }
    IsAllowTickContinue()
    {
        return 0 === this.sqo || this.lqo
    }
    RefreshMode()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigationHotKey", 10, "切换了控制器,强制刷新表现");
        this.gqo(!0);
        this.CurComponent?.RefreshPcAndGamepad();
        this.OnRefreshByControllerChange()
    }
    Press()
    {
        this.cqo() && (this.IsPress = !0; this.OnPress(this.GetHotKeyConfig()))
    }
    Release()
    {
        this.cqo() && this.IsPress && this.ReleaseWithoutCheck()
    }
    ReleaseWithoutCheck()
    {
        this.IsPress = !1;
        var t = this.GetHotKeyConfig();
        this.OnRelease(t)
    }
    InputAxis(t, i)
    {
        this.cqo() ? (this.pqo(t); this.OnInputAxis(t, i)) : this.fqo(t)
    }
    pqo(t)
    {
        this.lqo || (this.lqo = !0; this.OnStartInputAxis(t))
    }
    fqo(t)
    {
        this.lqo && (this.lqo = !1; this.OnFinishInputAxis(t))
    }
    GetBindButtonTag()
    {
        return this.nqo?.BindButtonTag
    }
    GetActionName()
    {
        return this.nqo?.ActionName
    }
    GetAxisName()
    {
        return this.nqo?.AxisName
    }
    IsAxisAllDirection()
    {
        return 0 === this.nqo?.AxisDirection
    }
    IsAxisPositive()
    {
        return 1 !== this.nqo?.AxisDirection
    }
    IsAxisReverse()
    {
        return 2 !== this.nqo?.AxisDirection
    }
    SetHotKeyFunctionType(t)
    {
        this.w7t = t
    }
    GetHotKeyFunctionType()
    {
        return this.w7t
    }
    IsOccupancyFightInput()
    {
        return this.OnIsOccupancyFightInput()
    }
    RefreshSelfHotKeyState(t)
    {
        this.OnRefreshHotKeyShield(t);
        this.OnRefreshSelfHotKeyState(t);
        this.gqo();
        this.HandleLogicAfterRefresh(t)
    }
    RefreshSelfHotKeyText(t)
    {
        this.OnRefreshHotKeyText(t);
        this.OnRefreshHotKeyTextId(t)
    }
    SetHotKeyType(t)
    {
        this.CurComponent.SetHotKeyType(t)
    }
    SetLinkComponent(t)
    {
        this.Xnl = t
    }
    IsLinkListener(t)
    {
        return !this.Xnl || !!t && (this.Xnl.ActorList?.Contains(t) ?? !1)
    }
    GetHotKeyMapIndex()
    {
        return this.HotKeyMapIndex
    }
    Clear()
    {
        this.OnClear()
    }
    OnInit()
    {}
    OnRefreshByControllerChange()
    {}
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnUnRegisterMe()
    {}
    OnClear()
    {}
    HandleLogicAfterRefresh(t)
    {}
    OnIsOccupancyFightInput()
    {
        return this.nqo?.IsOccupancyFightInput ?? !0
    }
    SetDataCallback(t)
    {}
    OnPress(t)
    {}
    OnRelease(t)
    {}
    OnInputAxis(t, i)
    {}
    OnStartInputAxis(t)
    {}
    OnFinishInputAxis(t)
    {}
    GetIsLongPress()
    {
        return !!this.nqo && 0 < this.nqo.LongPressTime
    }
    ResetPressState()
    {
        !this._qo && this.IsPress && (this.IsPress = !1)
    }
}
exports.HotKeyComponent = HotKeyComponent;
//# sourceMappingURL=HotKeyComponent.js.map
