"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionHintView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
InputLayerHelper_1 = require("../../../NewWorld/Character/Common/Component/Input/InputLayerHelper/InputLayerHelper");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
GuideConfig_1 = require("../../Guide/GuideConfig");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
InteractionDefine_1 = require("../InteractionDefine");
InteractionProcessor_1 = require("../InteractionProcessor");
FishTipItem_1 = require("./FishTipItem");
InteractionGuide_1 = require("./InteractionGuide");
InteractionHint_1 = require("./InteractionHint");
InteractionLongPressButtonDefine_1 = require("./InteractionLongPressButtonDefine");
InteractionLongPressHud_1 = require("./InteractionLongPressHud");
LONG_PRESS_SHOW_TIME = 100;
class InteractionHintView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.xqe = void 0;
        this.Eui = 0;
        this.Sui = void 0;
        this.yui = 1;
        this.Iui = 0;
        this.Tui = 0;
        this.Lui = 0;
        this.Dui = 0;
        this.Rui = InteractionDefine_1.LERP_TIME;
        this.C21 = -1;
        this.Uui = 0;
        this.Aui = void 0;
        this.Pui = [];
        this.xui = 0;
        this.wui = !1;
        this.Bui = void 0;
        this.bui = void 0;
        this.qui = void 0;
        this.ai_ = void 0;
        this._E0 = void 0;
        this.Dwt = void 0;
        this.fkS = 0;
        this.CkS = void 0;
        this.pkS = void 0;
        this.uE0 = void 0;
        this.xut = 0;
        this.Gui = !1;
        this.Nui = 0;
        this.Oui = 0;
        this.kui = 0;
        this.Fui = !1;
        this.Vui = 0;
        this.Hui = void 0;
        this.jui = !1;
        this.IsHoverHint = !1;
        this.Wui = !1;
        this.YJs = !1;
        this.XQa = !1;
        this.dtp = void 0;
        this.He0 = [];
        this.je0 = 0;
        this.Uay = void 0;
        this.Kui = !1;
        this.nla = !1;
        this.lqt = () =>
        {
            this.eci();
            this.Jla();
            this.zla()
        };
        this.Mzt = () =>
        {
            this.Lri()
        };
        this.Qui = () =>
        {
            this.CloseMe()
        };
        this.Yui = () =>
        {
            var t = new InteractionHint_1.InteractionHint;
            return t.BindOnHover(this.Jui), t.BindOnUnHover(this.zui), t.BindOnPointDownCallback(this._tp), t.BindOnPointUpCallback(this.utp), t
        };
        this.Jui = t =>
        {
            this.IsHoverHint = !0;
            t = t.ActorIndex;
            this.Oei(t)
        };
        this.zui = t =>
        {
            this.IsHoverHint = !1;
            this.Hui?.SetSelected(!0)
        };
        this._tp = (t, i) =>
        {
            this.mtp(!0, i)
        };
        this.utp = (t, i) =>
        {
            this.mtp(!1, i)
        };
        this.fZt = t =>
        {
            t || (this.IsHoverHint = !1)
        };
        this.tci = () =>
        {
            Info_1.Info.IsInTouch() && this.ici() && this.oci()
        };
        this.rci = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]自动拾取-----成功拾取", ["IsAutoPicked";
this.Gui]);
            this.Gui ? this.nci() : this.wui = !1
        };
        this.sci = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]刷新交互选项时");
            this.wui = !1;
            this.wui ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]刷新交互选项 - 自动拾取中", ["Count";
this.Pui?.length]) : this.bui ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]刷新交互选项 - 下一帧会刷新交互选项") : this.bui = TimerSystem_1.TimerSystem.Next(this.K8a)
        };
        this.K8a = () =>
        {
            this.aci(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]刷新交互选项 - 开始刷新交互选项", ["Count";
this.Pui?.length]);
            this.$8a(this.Pui).then(() =>
            {
                this.vci();
                this.lci()
            }, () =>
            {});
            this.bui = void 0
        };
        this.bMe = (t, i) =>
        {
            this.xay(t) && (0 === i ? this._ci() : 1 === i && (this.Hui ? this.$ui() : this.jui = !0))
        };
        this.Oit = () =>
        {
            this.oci()
        };
        this.uci = (t, i) =>
        {
            0 === i && this.cci(void 0, -1)
        };
        this.cci = (t, i) =>
        {
            0 === i || this.IsHoverHint || 1 !== this.Sui.GetDisplayGridNum() && this.SelectHint(0 < i)
        };
        this.mci = (t, i) =>
        {
            0 === i && this.SelectHint(!0)
        };
        this.dci = (t, i) =>
        {
            0 === i && this.SelectHint(!1)
        };
        this.Eqt = (t, i) =>
        {
            i = i.TouchType;
            t = Number(t);
            t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(t);
            t && (0 === i ? this.Fui = t.IsTouchComponentContainTag(InteractionDefine_1.autoPickUpTag) : 1 === i && (this.Fui && t.IsTouchComponentContainTag(InteractionDefine_1.autoPickUpTag) && this.oci(); this.Fui = !1))
        }
    }
    get hLt()
    {
        return this.C21
    }
    set hLt(t)
    {
        this.C21 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectHintChange, t)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.tci]]
    }
    OnAddEventListener()
    {
        this.zla(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InteractionViewUpdate; this.sci), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HideInteractView; this.Qui), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowMouseCursor; this.fZt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInteractDropItemSuccess; this.rci), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddCallback(19; this.Mzt)
    }
    zla()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.WheelAxis; this.cci), void 0 !== ModelManager_1.ModelManager.InteractionModel.LockInteractionEntity ? (this.Kui = !0, Info_1.Info.IsInGamepad() ? (this.nla = !0, InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆上; this.mci), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆下; this.dci)) : (InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.mci), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.dci)), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.bMe)) : (InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.通用交互; this.bMe), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.切换交互; this.uci));
        this.Uay || (this.Uay = new InputLayerHelper_1.InputLayerHelper; this.Uay.Init(5); this.Uay.GetInputLayer()?.Init(() => this.Bay(), () =>
        {
            this.kay()
        }, () =>
        {
            this.Gay()
        }));
        this.Uay.AddInputLayer(), InputDistributeController_1.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2, InputMappingsDefine_1.touchIdMappings.Touch3, InputMappingsDefine_1.touchIdMappings.Touch4, InputMappingsDefine_1.touchIdMappings.Touch5, InputMappingsDefine_1.touchIdMappings.Touch6, InputMappingsDefine_1.touchIdMappings.Touch7, InputMappingsDefine_1.touchIdMappings.Touch8, InputMappingsDefine_1.touchIdMappings.Touch9, InputMappingsDefine_1.touchIdMappings.Touch10]; this.Eqt)
    }
    OnRemoveEventListener()
    {
        this.Jla(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InteractionViewUpdate; this.sci), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HideInteractView; this.Qui), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowMouseCursor; this.fZt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInteractDropItemSuccess; this.rci), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveCallback(19; this.Mzt)
    }
    Jla()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.WheelAxis; this.cci);
        this.Kui ? (this.Kui = !1; this.nla ? (this.nla = !1, InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆上; this.mci), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆下; this.dci)) : (InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.mci), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.dci)), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.bMe)) : (InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.通用交互; this.bMe), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.切换交互; this.uci));
        this.Uay?.RemoveInputLayer(), InputDistributeController_1.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2, InputMappingsDefine_1.touchIdMappings.Touch3, InputMappingsDefine_1.touchIdMappings.Touch4, InputMappingsDefine_1.touchIdMappings.Touch5, InputMappingsDefine_1.touchIdMappings.Touch6, InputMappingsDefine_1.touchIdMappings.Touch7, InputMappingsDefine_1.touchIdMappings.Touch8, InputMappingsDefine_1.touchIdMappings.Touch9, InputMappingsDefine_1.touchIdMappings.Touch10]; this.Eqt)
    }
    Lri()
    {
        var t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(19);
        this.SetUiActive(t), t && !ModelManager_1.ModelManager.InteractionModel.LockInteractionEntity && (this.jui = !1, InputDistributeController_1.InputDistributeController.ExecuteDelayInputAction(InputMappingsDefine_1.actionMappings.通用交互))
    }
    async OnBeforeStartAsync()
    {
        this.xqe = this.GetScrollViewWithScrollbar(2);
        this.Aui = this.GetItem(3);
        this.Eui = this.xqe.ScrollSensitivity;
        this.Vui = this.Aui.GetAnchorOffsetY();
        this.Tui = this.Aui.GetAnchorOffsetY();
        var t = this.GetItem(1);
        t = (this.Sui = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.Yui, t?.GetOwner()); this.Dui = t.GetHeight(); this.Iui = this.Aui.GetHeight() / this.Dui, ModelManager_1.ModelManager.InteractionModel);
        this.xut = t.AutoLongPressTime + t.ShowLongPressTime + LONG_PRESS_SHOW_TIME;
        this.aci(), await this.$8a(this.Pui)
    }
    async OnShowAsyncImplementImplement()
    {
        this.Lri(), await super.OnShowAsyncImplementImplement()
    }
    OnAfterShow()
    {
        this.lci();
        this.hi_();
        this.Oei(0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInteractViewVisibleChanged, !0)
    }
    OnAfterHide()
    {
        this.vkS();
        this.Hui = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInteractViewVisibleChanged, !1);
        this.gtp();
        this._E0?.UnbindEntity()
    }
    mtp(t, i)
    {
        if (this.Gui = !1; this.Zui(); this.dtp && 0 <= i && i < this.dtp.length)
        {
            var e = this.dtp[i];
            if (t)
            {
                if (!this.GWv()) return;
                e.OnPress()
            }
            else e.OnRelease();
            e.IsCompleted() && (this.InteractPawn(i, !0), e.Reset())
        }
    }
    oci()
    {
        this.Gui = !0;
        this.wui = !0;
        this.kui = this.Pui.length;
        this.Nui = 0;
        this.Oui = 0;
        var t = ModelManager_1.ModelManager.InteractionModel;
        Info_1.Info.IsInTouch() ? t.SaveTriggerMobileGuide(!0) : t.SaveTriggerDesktopGuide(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]自动拾取-----开始", ["AutoPickLength";
this.kui]);
        this.nci()
    }
    nci()
    {
        this.Oui++;
        var t = this.Pui[this.Nui];
        (!t?.Valid || (ModelManager_1.ModelManager.InteractionModel.CanAutoPickUp(t) || (this.Nui++; this.nci()); this.InteractPawn(this.Nui) ? (this.Pui.splice(this.Nui, 1); this.$8a(this.Pui)) : (this.Nui++; this.nci()); this.Oui >= this.kui)) && this.Cci()
    }
    Cci()
    {
        this.aci(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 37, "[InteractionView]自动拾取-----结束", ["InteractLength";
this.Pui.length]);
        this.$8a(this.Pui);
        this.wui = !1
    }
    InteractPawn(t; i = !1)
    {
        if (this.$e0(t)) return this.We0(t);
        if (this.YJs) return !1;
        var e = this.Pui[t];
        if (!e?.Valid) return !1;
        e = e.GetComponent(136);
        if (!e?.IsPawnInteractive()) return !1;
        if (this.Hui)
            if (i)
            {
                if (this.Hui) this.YJs = !0;
                this.Hui.PlayReleaseSequence().then(() =>
                {
                    this.YJs = !1
                }, () =>
                {});
                i = ModelManager_1.ModelManager.InteractionModel.GetOptionInstanceIdByIndex(t), e.InteractPawn(i)
            }
        else
        {
            this.YJs = !1;
            this.Hui?.PlayReleaseSequence().then(() =>
            {}, () =>
            {});
            var i = ModelManager_1.ModelManager.InteractionModel.GetOptionInstanceIdByIndex(t);
            e.InteractPawn(i)
        }
        else i = ModelManager_1.ModelManager.InteractionModel.GetOptionInstanceIdByIndex(t), e.InteractPawn(i);
        return !0
    }
    OnBeforeDestroy()
    {
        this.vkS();
        this.Sui && (this.Sui.ClearChildren(); this.Sui = void 0);
        this.ai_?.Destroy();
        this.ai_ = void 0;
        this.qui?.Destroy();
        this.qui = void 0;
        this._E0?.Destroy();
        this._E0 = void 0;
        this.Dwt?.Destroy();
        this.Dwt = void 0;
        this.CkS = void 0;
        this.pkS = void 0;
        this.Uay?.Clear();
        this.Uay = void 0;
        this.Hui = void 0;
        this.Aui?.SetAnchorOffsetY(this.Vui);
        this.Aui = void 0;
        this.xqe && (this.xqe.ScrollSensitivity = this.Eui);
        this.Eui = 0;
        this.xqe = void 0;
        this.wui = !1;
        this.Pui.length = 0;
        this.Fui = !1;
        this.XQa = !1;
        this.gtp();
        this.dtp = void 0;
        this.He0 = [];
        this.je0 = 0;
        this.Zui();
        this.gci()
    }
    gci()
    {
        this.bui && TimerSystem_1.TimerSystem.Has(this.bui) && (TimerSystem_1.TimerSystem.Remove(this.bui); this.bui = void 0)
    }
    async $8a(t)
    {
        var i = this.Ke0();
        e = this.He0.length;
        if (0 < e && 0 < t.length)
        {
            var s = [...t];
            for (let t = 0; t < e; t++) s.push(void 0);
            await this.Sui.RefreshByDataAsync(s)
        }
        else 0 < e && 0 === t.length ? (r = new Array(e).fill(void 0), await this.Sui.RefreshByDataAsync(r)) : await this.Sui.RefreshByDataAsync(t);
        if (this.Sui)
        {
            if (0 < e)
                for (let t = 0; t < e; t++)
                {
                    var n = this.je0 + t;
                    h = this.Sui.GetLayoutItemByIndex(n);
                    h && this.He0[t] && h.RefreshByExternalInfo(this.He0[t], n)
                }
            await this.ftp();
            var r = MathUtils_1.MathUtils.Clamp(this.hLt, 0, Math.max(i - 1, 0));
            t = (this.Oei(r, !1); this.Hui && this.jui && (this.jui = !1; this.$ui()); this.Sui.GetDisplayGridNum());
            i = this.yui > this.Iui ? this.Iui : this.yui;
            r = (this.yui = t; this.yui > this.Iui ? this.Iui : this.yui);
            i !== r && (this.Lui = this.Tui + this.Dui * ((r - 1) / 2); this.Rui = 0; this.Wui = !0)
        }
    }
    async ftp()
    {
        this.gtp();
        this.dtp = [];
        var e = [];
        s = [];
        t = this.Ke0();
        for (let i = 0; i < t; i++)
        {
            var n = i < this.Pui.length ? this.Pui[i] : void 0;
            h = ModelManager_1.ModelManager.InteractionModel.GetActiveOptionByIndex(i);
            let t = void 0;
            var r = h?.LongPressInteractConfig;
            t = r && 0 < r.PressDuration ? (h = h.InstanceId - 1, new InteractionProcessor_1.LongPressInteractionProcessor(n, i, r, h)) : new InteractionProcessor_1.InstantInteractionProcessor(n, i), e[i] = t, s.push(t.LoadAsset())
        }
        this.dtp = e;
        var i = Promise.all(s),
            [i] = await Promise.all([i;
this.dE0();
this.qWv(i)]);
        return i.every(t => t)
    }
    gtp()
    {
        if (this.dtp)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "ResetInteractionProcessors");
            for (const t of this.dtp) t.Reset()
        }
    }
    aci()
    {
        this.Pui.length = 0;
        this.xui = this.pci(this.Pui);
        this.je0 = this.Pui.length;
        var t = ModelManager_1.ModelManager.InteractionModel;
        t.HasExternalInteractInfos() ? this.He0 = [...t.GetExternalInteractInfos()] : this.He0 = []
    }
    $e0(t)
    {
        return t >= this.je0 && t < this.Ke0()
    }
    Ke0()
    {
        return this.je0 + this.He0.length
    }
    Qe0(t)
    {
        if (this.$e0(t)) return t = t - this.je0;
        this.He0[t]
    }
    We0(t)
    {
        t = this.Qe0(t);
        return !!t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 106, "[InteractionView] 触发外部交互", ["Id", t.Id], ["Text", t.Info.Text]), ModelManager_1.ModelManager.InteractionModel.TriggerExternalInteractCallback(t.Id), !0)
    }
    pci(t)
    {
        return ModelManager_1.ModelManager.InteractionModel.RefreshInteractEntities(t)
    }
    OnTick(t)
    {
        if (this.Wui && (this.Rui < InteractionDefine_1.LERP_TIME ? (this.Rui += t; t = this.Aui.GetAnchorOffsetY(); t = MathUtils_1.MathUtils.Lerp(t; this.Lui, Math.min(this.Rui / InteractionDefine_1.LERP_TIME, 1)); this.Aui.SetAnchorOffsetY(t)) : this.Wui = !1); this.qui?.InAsyncLoading() || this.qui?.RefreshTextWidth(); this.dtp)
            for (let t = 0; t < this.dtp.length; t++)
            {
                var i = this.dtp[t];
                if (i instanceof InteractionProcessor_1.LongPressInteractionProcessor && i.ResolvePendingSuccessAfterEntityUpdate(), i.IsLongPressType && i.IsCompleted())
                {
                    this.InteractPawn(t, !0), i.Reset();
                    break
                }
            }
    }
    RfS(t)
    {
        return (0 <= t && t < this.Pui.length ? this.Pui[t] : void 0) && void 0 !== (t = ModelManager_1.ModelManager.InteractionModel.GetActiveOptionByIndex(t)?.LongPressInteractConfig?.LongPressButtonActionMapping?.ActionName) && "" !== t ? t : void 0
    }
    qay()
    {
        return this.RfS(this.hLt)
    }
    LSS(t)
    {
        t = this.RfS(t);
        if (t) return ModelManager_1.ModelManager.InputModel.GetCurrentInputData()?.GetAction(t)
    }
    Bay()
    {
        return this.LSS(this.hLt)
    }
    kay()
    {
        this._ci()
    }
    Gay()
    {
        this.Hui ? this.$ui() : this.jui = !0
    }
    xay(t)
    {
        return void 0 === this.qay() && (t === InputMappingsDefine_1.actionMappings.通用交互 || t === InputMappingsDefine_1.actionMappings.UI键盘F手柄A)
    }
    _ci()
    {
        if (this.Gui = !1; this.XQa = !0; this.Hui && !Info_1.Info.IsInTouch() && this.GetActive())
        {
            this.Zui();
            let t = this.ici();
            if (this.dtp && 0 <= this.hLt && this.hLt < this.dtp.length)
            {
                var i = this.dtp[this.hLt];
                if (!this.GWv()) return;
                i.OnPress(), i.IsLongPressing && (t = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "当前选中项正在长按交互, 不启动自动拾取定时器")
            }
            t && (this.Bui = TimerSystem_1.TimerSystem.Delay(this.Oit; this.xut), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "开启自动拾取定时器")
        }
    }
    Zui()
    {
        this.Bui && TimerSystem_1.TimerSystem.Has(this.Bui) && (TimerSystem_1.TimerSystem.Remove(this.Bui); this.Bui = void 0)
    }
    $ui()
    {
        var t;
        this.Zui();
        this.XQa && (this.XQa = !1; this.Gui || ModelManager_1.ModelManager.InteractionModel.InInteractCd() || this.GetActive() && this.Hui && (this.dtp && 0 <= this.hLt && this.hLt < this.dtp.length && ((t = this.dtp[this.hLt]).OnRelease(), t.IsCompleted()) && (this.InteractPawn(this.hLt, !0), t.Reset()), AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_com_option"); t = Math.max(this.Ke0() - 1, 0); this.hLt = Math.min(this.hLt, t)))
    }
    SelectHint(t)
    {
        let i = -1;
        var e = this.Ke0() - 1;
        (i = t ? (i = this.hLt - 1) < 0 ? e : i : (i = this.hLt + 1) > e ? 0 : i) < 0 || (this.Uui = i; this.Oei(this.Uui))
    }
    Oei(i; t = !0)
    {
        if ((!t || i !== this.hLt) && !Info_1.Info.IsInTouch() && this.Sui)
        {
            let t = this.Sui.GetLayoutItemByIndex(i);
            (t = t || this.Sui.GetLayoutItemByIndex(0)) && (this.Hui?.SetSelected(!1); this.dtp && 0 <= this.hLt && this.hLt < this.dtp.length && this.dtp[this.hLt].Reset(); this.dtp && i < this.dtp.length && this.dtp[i]?.IsLongPressType && t.ForceSetLongPressDisable(!0); this.Hui = t; this.hLt = i; this.Uui = -1; this.vci(); this.Sui.SelectGridProxy(i); this.xqe.ScrollTo(t.GetRootItem()))
        }
    }
    vci()
    {
        var t;
        this.ici() ? (t = ModelManager_1.ModelManager.InteractionModel; this.Hui?.SetLongPressTime(t.AutoLongPressTime)) : this.Hui?.SetLongPressTime(0)
    }
    mE0()
    {
        var t;
        return !(!this.dtp || 1 !== this.dtp.length || !(t = this.dtp[0]).IsLongPressType || "TimeBackInteract" !== t.StyleType)
    }
    async gE0()
    {
        var t, i;
        return this._E0 || ((t = this.GetItem(5)) ? (i = new InteractionLongPressHud_1.InteractionLongPressHud, await (this._E0 = i).CreateThenShowByResourceIdAsync("UiItem_InteractLongPressHud", t, !1), i) : void 0)
    }
    async dE0()
    {
        var t, i, e;
        this.mE0() ? this.Pui[0]?.Valid ? (t = await this.gE0()) && (this.mE0() ? (i = this.Pui[0])?.Valid ? (e = this.dtp[0]; t.SetContentTid(e.TidContent); t.SetStartProgress(e.StartProgress), t.BindEntity(i); this.fE0(i)) : (t.UnbindEntity(); this.cE0()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 80, "[InteractionHintView] RefreshLongPressHud 异步加载后场景发生变化, 取消绑定", ["ProcessorCount";
this.dtp?.length ?? 0], ["IsLongPressType";
this.dtp?.[0]?.IsLongPressType ?? !1]), t.UnbindEntity(); this.cE0())) : (this._E0?.UnbindEntity(); this.cE0()) : (this._E0 && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 80, "[InteractionHintView] RefreshLongPressHud 不满足单选项长按场景, 跳过绑定", ["ProcessorCount";
this.dtp?.length ?? 0], ["IsLongPressType";
this.dtp?.[0]?.IsLongPressType ?? !1]); this._E0.UnbindEntity()); this.cE0())
    }
    OWv()
    {
        return void 0 !== this.ykS()
    }
    SkS()
    {
        if (this.dtp && 1 === this.dtp.length)
        {
            var t = this.dtp[0];
            if (t.IsLongPressType) return t.StyleType
        }
    }
    ykS()
    {
        var t = this.SkS();
        return void 0 === t ? void 0 : InteractionLongPressButtonDefine_1.longPressButtonStyles.get(t)
    }
    FWv()
    {
        return void 0 !== this.Dwt && void 0 !== this.pkS && this.dtp?.[0] === this.pkS
    }
    GWv()
    {
        return !(this.OWv() && !this.FWv())
    }
    NWv()
    {
        return !!this.dtp?.some(t =>
        {
            return !!t.IsLongPressType && void 0 !== (t = t.StyleType) && InteractionLongPressButtonDefine_1.longPressButtonStyles.has(t)
        })
    }
    VWv(t)
    {
        this.Aui?.SetUIActive(t)
    }
    async HWv(t, i)
    {
        return this.Dwt && this.CkS !== t && (this.Dwt.Destroy(); this.Dwt = void 0; this.CkS = void 0);
        this.Dwt || (this.RootItem ? this.jWv(i) : void 0)
    }
    async jWv(t)
    {
        var i = this.RootItem;
        e = t.Create();
        try
        {
            await e.CreateByResourceIdAsync(t.ResourceId, i, !1)
        }
        catch
        {
            return Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 102, "[LongPressButton] 按钮资源加载失败, 禁止本次交互", ["ResourceId", t.ResourceId]), void e.Destroy()
        }
        return e.BindPress(t =>
        {
            this.mtp(t, 0)
        }), e
    }
    async qWv(t)
    {
        this.vkS();
        var i, e, s, n, h;
        r = this.fkS;
        this.OWv() ? (i = this.Pui[0]; e = this.dtp?.[0]; s = this.SkS(); n = this.ykS(), i?.Valid && e instanceof InteractionProcessor_1.LongPressInteractionProcessor && void 0 !== s && n && ([t, h] = await Promise.all([this.HWv(s, n), t]), t && h.every(t => t) && r === this.fkS && i.Valid ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 102, "[LongPressButton] 进入按钮模式, 绑定 entity", ["entityValid", i.Valid]); h = this.RfS(0); r = ModelManager_1.ModelManager.InputModel.GetCurrentInputData()?.GetAction(h ?? InputMappingsDefine_1.actionMappings.通用交互); this.Dwt = t; this.CkS = s; this.pkS = e, t.BindEntity(i, h); this.VWv(!1), e.ActivateRestriction(r, n.CreateRestriction()); this.fE0(i)) : this.MkS(t))) : this.NWv() && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[InteractionHintView] 按钮样式交互不满足单选项场景, 回退列表", ["ProcessorCount";
this.dtp?.length ?? 0])
    }
    vkS()
    {
        this.fkS++;
        this.pkS?.ExitRestriction();
        this.pkS = void 0;
        this.Dwt?.UnbindEntity();
        this.cE0();
        this.VWv(!0)
    }
    MkS(t)
    {
        t && t !== this.Dwt && t.Destroy()
    }
    fE0(t)
    {
        this.uE0 && this.uE0 !== t && this.uE0.Valid && this.CE0(this.uE0, !1);
        this.CE0(t, !0);
        this.uE0 = t
    }
    cE0()
    {
        this.uE0?.Valid && this.CE0(this.uE0, !1);
        this.uE0 = void 0
    }
    CE0(t, i)
    {
        t.GetComponent(337)?.SetSuppressLongPressProgress(i)
    }
    lci()
    {
        var t = ModelManager_1.ModelManager.InteractionModel;
        if (t.IsInShowAutoInteractionGuideCountLimit())
        {
            var i = Info_1.Info.IsInTouch();
            if (i)
            {
                if (t.IsTriggerMobileGuide) return
            }
            else if (t.IsTriggerDesktopGuide) return;
            this.xui <= t.ActiveInteractGuideCount || this.qui || (i ? this.Mci().then(t =>
            {
                t.Refresh("MobileAutoPickUpText")
            }, () =>
            {}) : this.Mci().then(t =>
            {
                t.Refresh("DesktopAutoPickUpText")
            }, () =>
            {}), t.SaveAutoInteractionGuideAppearCount(t.AutoInteractionGuideAppearCount + 1))
        }
    }
    async Mci()
    {
        var t = this.GetItem(5);
        return this.qui = new InteractionGuide_1.InteractionGuide, await this.qui.CreateThenShowByResourceIdAsync("UiItem_GuideNPCActScroll", t, !1);
        this.qui
    }
    eci()
    {
        this.qui && (Info_1.Info.IsInTouch() ? this.qui.Refresh("MobileAutoPickUpText") : this.qui.Refresh("DesktopAutoPickUpText"))
    }
    hi_()
    {
        for (const s of this.Pui)
            if (s && s.Valid)
            {
                var t = ModelManager_1.ModelManager.InteractionModel.GetInteractController(s);
                if (!t) return;
                var i = t.GetInteractAdditionalInfoType();
                if ("FishingPoint" === i)
                {
                    ModelManager_1.ModelManager.GameAudioModel?.PlayFishingAudio(IAction_1.EGondolaVoiceTriggeredType.NearFishingPoint);
                    var i = t.CreatureData;
                    e = i?.GetPbDataId() ?? 0;
                    i = i?.GetCreatureDataId() ?? 0;
                    t = t.CreatureData?.GetBaseInfo()?.Category?.FishingMechanismType ?? "FishingPoint";
                    this.li_(e, i, t);
                    break
                }
            }
    }
    async li_(t, i, e)
    {
        var s = this.GetItem(5);
        return this.ai_ = new FishTipItem_1.FishTipItem, await this.ai_.CreateThenShowByResourceIdAsync("UiItem_FishTips", s, !1), "FishingPoint" === e ? this.ai_.RefreshByFishingPoint(t) : "DynamicFishingPoint" === e && this.ai_.RefreshByDynamicFishingPoint(i);
        this.ai_
    }
    ici()
    {
        return 0 < this.xui
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        var i;
        if (2 === t.length && t[0] === GuideConfig_1.GuideConfig.TabTag) return (i = this.Sui.GetLayoutItemList()).length <= 0 ? void 0 : [i = i[0].GetButtonForGuide(), i];
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 54, "聚焦引导extraParam项配置有误", ["configParams", t])
    }
    OnGetLayer()
    {
        return UiLayerType_1.ELayerType.Normal
    }
}
exports.InteractionHintView = InteractionHintView;
//# sourceMappingURL=InteractionHintView.js.map
