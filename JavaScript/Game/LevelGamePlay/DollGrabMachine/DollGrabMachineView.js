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
        this.KG0 = void 0;
        this.rD0 = void 0;
        this.Kda = void 0;
        this.Xut = void 0;
        this.oD0 = void 0;
        this.nD0 = void 0;
        this.uEv = void 0;
        this.sD0 = void 0;
        this.aD0 = void 0;
        this.xNp = void 0;
        this.hD0 = void 0;
        this.lD0 = void 0;
        this.Z80 = void 0;
        this.e70 = void 0;
        this.M0v = void 0;
        this.L30 = void 0;
        this.zuo = [];
        this.E0v = new Map;
        this.I0v = void 0;
        this.T0v = void 0;
        this.R0v = void 0;
        this.L0v = void 0;
        this.w0v = void 0;
        this.swv = void 0;
        this.yK0 = 0;
        this.$pt = void 0;
        this.awv = (e, t) =>
        {
            1 === t ? this.ZK0() : this.tQ0()
        };
        this.lqt = () =>
        {
            let e = 0;
            if (Info_1.Info.IsInTouch() ? e = 2 : Info_1.Info.IsInGamepad() ? e = 3 : Info_1.Info.IsInKeyBoard() && (e = 1), e !== this.yK0) switch (this.YK0(); this.yK0 = e)
            {
                case 1:
                    this.hwv();
                    break;
                case 2:
                    this.ZK0();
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
            this.b0v(2);
            this.KG0?.SetSelfInteractive(!1);
            this.lD0?.SetUIActive(!1), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("DollGrabMachineCountDownView"), UiManager_1.UiManager.OpenView("DollGrabMachineCountDownView");
            this.L30 = e, EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.w30)
        };
        this.w30 = () =>
        {
            this.L30?.();
            this.L30 = void 0;
            this.KG0?.SetSelfInteractive(!0);
            this.sD0?.SetValue(1);
            this.aD0?.SetValue(0);
            this.xNp?.SetUIActive(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.XG0) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.XG0);
            2 === this.yK0 && this.swv?.ShowBattleVisibleChildView()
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
            this.KG0?.SetSelfInteractive(!1);
            2 === this.yK0 && this.swv?.HideBattleVisibleChildView(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode && this.roy()
        };
        this.QG0 = () =>
        {
            UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[OnDollGrabMachineRestart] Close DollGrabMachineSeltView"), UiManager_1.UiManager.CloseView("DollGrabMachineSeltView")), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.rD0, "Btn_GrabDoll_Text"); this.rD0?.SetUIActive(!0); this.b0v(2); this.KG0?.SetSelfInteractive(!1), UiManager_1.UiManager.OpenView("DollGrabEndlessStartView")) : (this.rD0?.SetUIActive(!1); this.b0v(0); this.lD0?.SetUIActive(!0); this.KG0?.SetSelfInteractive(!0));
            this.P0v(!1)
        };
        this.XG0 = e =>
        {
            if (ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady) switch (e)
            {
                case 1:
                case 4:
                    this.KG0?.SetSelfInteractive(!1);
                    break;
                case 0:
                    var t;
                    this.KG0?.SetSelfInteractive(!0), ControllerHolder_1.ControllerHolder.DollGrabMachineController.HasGrabbingActor ? (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"); this.rD0?.SetText(t ?? "松开"); this.b0v(1)) : (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"); this.rD0?.SetText(t ?? "抓取"); this.b0v(2))
            }
        };
        this.YG0 = e =>
        {
            var t;
            e && 0 === ControllerHolder_1.ControllerHolder.DollGrabMachineController.ClawState ? (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"); this.rD0?.SetText(t ?? "松开"); this.b0v(1)) : e || 0 !== ControllerHolder_1.ControllerHolder.DollGrabMachineController.ClawState || (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"); this.rD0?.SetText(t ?? "抓取"); this.b0v(2))
        };
        this.t70 = e =>
        {
            this.Z80?.SetUIActive(!0);
            this.e70?.SetText(`+${(e/1e3).toString()}s`);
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
        this.cEv = (e, t) =>
        {
            this.oD0?.SetText("" + e);
            this.nD0?.SetText("+" + t);
            this.uEv?.SetUIActive(!0);
            this.$pt?.PlayLevelSequenceByName("Score_Up")
        };
        this.P0v = e =>
        {
            e ? (this.I0v.SetColor(this.w0v); this.SetSpriteByPath(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.进度条危险.ToAssetPathName() ?? ""; this.T0v, !1)) : (this.I0v.SetColor(this.L0v); this.SetSpriteByPath(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.进度条安全.ToAssetPathName() ?? ""; this.T0v, !1))
        };
        this.yct = e =>
        {
            "Score_Up" === e && this.uEv?.SetUIActive(!1), "Time_Up" === e && this.Z80?.SetUIActive(!1)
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
        this.Z80 = this.GetItem(12);
        this.e70 = this.GetArtText(13);
        var e = [];
        e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.投币按钮图标.ToAssetPathName(); this.E0v, 0)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪松开按钮图标.ToAssetPathName(); this.E0v, 1)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪抓取按钮图标.ToAssetPathName(); this.E0v, 2)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪常态按钮图标.ToAssetPathName(); this.E0v, 3)), e.push(this.Kda.CreateByActorAsync(this.GetItem(0).GetOwner())), e.push(this.Xut.CreateByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(e)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        this.AddEventListener();
        this.rD0 = this.GetText(2);
        this.KG0 = this.GetButton(1);
        this.M0v = this.GetTexture(18);
        this.lD0 = this.GetItem(3);
        this.R0v = this.M0v.GetOwner().GetComponentByClass(UE.UITextureTransitionComponent.StaticClass());
        this.Xut?.RefreshPanel(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (this.GetItem(9).SetUIActive(!0); this.oD0 = this.GetArtText(10); this.nD0 = this.GetArtText(11); this.uEv = this.nD0?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()); this.roy(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.rD0, "Btn_GrabDoll_Text"); this.rD0?.SetUIActive(!0); this.b0v(2); this.KG0?.SetSelfInteractive(!1); this.b0v(2); this.lD0?.SetUIActive(!1), UiManager_1.UiManager.OpenView("DollGrabEndlessStartView")) : (this.GetItem(9).SetUIActive(!1); this.hD0 = this.GetText(4); this.hD0?.SetText(ControllerHolder_1.ControllerHolder.DollGrabMachineController.PlayCost.toString()); this.lD0?.SetUIActive(!0); this.rD0?.SetUIActive(!1); this.b0v(0));
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.$pt?.BindSequenceCloseEvent(this.yct);
        this.p5v();
        this.yK0 = 0;
        this.lqt();
        this.swv ? this.swv.HideBattleVisibleChildView() : this.GetItem(6)?.SetUIActive(!1);
        const e = new CustomPromise_1.CustomPromise;
        this.zVv(() =>
        {
            e.SetResult(void 0)
        }), await e.Promise
    }
    OnBeforeHide()
    {
        this.RemoveEventListener(), UiManager_1.UiManager.IsViewOpen("DollGrabFloatCountDownView") && UiManager_1.UiManager.CloseView("DollGrabFloatCountDownView"), UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && UiManager_1.UiManager.CloseView("DollGrabMachineSeltView");
        this.YK0();
        this.swv && (this.swv.Reset(); this.swv.HideBattleVisibleChildView(); this.swv = void 0)
    }
    p5v()
    {
        this.sD0 = this.GetSlider(7);
        this.aD0 = this.GetSlider(8);
        this.sD0?.SetValue(1);
        this.aD0?.SetValue(0);
        this.xNp = this.GetItem(14);
        this.xNp?.SetUIActive(!1);
        this.Z80?.SetUIActive(!1);
        this.I0v = this.GetSprite(17);
        this.T0v = this.GetSprite(16);
        this.L0v = this.I0v.Color;
        this.w0v = this.I0v.changeColor
    }
    zVv(t)
    {
        MathUtils_1.MathUtils.CommonTempVector.FromUeVector(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.相机位置), MathUtils_1.MathUtils.CommonTempRotator.FromUeRotator(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.相机旋转);
        var e = new DollGrabDefine_1.DollGrabCameraConfig(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.淡入时间, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.淡出时间, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.关闭镜头碰撞, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.关闭镜头虚化, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.Fov);
        i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDollGrabMachineComponent.Entity.GetComponent(224);
        ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(i, e, DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON; e =>
        {
            1 === e && t()
        })
    }
    async EEu()
    {
        this.swv = new DollGrabMachineJoystick_1.DollGrabMachineJoystick;
        var e = this.GetItem(6);
        await this.swv.CreateByActorAsync(e.GetOwner(); this.RootItem);
        this.swv.ShowBattleVisibleChildView();
        this.swv?.RegisterOnAxisInput(this.$Rf)
    }
    hwv()
    {
        InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    lwv()
    {
        InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    ZK0()
    {
        this.swv ? this.swv.ShowBattleVisibleChildView() : this.EEu()
    }
    tQ0()
    {
        this.swv ? this.swv.HideBattleVisibleChildView() : this.GetItem(6)?.SetUIActive(!1)
    }
    HHc()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    $Hc()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    YK0()
    {
        switch (this.yK0)
        {
            case 1:
                this.lwv();
                break;
            case 2:
                this.tQ0();
                break;
            case 3:
                this.$Hc()
        }
    }
    OnTick(e)
    {
        !TickSystem_1.TickSystem.IsPaused && this.sD0 && this.aD0 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady && (this.swv?.Tick(e); e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTime / ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit; this.sD0?.SetValue(e); this.aD0?.SetValue(e - ControllerHolder_1.ControllerHolder.DollGrabMachineController.AddRemainingTime / ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit))
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this._D0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.cD0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.QG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.XG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.YG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.t70), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown; this.P0v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange; this.awv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.cEv) : EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this._D0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.cD0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.QG0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.YG0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.t70), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown; this.P0v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange; this.awv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.cEv) : EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.XG0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.XG0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.w30) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.w30)
    }
    roy()
    {
        this.oD0?.SetText("0");
        this.uEv?.SetUIActive(!1)
    }
    b0v(e)
    {
        this.M0v && this.E0v.has(e) && (this.M0v.SetTexture(this.E0v.get(e)); this.R0v.SetAllStateTexture(this.E0v.get(e)))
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
