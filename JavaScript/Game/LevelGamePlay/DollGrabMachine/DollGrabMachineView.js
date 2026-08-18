"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
ItemHintDefines_1 = require("../../Module/ItemHint/Data/ItemHintDefines");
ItemHintViewNew_1 = require("../../Module/ItemHint/Views/ItemHintViewNew");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../Ui/UiManager");
DollGrabDefine_1 = require("./DollGrabDefine");
DollGrabMachineCaptionPanel_1 = require("./View/DollGrabMachineCaptionPanel");
DollGrabMachineJoystick_1 = require("./View/DollGrabMachineJoystick");
DollGrabMachineMissionPanel_1 = require("./View/DollGrabMachineMissionPanel");
class DollGrabMachineView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.iO0 = void 0;
        this.rD0 = void 0;
        this.Kda = void 0;
        this.Xut = void 0;
        this.oD0 = void 0;
        this.nD0 = void 0;
        this.t0v = void 0;
        this.sD0 = void 0;
        this.aD0 = void 0;
        this.xNp = void 0;
        this.hD0 = void 0;
        this.lD0 = void 0;
        this.q80 = void 0;
        this.G80 = void 0;
        this.Umv = void 0;
        this.T30 = void 0;
        this.zuo = [];
        this.Dmv = new Map;
        this.xmv = void 0;
        this.Bmv = void 0;
        this.kmv = void 0;
        this.Gmv = void 0;
        this.qmv = void 0;
        this.zSv = void 0;
        this.YW0 = 0;
        this.$pt = void 0;
        this.JSv = (e, t) =>
        {
            1 === t ? this.bK0() : this.AK0()
        };
        this.lqt = () =>
        {
            let e = 0;
            if (Info_1.Info.IsInTouch() ? e = 2 : Info_1.Info.IsInGamepad() ? e = 3 : Info_1.Info.IsInKeyBoard() && (e = 1), e !== this.YW0) switch (this.RK0(); this.YW0 = e)
            {
                case 1:
                    this.ZSv();
                    break;
                case 2:
                    this.bK0();
                    break;
                case 3:
                    this.HHc()
            }
        };
        this._D0 = e =>
        {
            UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[OnDollGrabMachineStartCoolDown] Close DollGrabMachineSeltView"), UiManager_1.UiManager.CloseView("DollGrabMachineSeltView"));
            var t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text");
            this.rD0?.SetText(t ?? "抓取");
            this.rD0?.SetUIActive(!0);
            this.Omv(2);
            this.iO0?.SetSelfInteractive(!1);
            this.lD0?.SetUIActive(!1), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("DollGrabMachineCountDownView"), UiManager_1.UiManager.OpenView("DollGrabMachineCountDownView");
            this.T30 = e, EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.R30)
        };
        this.R30 = () =>
        {
            this.T30?.();
            this.T30 = void 0;
            this.iO0?.SetSelfInteractive(!0);
            this.sD0?.SetValue(1);
            this.aD0?.SetValue(0);
            this.xNp?.SetUIActive(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.oO0) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.oO0);
            2 === this.YW0 && this.zSv?.ShowBattleVisibleChildView()
        };
        this.$Rf = (e, t) =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnAxisMoveInput(e, t)
        };
        this.bOi = (e, t) =>
        {
            e === InputMappingsDefine_1.actionMappings.Ui方向上 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向前移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向下 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向后移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向左 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向左移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向右 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向右移动", t), Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[input] OnInput", ["ActionName", e], ["ActionType", t.toString()])
        };
        this.uD0 = () =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickGrab() : ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickStart()
        };
        this.cD0 = e =>
        {
            switch (e)
            {
                case "TimeUp":
                    UiManager_1.UiManager.OpenView("DollGrabMachineTimeUpView");
                    break;
                case "GetAll":
                    UiManager_1.UiManager.OpenView("DollGrabMachineGetAllView");
                    break;
                case "Exit":
                    UiManager_1.UiManager.OpenView("DollGrabMachineSeltView")
            }
            UiManager_1.UiManager.IsViewOpen("DollGrabFloatCountDownView") && UiManager_1.UiManager.CloseView("DollGrabFloatCountDownView");
            this.xNp?.SetUIActive(!1);
            this.iO0?.SetSelfInteractive(!1);
            2 === this.YW0 && this.zSv?.HideBattleVisibleChildView(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode && this.$6v()
        };
        this.rO0 = () =>
        {
            UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[OnDollGrabMachineRestart] Close DollGrabMachineSeltView"), UiManager_1.UiManager.CloseView("DollGrabMachineSeltView")), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.rD0, "Btn_GrabDoll_Text"); this.rD0?.SetUIActive(!0); this.Omv(2); this.iO0?.SetSelfInteractive(!1), UiManager_1.UiManager.OpenView("DollGrabEndlessStartView")) : (this.rD0?.SetUIActive(!1); this.Omv(0); this.lD0?.SetUIActive(!0); this.iO0?.SetSelfInteractive(!0));
            this.Fmv(!1)
        };
        this.oO0 = e =>
        {
            if (ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady) switch (e)
            {
                case 1:
                case 4:
                    this.iO0?.SetSelfInteractive(!1);
                    break;
                case 0:
                    var t;
                    this.iO0?.SetSelfInteractive(!0), ControllerHolder_1.ControllerHolder.DollGrabMachineController.HasGrabbingActor ? (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"); this.rD0?.SetText(t ?? "松开"); this.Omv(1)) : (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"); this.rD0?.SetText(t ?? "抓取"); this.Omv(2))
            }
        };
        this.nO0 = e =>
        {
            var t;
            e && 0 === ControllerHolder_1.ControllerHolder.DollGrabMachineController.ClawState ? (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"); this.rD0?.SetText(t ?? "松开"); this.Omv(1)) : e || 0 !== ControllerHolder_1.ControllerHolder.DollGrabMachineController.ClawState || (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"); this.rD0?.SetText(t ?? "抓取"); this.Omv(2))
        };
        this.O80 = e =>
        {
            this.q80?.SetUIActive(!0);
            this.G80?.SetText(`+${(e/1e3).toString()}s`);
            this.$pt?.PlayLevelSequenceByName("Time_Up")
        };
        this.fD0 = (e, t) =>
        {
            var i = new ItemHintViewNew_1.ItemHintViewNewData;
            this.zuo.push(...t), UiManager_1.UiManager.IsViewOpen("ItemHintViewNew") || (i.CheckPriorNext = () => 0 < this.zuo.length; i.ShiftPriorItem = () =>
            {
                var e = this.zuo.shift();
                t = new ItemHintDefines_1.ItemRewardInfo;
                e = (t.ItemId = e.ItemId; t.ItemCount = e.Count, ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId));
                return t.Quality = e.QualityId, t
            }, UiManager_1.UiManager.OpenViewAsync("ItemHintViewNew", i).then(e =>
            {
                e || Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineView] 道具提示界面打开失败")
            }))
        };
        this.i0v = (e, t) =>
        {
            this.oD0?.SetText("" + e);
            this.nD0?.SetText("+" + t);
            this.t0v?.SetUIActive(!0);
            this.$pt?.PlayLevelSequenceByName("Score_Up")
        };
        this.Fmv = e =>
        {
            e ? (this.xmv.SetColor(this.qmv); this.SetSpriteByPath(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.进度条危险.ToAssetPathName() ?? ""; this.Bmv, !1)) : (this.xmv.SetColor(this.Gmv); this.SetSpriteByPath(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.进度条安全.ToAssetPathName() ?? ""; this.Bmv, !1))
        };
        this.yct = e =>
        {
            "Score_Up" === e && this.t0v?.SetUIActive(!1), "Time_Up" === e && this.q80?.SetUIActive(!1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UISliderComponent], [8, UE.UISliderComponent], [9, UE.UIItem], [10, UE.UIArtText], [11, UE.UIArtText], [12, UE.UIItem], [13, UE.UIArtText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UISprite], [17, UE.UISprite], [18, UE.UITexture]];
        this.BtnBindInfo = [[1;
this.uD0]]
    }
    async OnBeforeStartAsync()
    {
        this.Kda = new DollGrabMachineCaptionPanel_1.DollGrabMachineCaptionPanel;
        this.Xut = new DollGrabMachineMissionPanel_1.DollGrabMachineMissionPanel;
        this.q80 = this.GetItem(12);
        this.G80 = this.GetArtText(13);
        var e = [];
        e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.投币按钮图标.ToAssetPathName(); this.Dmv, 0)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪松开按钮图标.ToAssetPathName(); this.Dmv, 1)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪抓取按钮图标.ToAssetPathName(); this.Dmv, 2)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪常态按钮图标.ToAssetPathName(); this.Dmv, 3)), e.push(this.Kda.CreateByActorAsync(this.GetItem(0).GetOwner())), e.push(this.Xut.CreateByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(e)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        this.AddEventListener();
        this.rD0 = this.GetText(2);
        this.iO0 = this.GetButton(1);
        this.Umv = this.GetTexture(18);
        this.lD0 = this.GetItem(3);
        this.kmv = this.Umv.GetOwner().GetComponentByClass(UE.UITextureTransitionComponent.StaticClass());
        this.Xut?.RefreshPanel(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (this.GetItem(9).SetUIActive(!0); this.oD0 = this.GetArtText(10); this.nD0 = this.GetArtText(11); this.t0v = this.nD0?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()); this.$6v(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.rD0, "Btn_GrabDoll_Text"); this.rD0?.SetUIActive(!0); this.Omv(2); this.iO0?.SetSelfInteractive(!1); this.Omv(2); this.lD0?.SetUIActive(!1), UiManager_1.UiManager.OpenView("DollGrabEndlessStartView")) : (this.GetItem(9).SetUIActive(!1); this.hD0 = this.GetText(4); this.hD0?.SetText(ControllerHolder_1.ControllerHolder.DollGrabMachineController.PlayCost.toString()); this.lD0?.SetUIActive(!0); this.rD0?.SetUIActive(!1); this.Omv(0));
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.$pt?.BindSequenceCloseEvent(this.yct);
        this.Exv();
        this.YW0 = 0;
        this.lqt();
        this.zSv ? this.zSv.HideBattleVisibleChildView() : this.GetItem(6)?.SetUIActive(!1);
        const e = new CustomPromise_1.CustomPromise;
        this.rxv(() =>
        {
            e.SetResult(void 0)
        }), await e.Promise
    }
    OnBeforeHide()
    {
        this.RemoveEventListener(), UiManager_1.UiManager.IsViewOpen("DollGrabFloatCountDownView") && UiManager_1.UiManager.CloseView("DollGrabFloatCountDownView"), UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && UiManager_1.UiManager.CloseView("DollGrabMachineSeltView");
        this.RK0();
        this.zSv && (this.zSv.Reset(); this.zSv.HideBattleVisibleChildView(); this.zSv = void 0)
    }
    Exv()
    {
        this.sD0 = this.GetSlider(7);
        this.aD0 = this.GetSlider(8);
        this.sD0?.SetValue(1);
        this.aD0?.SetValue(0);
        this.xNp = this.GetItem(14);
        this.xNp?.SetUIActive(!1);
        this.q80?.SetUIActive(!1);
        this.xmv = this.GetSprite(17);
        this.Bmv = this.GetSprite(16);
        this.Gmv = this.xmv.Color;
        this.qmv = this.xmv.changeColor
    }
    rxv(t)
    {
        MathUtils_1.MathUtils.CommonTempVector.FromUeVector(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.相机位置), MathUtils_1.MathUtils.CommonTempRotator.FromUeRotator(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.相机旋转);
        var e = new DollGrabDefine_1.DollGrabCameraConfig(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.淡入时间, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.淡出时间, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.关闭镜头碰撞, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.关闭镜头虚化, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.Fov);
        i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDollGrabMachineComponent.Entity.GetComponent(219);
        ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(i, e, DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON; e =>
        {
            1 === e && t()
        })
    }
    async EEu()
    {
        this.zSv = new DollGrabMachineJoystick_1.DollGrabMachineJoystick;
        var e = this.GetItem(6);
        await this.zSv.CreateByActorAsync(e.GetOwner(); this.RootItem);
        this.zSv.ShowBattleVisibleChildView();
        this.zSv?.RegisterOnAxisInput(this.$Rf)
    }
    ZSv()
    {
        InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    eMv()
    {
        InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    bK0()
    {
        this.zSv ? this.zSv.ShowBattleVisibleChildView() : this.EEu()
    }
    AK0()
    {
        this.zSv ? this.zSv.HideBattleVisibleChildView() : this.GetItem(6)?.SetUIActive(!1)
    }
    HHc()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    $Hc()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    RK0()
    {
        switch (this.YW0)
        {
            case 1:
                this.eMv();
                break;
            case 2:
                this.AK0();
                break;
            case 3:
                this.$Hc()
        }
    }
    OnTick(e)
    {
        !TickSystem_1.TickSystem.IsPaused && this.sD0 && this.aD0 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady && (this.zSv?.Tick(e); e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTime / ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit; this.sD0?.SetValue(e); this.aD0?.SetValue(e - ControllerHolder_1.ControllerHolder.DollGrabMachineController.AddRemainingTime / ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit))
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this._D0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.cD0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.rO0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.oO0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.nO0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.O80), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown; this.Fmv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange; this.JSv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.i0v) : EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this._D0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.cD0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.rO0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.nO0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.O80), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown; this.Fmv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange; this.JSv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.i0v) : EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.oO0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.oO0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.R30) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.R30)
    }
    $6v()
    {
        this.oD0?.SetText("0");
        this.t0v?.SetUIActive(!1)
    }
    Omv(e)
    {
        this.Umv && this.Dmv.has(e) && (this.Umv.SetTexture(this.Dmv.get(e)); this.kmv.SetAllStateTexture(this.Dmv.get(e)))
    }
    async $In(e, t, i)
    {
        if (e && "" !== e)
        {
            const s = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture; e =>
            {
                e && t.set(i, e);
                s.SetResult()
            }, 100; this.MemoryTag), s.Promise
        }
    }
}
exports.DollGrabMachineView = DollGrabMachineView;
//# sourceMappingURL=DollGrabMachineView.js.map
