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
        this.cG0 = void 0;
        this.TU0 = void 0;
        this.Kda = void 0;
        this.Xut = void 0;
        this.RU0 = void 0;
        this.LU0 = void 0;
        this.Sdv = void 0;
        this.wU0 = void 0;
        this.bU0 = void 0;
        this.PNp = void 0;
        this.PU0 = void 0;
        this.AU0 = void 0;
        this.Z60 = void 0;
        this.e80 = void 0;
        this.Y1v = void 0;
        this.WN0 = void 0;
        this.zuo = [];
        this.z1v = new Map;
        this.J1v = void 0;
        this.Z1v = void 0;
        this.e_v = void 0;
        this.t_v = void 0;
        this.i_v = void 0;
        this.ufv = void 0;
        this.hW0 = 0;
        this.$pt = void 0;
        this.cfv = (e, t) =>
        {
            1 === t ? this.NW0() : this.HW0()
        };
        this.lqt = () =>
        {
            let e = 0;
            if (Info_1.Info.IsInTouch() ? e = 2 : Info_1.Info.IsInGamepad() ? e = 3 : Info_1.Info.IsInKeyBoard() && (e = 1), e !== this.hW0) switch (this.qW0(); this.hW0 = e)
            {
                case 1:
                    this.dfv();
                    break;
                case 2:
                    this.NW0();
                    break;
                case 3:
                    this.HHc()
            }
        };
        this.UU0 = e =>
        {
            UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[OnDollGrabMachineStartCoolDown] Close DollGrabMachineSeltView"), UiManager_1.UiManager.CloseView("DollGrabMachineSeltView"));
            var t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text");
            this.TU0?.SetText(t ?? "抓取");
            this.TU0?.SetUIActive(!0);
            this.r_v(2);
            this.cG0?.SetSelfInteractive(!1);
            this.AU0?.SetUIActive(!1), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("DollGrabMachineCountDownView"), UiManager_1.UiManager.OpenView("DollGrabMachineCountDownView");
            this.WN0 = e, EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.KN0)
        };
        this.KN0 = () =>
        {
            this.WN0?.();
            this.WN0 = void 0;
            this.cG0?.SetSelfInteractive(!0);
            this.wU0?.SetValue(1);
            this.bU0?.SetValue(0);
            this.PNp?.SetUIActive(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.mG0) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.mG0);
            2 === this.hW0 && this.ufv?.ShowBattleVisibleChildView()
        };
        this.$Rf = (e, t) =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnAxisMoveInput(e, t)
        };
        this.bOi = (e, t) =>
        {
            e === InputMappingsDefine_1.actionMappings.Ui方向上 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向前移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向下 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向后移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向左 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向左移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向右 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向右移动", t), Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 93, "[input] OnInput", ["ActionName", e], ["ActionType", t.toString()])
        };
        this.DU0 = () =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady ? ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickGrab() : ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickStart()
        };
        this.xU0 = e =>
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
            this.PNp?.SetUIActive(!1);
            this.cG0?.SetSelfInteractive(!1);
            2 === this.hW0 && this.ufv?.HideBattleVisibleChildView(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode && this.cPv()
        };
        this.dG0 = () =>
        {
            UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[OnDollGrabMachineRestart] Close DollGrabMachineSeltView"), UiManager_1.UiManager.CloseView("DollGrabMachineSeltView")), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.TU0, "Btn_GrabDoll_Text"); this.TU0?.SetUIActive(!0); this.r_v(2); this.cG0?.SetSelfInteractive(!1), UiManager_1.UiManager.OpenView("DollGrabEndlessStartView")) : (this.TU0?.SetUIActive(!1); this.r_v(0); this.AU0?.SetUIActive(!0); this.cG0?.SetSelfInteractive(!0));
            this.o_v(!1)
        };
        this.mG0 = e =>
        {
            if (ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady) switch (e)
            {
                case 1:
                case 4:
                    this.cG0?.SetSelfInteractive(!1);
                    break;
                case 0:
                    var t;
                    this.cG0?.SetSelfInteractive(!0), ControllerHolder_1.ControllerHolder.DollGrabMachineController.HasGrabbingActor ? (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"); this.TU0?.SetText(t ?? "松开"); this.r_v(1)) : (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"); this.TU0?.SetText(t ?? "抓取"); this.r_v(2))
            }
        };
        this.gG0 = e =>
        {
            var t;
            e && 0 === ControllerHolder_1.ControllerHolder.DollGrabMachineController.ClawState ? (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"); this.TU0?.SetText(t ?? "松开"); this.r_v(1)) : e || 0 !== ControllerHolder_1.ControllerHolder.DollGrabMachineController.ClawState || (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"); this.TU0?.SetText(t ?? "抓取"); this.r_v(2))
        };
        this.t80 = e =>
        {
            this.Z60?.SetUIActive(!0);
            this.e80?.SetText(`+${(e/1e3).toString()}s`);
            this.$pt?.PlayLevelSequenceByName("Time_Up")
        };
        this.GU0 = (e, t) =>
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
                e || Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineView] 道具提示界面打开失败")
            }))
        };
        this.Mdv = (e, t) =>
        {
            this.RU0?.SetText("" + e);
            this.LU0?.SetText("+" + t);
            this.Sdv?.SetUIActive(!0);
            this.$pt?.PlayLevelSequenceByName("Score_Up")
        };
        this.o_v = e =>
        {
            e ? (this.J1v.SetColor(this.i_v); this.SetSpriteByPath(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.进度条危险.ToAssetPathName() ?? ""; this.Z1v, !1)) : (this.J1v.SetColor(this.t_v); this.SetSpriteByPath(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.进度条安全.ToAssetPathName() ?? ""; this.Z1v, !1))
        };
        this.yct = e =>
        {
            "Score_Up" === e && this.Sdv?.SetUIActive(!1), "Time_Up" === e && this.Z60?.SetUIActive(!1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UISliderComponent], [8, UE.UISliderComponent], [9, UE.UIItem], [10, UE.UIArtText], [11, UE.UIArtText], [12, UE.UIItem], [13, UE.UIArtText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UISprite], [17, UE.UISprite], [18, UE.UITexture]];
        this.BtnBindInfo = [[1;
this.DU0]]
    }
    async OnBeforeStartAsync()
    {
        this.Kda = new DollGrabMachineCaptionPanel_1.DollGrabMachineCaptionPanel;
        this.Xut = new DollGrabMachineMissionPanel_1.DollGrabMachineMissionPanel;
        this.Z60 = this.GetItem(12);
        this.e80 = this.GetArtText(13);
        var e = [];
        e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.投币按钮图标.ToAssetPathName(); this.z1v, 0)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪松开按钮图标.ToAssetPathName(); this.z1v, 1)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪抓取按钮图标.ToAssetPathName(); this.z1v, 2)), e.push(this.$In(ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.钩爪常态按钮图标.ToAssetPathName(); this.z1v, 3)), e.push(this.Kda.CreateByActorAsync(this.GetItem(0).GetOwner())), e.push(this.Xut.CreateByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(e)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        this.AddEventListener();
        this.TU0 = this.GetText(2);
        this.cG0 = this.GetButton(1);
        this.Y1v = this.GetTexture(18);
        this.AU0 = this.GetItem(3);
        this.e_v = this.Y1v.GetOwner().GetComponentByClass(UE.UITextureTransitionComponent.StaticClass());
        this.Xut?.RefreshPanel(), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (this.GetItem(9).SetUIActive(!0); this.RU0 = this.GetArtText(10); this.LU0 = this.GetArtText(11); this.Sdv = this.LU0?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()); this.cPv(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.TU0, "Btn_GrabDoll_Text"); this.TU0?.SetUIActive(!0); this.r_v(2); this.cG0?.SetSelfInteractive(!1); this.r_v(2); this.AU0?.SetUIActive(!1), UiManager_1.UiManager.OpenView("DollGrabEndlessStartView")) : (this.GetItem(9).SetUIActive(!1); this.PU0 = this.GetText(4); this.PU0?.SetText(ControllerHolder_1.ControllerHolder.DollGrabMachineController.PlayCost.toString()); this.AU0?.SetUIActive(!0); this.TU0?.SetUIActive(!1); this.r_v(0));
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.$pt?.BindSequenceCloseEvent(this.yct);
        this.uEv();
        this.hW0 = 0;
        this.lqt();
        this.ufv ? this.ufv.HideBattleVisibleChildView() : this.GetItem(6)?.SetUIActive(!1);
        const e = new CustomPromise_1.CustomPromise;
        this.DMv(() =>
        {
            e.SetResult(void 0)
        }), await e.Promise
    }
    OnBeforeHide()
    {
        this.RemoveEventListener(), UiManager_1.UiManager.IsViewOpen("DollGrabFloatCountDownView") && UiManager_1.UiManager.CloseView("DollGrabFloatCountDownView"), UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && UiManager_1.UiManager.CloseView("DollGrabMachineSeltView");
        this.qW0();
        this.ufv && (this.ufv.Reset(); this.ufv.HideBattleVisibleChildView(); this.ufv = void 0)
    }
    uEv()
    {
        this.wU0 = this.GetSlider(7);
        this.bU0 = this.GetSlider(8);
        this.wU0?.SetValue(1);
        this.bU0?.SetValue(0);
        this.PNp = this.GetItem(14);
        this.PNp?.SetUIActive(!1);
        this.Z60?.SetUIActive(!1);
        this.J1v = this.GetSprite(17);
        this.Z1v = this.GetSprite(16);
        this.t_v = this.J1v.Color;
        this.i_v = this.J1v.changeColor
    }
    DMv(t)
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
        this.ufv = new DollGrabMachineJoystick_1.DollGrabMachineJoystick;
        var e = this.GetItem(6);
        await this.ufv.CreateByActorAsync(e.GetOwner(); this.RootItem);
        this.ufv.ShowBattleVisibleChildView();
        this.ufv?.RegisterOnAxisInput(this.$Rf)
    }
    dfv()
    {
        InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    mfv()
    {
        InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    NW0()
    {
        this.ufv ? this.ufv.ShowBattleVisibleChildView() : this.EEu()
    }
    HW0()
    {
        this.ufv ? this.ufv.HideBattleVisibleChildView() : this.GetItem(6)?.SetUIActive(!1)
    }
    HHc()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    $Hc()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    qW0()
    {
        switch (this.hW0)
        {
            case 1:
                this.mfv();
                break;
            case 2:
                this.HW0();
                break;
            case 3:
                this.$Hc()
        }
    }
    OnTick(e)
    {
        !TickSystem_1.TickSystem.IsPaused && this.wU0 && this.bU0 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady && (this.ufv?.Tick(e); e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTime / ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit; this.wU0?.SetValue(e); this.bU0?.SetValue(e - ControllerHolder_1.ControllerHolder.DollGrabMachineController.AddRemainingTime / ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit))
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this.UU0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.dG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.mG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.gG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.t80), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown; this.o_v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange; this.cfv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.Mdv) : EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.GU0)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this.UU0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.dG0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.gG0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.t80), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown; this.o_v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange; this.cfv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.Mdv) : EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.GU0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.mG0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.mG0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.KN0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown; this.KN0)
    }
    cPv()
    {
        this.RU0?.SetText("0");
        this.Sdv?.SetUIActive(!1)
    }
    r_v(e)
    {
        this.Y1v && this.z1v.has(e) && (this.Y1v.SetTexture(this.z1v.get(e)); this.e_v.SetAllStateTexture(this.z1v.get(e)))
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
