"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RollBlockView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    UiResourceById_1 = require("../../../../Core/Define/ConfigQuery/UiResourceById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Module/Util/LguiUtil"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
class RollBlockView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.HRf = 0, this.jRf = 0, this.$pt = void 0, this.Y2f = void 0, this.Pxf =
            void 0, this.Fxe = void 0, this.xlg = !1, this.tXg = void 0, this.$Rf = (e, t) => {
                this.BSg() && (e === InputMappingsDefine_1.axisMappings.NavigationTopDown && Math.abs(this.HRf -
                        t) > MathCommon_1.MathCommon.SmallNumber ? (.5 < t && this.HRf <= .5 ? (
                            ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向后移动",
                                1), ControllerHolder_1.ControllerHolder.RollBlockController
                            .OnClickMoveInput("向前移动", 0)) : t < -.5 && -.5 <= this.HRf ? (ControllerHolder_1
                            .ControllerHolder.RollBlockController.OnClickMoveInput("向前移动", 1),
                            ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向后移动",
                                0)) : -.5 < t && t < .5 && ControllerHolder_1.ControllerHolder
                        .RollBlockController.OnClickMoveInput(0 < this.HRf ? "向前移动" : "向后移动", 1), this.HRf =
                        t, Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31,
                            "[input] ForwardInputValue", ["Value", this.HRf])) : e === InputMappingsDefine_1
                    .axisMappings.NavigationLeftRight && Math.abs(this.jRf - t) > MathCommon_1.MathCommon
                    .SmallNumber && (.5 < t && this.jRf <= .5 ? (ControllerHolder_1.ControllerHolder
                            .RollBlockController.OnClickMoveInput("向左移动", 1), ControllerHolder_1
                            .ControllerHolder.RollBlockController.OnClickMoveInput("向右移动", 0)) : t < -.5 &&
                        -.5 <= this.jRf ? (ControllerHolder_1.ControllerHolder.RollBlockController
                            .OnClickMoveInput("向右移动", 1), ControllerHolder_1.ControllerHolder
                            .RollBlockController.OnClickMoveInput("向左移动", 0)) : -.5 < t && t < .5 &&
                        ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput(0 < this
                            .jRf ? "向右移动" : "向左移动", 1), this.jRf = t, Log_1.Log.CheckInfo()) && Log_1.Log
                    .Info("RollBlock", 31, "[input] RightInputValue", ["Value", this.jRf]))
            }, this.bOi = (e, t) => {
                (this.BSg() || 0 !== t) && (e === InputMappingsDefine_1.actionMappings.Ui方向上 ?
                    ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向前移动", t) : e ===
                    InputMappingsDefine_1.actionMappings.Ui方向下 ? ControllerHolder_1.ControllerHolder
                    .RollBlockController.OnClickMoveInput("向后移动", t) : e === InputMappingsDefine_1
                    .actionMappings.Ui方向左 ? ControllerHolder_1.ControllerHolder.RollBlockController
                    .OnClickMoveInput("向左移动", t) : e === InputMappingsDefine_1.actionMappings.Ui方向右 &&
                    ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向右移动", t), Log_1
                    .Log.CheckInfo()) && Log_1.Log.Info("RollBlock", 31, "[input] OnInput", ["ActionName", e], [
                    "ActionType", t.toString()
                ])
            }, this.KCf = () => {
                this.Pxf?.bIsUIActive || (this.Pxf?.SetUIActive(!0), this.$pt?.PlayLevelSequenceByName(
                    "TipsIn"))
            }, this.z2f = e => {
                switch (e) {
                    case "开始":
                        this.RemoveEventListener(!0);
                        break;
                    case "失败":
                        this.AddEventListener();
                        break;
                    case "成功":
                        this.Y2f?.SetUIActive(!1), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName
                            .RollBlockAllCompleted, this.J2f)
                }
            }, this.yct = e => {
                "Start01" === e && this.AddEventListener()
            }, this.J2f = () => {
                this.GetButton(5)
                    ?.GetOwner()
                    ?.GetComponentByClass(UE.UIItem.StaticClass())
                    .SetUIActive(ControllerHolder_1.ControllerHolder.RollBlockController.GetIsMultiBlock()),
                    this.Y2f?.SetUIActive(!0), this.$pt?.PlayLevelSequenceByName("Start01"), ControllerHolder_1
                    .ControllerHolder.RollBlockController.NotifyServerShowAllBlock(), this.Fxe?.SetUIActive(!1),
                    this.tXg && TimerSystem_1.FlowTimeTimerSystem.Remove(this.tXg), this.tXg = TimerSystem_1
                    .FlowTimeTimerSystem.Delay(() => {
                        this.tXg = void 0, this.Fxe?.SetUIActive(!0)
                    }, 4e3)
            }, this.Fdf = () => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickSwitch()
            }, this.Ndf = () => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickReset()
            }, this.xpt = () => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickEsc()
            }, this.Vdf = () => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickTip()
            }, this.lil = () => {
                ControllerHolder_1.ControllerHolder.TutorialController.OpenExclusiveTutorial(201)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIText],
            [16, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.Fdf],
            [6, this.Ndf],
            [7, this.xpt],
            [12, this.Vdf],
            [16, this.lil]
        ]
    }
    AddEventListener() {
        this.xlg || (this.xlg = !0, this.zla(), this.Z2f(), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.ShowRollBlockTips, this.KCf), EventSystem_1.EventSystem.Has(EventDefine_1
            .EEventName.OnRollBlockReseting, this.z2f)) || EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OnRollBlockReseting, this.z2f)
    }
    RemoveEventListener(e = !1) {
        this.xlg = !1, this.Jla(), this.eqf(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
            .ShowRollBlockTips, this.KCf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .ShowRollBlockTips, this.KCf), e || EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnRollBlockReseting, this.z2f)
    }
    OnRemoveEventListener() {
        this.RemoveEventListener()
    }
    zla() {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .NavigationTopDown, this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.NavigationLeftRight, this.$Rf), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上, this.bOi),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.Ui方向下, this.bOi), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.Ui方向左, this.bOi), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.bOi)
    }
    Jla() {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .NavigationTopDown, this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.NavigationLeftRight, this.$Rf), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上, this.bOi),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.Ui方向下, this.bOi), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左, this.bOi), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.bOi)
    }
    Z2f() {
        this.GetButton(1)
            ?.OnPointDownCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向左移动", 0)
            }), this.GetButton(1)
            ?.OnPointUpCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向左移动", 1)
            }), this.GetButton(2)
            ?.OnPointDownCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向右移动", 0)
            }), this.GetButton(2)
            ?.OnPointUpCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向右移动", 1)
            }), this.GetButton(3)
            ?.OnPointDownCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向前移动", 0)
            }), this.GetButton(3)
            ?.OnPointUpCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向前移动", 1)
            }), this.GetButton(4)
            ?.OnPointDownCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向后移动", 0)
            }), this.GetButton(4)
            ?.OnPointUpCallBack.Bind(() => {
                ControllerHolder_1.ControllerHolder.RollBlockController.OnClickMoveInput("向后移动", 1)
            })
    }
    eqf() {
        this.GetButton(1)
            ?.OnPointDownCallBack.Unbind(), this.GetButton(1)
            ?.OnPointUpCallBack.Unbind(), this.GetButton(2)
            ?.OnPointDownCallBack.Unbind(), this.GetButton(2)
            ?.OnPointUpCallBack.Unbind(), this.GetButton(3)
            ?.OnPointDownCallBack.Unbind(), this.GetButton(3)
            ?.OnPointUpCallBack.Unbind(), this.GetButton(4)
            ?.OnPointDownCallBack.Unbind(), this.GetButton(4)
            ?.OnPointUpCallBack.Unbind()
    }
    BSg() {
        var e = ModelManager_1.ModelManager.InputDistributeModel.GetNotAllowFightInputViewNameSet(),
            e = Array.from(e);
        return 0 !== e.length && e[e.length - 1] === this.Info.Name
    }
    OnBeforeShow() {
        this.Y2f = this.GetItem(13), this.Y2f?.SetUIActive(!1), this.Pxf = this.GetItem(8), this.Pxf
            ?.SetUIActive(!1), this.Fxe = this.GetButton(6)
            ?.GetOwner()
            ?.GetComponentByClass(UE.UIItem.StaticClass());
        var e = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting,
            t = ControllerHolder_1.ControllerHolder.RollBlockController.GetCurrentDifficulty(),
            i = ControllerHolder_1.ControllerHolder.RollBlockController.GetTotalDifficulty(),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), e.RollBlockMainTipKey), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(15), e.RollBlockSecondTipKey, t, i), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(9), e.RollBlockPhantomTipKey), ModelManager_1.ModelManager
                .PlayerInfoModel.GetPlayerGender());
        2 !== t && (i = UiResourceById_1.configUiResourceById.GetConfig(1 === t ? "SP_CubeMoveTipIconM" :
                "SP_CubeMoveTipIconF")
            ?.Path) && (ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUISpriteData_BaseObject, e => {
                e && e.IsValid() && this.GetSprite(10)
                    ?.SetSprite(e)
            }), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt
            ?.BindSequenceCloseEvent(this.yct), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName
                .RollBlockAllCompleted, this.J2f))
    }
    OnBeforeDestroy() {
        this.tXg && TimerSystem_1.FlowTimeTimerSystem.Remove(this.tXg), this.tXg = void 0
    }
}
exports.RollBlockView = RollBlockView;
//# sourceMappingURL=RollBlockView.js.map
