"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Time_1 = require("../../../../Core/Common/Time"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    InputController_1 = require("../../../Input/InputController"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager"),
    BattleLinkDefine_1 = require("../../Battle/Link/BattleLinkDefine"),
    SkillCdController_1 = require("../../Battle/SkillCdController"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    ControlScreenController_1 = require("../../ControlScreen/ControlScreenController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    BattleUiDefine_1 = require("../BattleUiDefine"),
    VisibleStateUtil_1 = require("../VisibleStateUtil"),
    BattleChildView_1 = require("./BattleChildView/BattleChildView"),
    BattleSkillConfigLongPressItem_1 = require("./BattleSkillConfigLongPressItem"),
    BattleSkillDotIndicatorItem_1 = require("./BattleSkillDotIndicatorItem"),
    BattleSkillExtraEffectRhythmItem_1 = require("./BattleSkillExtraEffectRhythmItem"),
    BattleSkillItemDynamicEffect_1 = require("./BattleSkillItemDynamicEffect"),
    BattleSkillLongPressItem_1 = require("./BattleSkillLongPressItem"),
    BattleSkillNumItem_1 = require("./BattleSkillNumItem"),
    BattleSkillSwitchComponent_1 = require("./BattleSkillSwitchComponent"),
    BattleSkillUltraItem_1 = require("./BattleSkillUltraItem"),
    BattleUiNiagaraItem_1 = require("./BattleUiNiagaraItem"),
    EQUIP_EFFECT_TIME = 500;
class BattleSkillItem extends BattleChildView_1.BattleChildView {
        constructor() {
            super(...arguments), this.sit = void 0, this.DraggableComponent = void 0, this.SkillButtonData = void 0,
                this.ait = void 0, this.hit = void 0, this.lit = void 0, this.CoolDownUiText = void 0, this.uit =
                void 0, this.cit = -0, this.mit = -0, this.dit = -0, this.OnCoolDownFinishedCallback = void 0, this
                .Cit = !1, this.git = void 0, this.IsLongPress = !1, this.fit = !1, this.pit = "", this.lKm =
                void 0, this.Mit = void 0, this.Eit = 0, this.yit = void 0, this.Iit = void 0, this.KeyItem =
                void 0, this.SetTextureHandleId = 0, this.Tit = 0, this.KeyActionName = void 0, this
                .KeyOperationType = void 0, this.ClickEffect = void 0, this.CombinePressTipSprite = void 0, this
                .PressActionType = InputEnums_1.EInputAction.None, this.ZKa = 0, this.Qel = !1, this.bQ1 = !1, this
                .Lit = void 0, this.Dit = void 0, this.Rit = void 0, this.Uit = void 0, this.Ait = void 0, this
                .Pit = void 0, this.xit = !1, this.wit = !1, this.Bit = !1, this.HideCdText = !1, this
                .CdFixedPoint = 1, this.IsHideNumComp = !1, this.qit = 1, this.Git = 1, this.SkillNameText = void 0,
                this.UltraComponentVisibleState = 0, this.XGu = 0, this.Fnm = void 0, this.Zqg = !1, this
                .UltraComponent = void 0, this.NumComponent = void 0, this.DotIndicatorComponent = void 0, this
                .SwitchComponent = void 0, this.LongPressComponent = void 0, this.ConfigLongPressComponent = void 0,
                this.ExtraEffectComponent = void 0, this.AlphaTweenComp = void 0, this.OnSelfCenteredMode = (t,
                i) => {
                    TimerSystem_1.TimerSystem.Has(this.hit) && TimerSystem_1.TimerSystem.ChangeDilation(this.hit,
                        1 / i)
                }, this.OnBattleLinkStatusChanged = t => {
                    this.RefreshLinkStatus(t)
                }, this.OnTouch = (t, i) => {
                    var s, e;
                    (this.IsLongPress || this.Zqg) && (s = i.TouchType, t = Number(t), e = TouchFingerManager_1
                        .TouchFingerManager.GetTouchFingerData(t)
                        ?.GetPointerEventData()
                        ?.pressComponent) && e.GetOwner() === this.ait.GetOwner() && (this.Zqg ? ModelManager_1
                        .ModelManager.BattleUiModel.SlideControlData.OnTouch(i) : 2 === s &&
                        ControlScreenController_1.ControlScreenController.ExecuteCameraRotation(t))
                }, this.Oit = () => {
                    this.IsLongPress = !0, this.OnLongPressButton()
                }, this.kit = t => {
                    this.cit -= BattleUiDefine_1.SKILL_COOLDOWN_LOOP_INTERVAL, this.cit = Math.round(10 * this
                        .cit) / 10, 0 < this.cit ? this.HideCdText || this.CoolDownUiText.SetText(this.cit.toFixed(
                            this.CdFixedPoint)) : this.FinishSkillCoolDown()
                }
        }
        get GetUltraComponent() {
            var t;
            return this.UltraComponent || (t = this.GetItem(8), this.UltraComponent = new BattleSkillUltraItem_1
                .BattleSkillUltraItem(t)), this.UltraComponent
        }
        get GetNumComponent() {
            var t;
            if (!this.IsHideNumComp) return this.NumComponent || (t = this.GetItem(8), this.NumComponent =
                new BattleSkillNumItem_1.BattleSkillNumItem(t)), this.NumComponent
        }
        get GetDotIndicatorComponent() {
            var t;
            if (this.SkillButtonData?.IsEnableDotIndicator) return this.DotIndicatorComponent || (t = this.GetItem(
                    8), this.DotIndicatorComponent = new BattleSkillDotIndicatorItem_1
                .BattleSkillDotIndicatorItem(t)), this.DotIndicatorComponent
        }
        get GetSwitchComponent() {
            var t;
            return this.SwitchComponent || (t = this.GetItem(8), this.SwitchComponent =
                new BattleSkillSwitchComponent_1.BattleSkillSwitchComponent, this.SwitchComponent
                .CreateByResourceIdAsync("UiItem_BattleSkillSwitchItem", t)), this.SwitchComponent
        }
        get GetLongPressComponent() {
            var t;
            return this.LongPressComponent || (t = this.GetItem(8), this.LongPressComponent =
                new BattleSkillLongPressItem_1.BattleSkillLongPressItem, this.LongPressComponent
                .CreateByResourceIdAsync("UiItem_BattleSkillLongPressItem", t)), this.LongPressComponent
        }
        get GetConfigLongPressComponent() {
            var t;
            return this.ConfigLongPressComponent || (t = this.GetItem(8), this.ConfigLongPressComponent =
                    new BattleSkillConfigLongPressItem_1.BattleSkillConfigLongPressItem, this
                    .ConfigLongPressComponent.CreateByResourceIdAsync("UiItem_BattleSkillLongPressItem", t)), this
                .ConfigLongPressComponent
        }
        GetExtraContainer() {
            return this.GetItem(8)
        }
        GetPointEventButton() {
            return this.ait
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UISprite],
                [2, UE.UIText],
                [3, UE.UISprite],
                [4, UE.UITexture],
                [5, UE.UIButtonComponent],
                [6, UE.UINiagara],
                [7, UE.UINiagara],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UINiagara],
                [11, UE.UIText],
                [12, UE.UINiagara]
            ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([13, UE.UISprite]), this
                .ComponentRegisterInfos.push([14, UE.UIItem]))
        }
        Initialize(t) {
            super.Initialize(), this.Eit = t, this.ait = this.GetButton(5), this.lit = this.GetItem(0), this
                .CoolDownUiText = this.GetText(2), this.uit = this.GetSprite(1), this.Lit = this.GetTexture(4), this
                .Dit = this.GetSprite(3), this.Rit = this.Lit.GetOwner()
                .GetComponentByClass(UE.UITextureTransitionComponent.StaticClass()), this.Uit = this.Dit.GetOwner()
                .GetComponentByClass(UE.UISpriteTransition.StaticClass()), this.Ait = this.Lit.GetTexture(), this
                .Pit = this.Dit.GetSprite(), this.xit = !0, this.wit = !0, this.SkillNameText = this.GetText(11),
                this.ClickEffect = new BattleUiNiagaraItem_1.BattleUiNiagaraItem(this.GetUiNiagara(10)), this.lKm =
                new BattleSkillItemDynamicEffect_1.BattleSkillItemDynamicEffect(this.GetUiNiagara(7)), this
                .GetUiNiagara(6)
                .SetNiagaraUIActive(!1, !1), this.GetUiNiagara(7)
                .SetNiagaraUIActive(!1, !0), this.AddEvents()
        }
        async InitializeAsync() {
            var t;
            Info_1.Info.IsInTouch() || (this.CombinePressTipSprite = this.GetSprite(13), t = this.GetItem(14), this
                .KeyItem = new InputMultiKeyItem_1.InputMultiKeyItem(!0), this.sit = this.RootItem
                .GetParentAsUIItem(), await this.KeyItem.CreateByActorAsync(t.GetOwner()))
        }
        Refresh(t) {
            this.SkillButtonData !== t && (this.TryReleaseButton(), this.ClickEffect?.Stop(), this
                .ExtraEffectComponent?.Stop(), ModelManager_1.ModelManager.BattleUiModel.SlideControlData
                .OnRelease(this.RootItem)), t && (this.SkillButtonData = t, this.InitVehicleHandle(), this
                .RefreshVisible(), this.RefreshSkillIcon(), this.RefreshSkillName(), this
                .RefreshCdCompletedEffect(), this.RefreshDynamicEffect(), this.RefreshKey(), this
                .RefreshTimeDilation(), this.RefreshSkillCoolDown(), this.RefreshLimitCount(!0), this.L6g(),
                this.RefreshConfigLongPress(), this.RefreshAttribute(!1), this.Fit() && this
                .RefreshEquipExplore(), this.RefreshSkillButtonLongPress(), this.RefreshSlideControl(), this.Qel
                ) && this.RefreshLinkStatus(this.ZKa)
        }
        Deactivate() {
            this.TryReleaseButton(), this.ResetSkillCoolDown(), this.Vit(), this.jit(), ModelManager_1.ModelManager
                .BattleUiModel.SlideControlData.OnRelease(this.RootItem), this.SkillButtonData = void 0, this
                .SetTextureHandleId = 0, this.OnCoolDownFinishedCallback = void 0, this.KeyItem?.SetActive(!1), this
                .KeyItem?.ResetLongPress(), this.KeyActionName = void 0, this.KeyOperationType = void 0, this
                .PressActionType = InputEnums_1.EInputAction.None, this.ClickEffect.Stop(), this.ZKa = 0, this.lKm
                ?.Reset(), this.CancelLoadCdCompletedNiagara(), this.HideAndClearSkillSprite("休眠技能按钮"), this
                .HideAndClearSkillTexture(), this.Mit = void 0, this.UltraComponent && (this.UltraComponent
                .Destroy(), this.UltraComponent = void 0), this.NumComponent && (this.NumComponent.Destroy(), this
                    .NumComponent = void 0), this.DotIndicatorComponent && (this.DotIndicatorComponent.Destroy(),
                    this.DotIndicatorComponent = void 0), this.SwitchComponent && (this.SwitchComponent.Destroy(),
                    this.SwitchComponent = void 0), this.LongPressComponent && (this.LongPressComponent.Destroy(),
                    this.LongPressComponent = void 0), this.ExtraEffectComponent && (this.ExtraEffectComponent
                .Stop(), this.ExtraEffectComponent.Destroy(), this.ExtraEffectComponent = void 0), this
                .OnRefreshVisible(!1), this.OnDeactivate()
        }
        OnShowBattleChildView() {
            this.sit?.SetUIActive(!0)
        }
        OnHideBattleChildView() {
            this.sit?.SetUIActive(!1)
        }
        UpdateAlpha() {
            this.Git = this.RootItem.GetAlpha(), this.Git > this.qit ? this.RootItem.SetAlpha(this.qit) : this.qit =
                this.Git
        }
        Reset() {
            this.RemoveEvents(), this.Deactivate(), this.ait = void 0, this.KeyItem = void 0, this.ClickEffect =
                void 0, this.Mit = void 0, this.AlphaTweenComp = void 0, this.Lit = void 0, this.Dit = void 0, this
                .Rit = void 0, this.Uit = void 0, this.Ait = void 0, this.Pit = void 0, this.Fnm = void 0, super
                .Reset()
        }
        Tick(t) {
            this.Wit(t), this.ConfigLongPressComponent?.Tick(t)
        }
        AddEvents() {
            this.fit || (this.GetPointEventButton()
                .OnPointDownCallBack.Bind(() => {
                    this.OnSkillButtonPressed()
                }), this.GetPointEventButton()
                .OnPointUpCallBack.Bind(() => {
                    this.OnSkillButtonPointUp()
                }), this.GetPointEventButton()
                .OnPointCancelCallBack.Bind(() => {
                    this.OnSkillButtonCancel()
                }), this.DraggableComponent = this.GetPointEventButton()
                .GetOwner()
                .GetComponentByClass(UE.UIDraggableComponent.StaticClass()), InputDistributeController_1
                .InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1,
                    InputMappingsDefine_1.touchIdMappings.Touch2, InputMappingsDefine_1.touchIdMappings
                    .Touch3, InputMappingsDefine_1.touchIdMappings.Touch4, InputMappingsDefine_1
                    .touchIdMappings.Touch5, InputMappingsDefine_1.touchIdMappings.Touch6,
                    InputMappingsDefine_1.touchIdMappings.Touch7, InputMappingsDefine_1.touchIdMappings
                    .Touch8, InputMappingsDefine_1.touchIdMappings.Touch9, InputMappingsDefine_1
                    .touchIdMappings.Touch10
                ], this.OnTouch), ModelManager_1.ModelManager.BattleLinkModel?.CheckInBattleLink() && (this
                    .Qel = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleLinkStatusChanged,
                        this.OnBattleLinkStatusChanged)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnSwitchSelfCenteredMode, this.OnSelfCenteredMode), this.fit = !0)
        }
        RemoveEvents() {
            this.fit && (this.GetPointEventButton() && (this.GetPointEventButton()
                    .OnPointDownCallBack.Unbind(), this.GetPointEventButton()
                    .OnPointUpCallBack.Unbind(), this.GetPointEventButton()
                    .OnPointCancelCallBack.Unbind()), InputDistributeController_1.InputDistributeController
                .UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1
                    .touchIdMappings.Touch2, InputMappingsDefine_1.touchIdMappings.Touch3,
                    InputMappingsDefine_1.touchIdMappings.Touch4, InputMappingsDefine_1.touchIdMappings
                    .Touch5, InputMappingsDefine_1.touchIdMappings.Touch6, InputMappingsDefine_1
                    .touchIdMappings.Touch7, InputMappingsDefine_1.touchIdMappings.Touch8,
                    InputMappingsDefine_1.touchIdMappings.Touch9, InputMappingsDefine_1.touchIdMappings
                    .Touch10
                ], this.OnTouch), this.Qel && (this.Qel = !1, EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnBattleLinkStatusChanged, this.OnBattleLinkStatusChanged)), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.OnSelfCenteredMode),
                this.fit = !1)
        }
        RefreshLinkStatus(t) {
            var i, t = t ?? this.ZKa;
            this.ZKa = t, this.SkillButtonData && ((i = this.SkillButtonData.GetActionType()) !== InputEnums_1
                .EInputAction.大招 && i !== InputEnums_1.EInputAction.技能1 && i !== InputEnums_1.EInputAction.攻击 &&
                i !== InputEnums_1.EInputAction.幻象2 ? this.bQ1 && (this.GetUiNiagara(12)
                    .SetNiagaraUIActive(!1, !0), this.bQ1 = !1) : (i === InputEnums_1.EInputAction.大招 && this
                    ._ot(4 !== t, 1), 4 === t ? (this.GetUiNiagara(12)
                        .SetNiagaraUIActive(!0, !0), this.bQ1 = !0) : (this.GetUiNiagara(12)
                        .SetNiagaraUIActive(!1, !0), this.bQ1 = !1)))
        }
        OnSkillButtonPressed() {
            var t, i;
            if (this.SkillButtonData)
                if (this.SkillButtonData.IsEnableSlideControl) t = this.RootItem.RelativeLocation, i = this.RootItem
                    .RelativeScale3D, ModelManager_1.ModelManager.BattleUiModel.SlideControlData.OnPress(this
                        .RootItem, t.X - 120 * i.X, t.Y + 120 * i.Y), this.Zqg = !0;
                else if (this.Zqg = !1, this.SkillButtonData.IsEnableInput() && 0 !== this.qit && (t = this
                    .SkillButtonData.GetActionType(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                        "[SkillButton]当技能按钮按下时", ["inputActionType", t]), this.OnInputAction(), this
                    .PressActionType = t, 1 === Info_1.Info.OperationType ? (i = this.SkillButtonData
                        .GetInputAction(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                            "[SkillButton]当技能按钮按下时", ["inputAction", i]), InputDistributeController_1
                        .InputDistributeController.InputAction(i, !0)) : (i = t, InputController_1.InputController
                        .InputAction(i, 1))), this.IsNeedLongPress()) {
                let t = this.SkillButtonData.GetLongPressTime();
                t <= 0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "重新获取技能按钮长按时长", [
                        "inputActionType", this.SkillButtonData.GetActionType()
                    ]), this.SkillButtonData.RefreshLongPressTime(), t = this.SkillButtonData
                .GetLongPressTime()), t <= 0 || (this.git = TimerSystem_1.TimerSystem.Delay(this.Oit, t *
                    TimeUtil_1.TimeUtil.InverseMillisecond))
            }
        }
        IsNeedLongPress() {
            return this.SkillButtonData.GetIsLongPressControlCamera()
        }
        OnSkillButtonPointUp() {
            this.OnSkillButtonReleased()
        }
        OnSkillButtonReleased() {
            var t, i;
            this.SkillButtonData && (this.Zqg && (ModelManager_1.ModelManager.BattleUiModel.SlideControlData
                    .OnRelease(this.RootItem), this.Zqg = !1), this.PressActionType !== InputEnums_1
                .EInputAction.None && (t = this.SkillButtonData.GetActionType(), this.PressActionType === t ? (
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[SkillButton]当技能按钮抬起时", [
                        "inputActionType", t
                    ]), 1 === Info_1.Info.OperationType ? (i = this.SkillButtonData.GetInputAction(),
                        InputDistributeController_1.InputDistributeController.InputAction(i, !1)) :
                    InputController_1.InputController.InputAction(t, 2)) : (Log_1.Log.CheckDebug() && Log_1
                    .Log.Debug("Battle", 17, "[SkillButton]当技能按钮抬起时,技能按钮对应的ActionType已经变化，会执行按下时候的Action抬起",
                        ["inputActionType", t], ["PressActionType", this.PressActionType]), 1 === Info_1
                    .Info.OperationType ? InputDistributeController_1.InputDistributeController.InputAction(
                        InputEnums_1.EInputAction[this.PressActionType], !1) : InputController_1
                    .InputController.InputAction(this.PressActionType, 2))), this.PressActionType = InputEnums_1
                .EInputAction.None, this.Vit(), this.IsLongPress = !1)
        }
        OnSkillButtonCancel() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[SkillButton]当技能按钮取消时,执行抬起流程", [
                "inputActionType", this.SkillButtonData?.GetActionType()
            ]), this.OnSkillButtonReleased()
        }
        TryReleaseButton() {
            this.PressActionType !== InputEnums_1.EInputAction.None && this.OnSkillButtonReleased()
        }
        OnLongPressButton() {}
        SetSkillIcon(i) {
            if (!StringUtils_1.StringUtils.IsEmpty(i) && this.Mit !== i) {
                0 !== this.SetTextureHandleId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this
                    .SetTextureHandleId), this.Bit = !0;
                const s = this.Lit,
                    e = this.Dit;
                this.Mit = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "技能图标加载开始", ["", this.Eit], [
                    "", i
                ]), this.CheckSkillIconIsTexture(i) ? (e && this.HideAndClearSkillSprite("资源类型是Texture"), this
                    .SetTextureHandleId = ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Texture, t => {
                        this.Bit = !1, s && this.Mit === i ? t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Battle", 17, "技能图标加载成功", ["", this.Eit], ["", i]), this
                            .ShowAndSetSkillTexture(t)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Battle", 17, "技能图标加载完成，但是资源为空", ["", this.Eit], ["", i]), this
                            .HideAndClearSkillTexture()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                            "Battle", 17, "技能图标加载完成, 但是已过期", ["", this.Eit], ["", i])
                    }, 103), this.Mit = i, this.Bit && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                        "技能图标加载中，隐藏图片", ["", this.Eit], ["", i]), s.SetUIActive(!1))) : (this
                    .HideAndClearSkillTexture(), this.SetTextureHandleId = ResourceSystem_1.ResourceSystem
                    .LoadAsync(i, UE.LGUISpriteData_BaseObject, t => {
                        this.Bit = !1, e && this.Mit === i ? t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                    "Battle", 17, "技能图标加载成功", ["", this.Eit], ["", i]), this
                                .ShowAndSetSkillSprite(t)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                    "Battle", 17, "技能图标加载完成，但是资源为空", ["", this.Eit], ["", i]), this
                                .HideAndClearSkillSprite("技能图标加载资源失败")) : Log_1.Log.CheckDebug() && Log_1
                            .Log.Debug("Battle", 17, "技能图标加载完成, 但是已过期", ["", this.Eit], ["", i])
                    }, 103), this.Bit && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                        "技能图标隐藏Sprite, 加载中", ["", this.Eit], ["", i]), e.SetUIActive(!1)))
            }
        }
        CheckSkillIconIsTexture(t) {
            return 0 < t.search("Image/")
        }
        HideAndClearSkillTexture() {
            this.Lit && (this.xit || (this.Lit.SetTexture(this.Ait), this.Rit?.SetAllStateTexture(this.Ait), this
                .xit = !0), this.Lit.SetUIActive(!1))
        }
        ShowAndSetSkillTexture(t) {
            this.Lit.SetTexture(t), this.Rit?.SetAllStateTexture(t), this.xit = !1, this.Lit.SetUIActive(!0)
        }
        HideAndClearSkillSprite(t) {
            this.Dit && (this.wit || (this.Dit.SetSprite(this.Pit), this.Uit?.SetAllTransitionSprite(this.Pit), this
                .wit = !0), this.Dit.SetUIActive(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 17,
                "技能图标隐藏Sprite", ["", this.Eit], ["", t], ["", this.Mit])
        }
        ShowAndSetSkillSprite(t) {
            this.Dit.SetSprite(t), this.Uit?.SetAllTransitionSprite(t), this.wit = !1, this.Dit.SetUIActive(!0),
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "技能图标显示Sprite", ["", this.Eit], ["", this
                    .Mit
                ])
        }
        RefreshSkillIcon() {
            if (this.SkillButtonData)
                if (this.SkillButtonData.IsMultiStageSkill()) {
                    const t = this.SkillButtonData.GetMultiSkillTexturePath();
                    void this.SetSkillIcon(t)
                } else {
                    const t = this.SkillButtonData.GetSkillTexturePath();
                    this.SetSkillIcon(t)
                }
        }
        RefreshSkillName() {
            var t, i = this.SkillButtonData?.GetSkillId();
            i ? (t = this.SkillButtonData.GetSkillIconName(), StringUtils_1.StringUtils.IsEmpty(t) ? (i =
                    ModelManager_1.ModelManager.SkillButtonUiModel.GetSkillNameBySkillId(i)) ? (LguiUtil_1
                    .LguiUtil.SetLocalTextNew(this.SkillNameText, i), this.SkillNameText.SetUIActive(!0)) : this
                .SkillNameText.SetUIActive(!1) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.SkillNameText, t),
                    this.SkillNameText.SetUIActive(!0))) : this.SkillNameText.SetUIActive(!1)
        }
        SetSkillItemEnable(t, i = !1) {
            this.ait && (i || this.ait.GetSelfInteractive() !== t) && this.ait.SetSelfInteractive(t)
        }
        RefreshKey() {
            var t, i = Info_1.Info.OperationType;
            2 === i && (t = this.SkillButtonData.GetActionName(), this.KeyActionName === t && this
                .KeyOperationType === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                    "[KeyItem]刷新技能按钮按键图标时，平台和行为名称与上一次刷新一致，因此不刷新", ["actionName", t], ["operationType", i]) : (
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[KeyItem]刷新技能按钮按键图标", [
                        "actionName", t
                    ]), this.KeyItem && (this.KeyItem.RefreshByActionOrAxis({
                        ActionOrAxisName: t
                    }), this.KeyItem.SetActive(!0)), this.KeyOperationType = i, this.KeyActionName = t))
        }
        PauseGame(t) {
            1 === t ? (TimerSystem_1.TimerSystem.Has(this.hit) && !TimerSystem_1.TimerSystem.IsPause(this.hit) &&
                    TimerSystem_1.TimerSystem.Pause(this.hit), TimerSystem_1.TimerSystem.Has(this.yit) && !
                    TimerSystem_1.TimerSystem.IsPause(this.yit) && TimerSystem_1.TimerSystem.Pause(this.yit)) :
                0 === t && (TimerSystem_1.TimerSystem.Has(this.hit) && TimerSystem_1.TimerSystem.IsPause(this
                    .hit) && TimerSystem_1.TimerSystem.Resume(this.hit), TimerSystem_1.TimerSystem.Has(this.yit)) &&
                TimerSystem_1.TimerSystem.IsPause(this.yit) && TimerSystem_1.TimerSystem.Resume(this.yit)
        }
        RefreshSkillCoolDownOnShow() {
            this.cit <= 0 || this.mit <= 0 || !this.uit || this.RefreshSkillCoolDown()
        }
        RefreshSkillCoolDown() {
            this.SkillButtonData && (0 < this.SkillButtonData.TotalCoolDownCustom ? (this.RefreshLimitCount(!0),
                    this.PlaySkillCd(this.SkillButtonData.GetRemainingCoolDownCustom(), this.SkillButtonData
                        .TotalCoolDownCustom, this.SkillButtonData.HideCoolDownTextCustom)) : this.Kit() && this
                .Qit() || this.Xit() && this.$it() || this.SkillButtonData.IsMultiStageSkill() && this
                .TryRefreshMultiSkillCoolDown() || (this.V6l() && this.j6l() ? this.RefreshLimitCount() : (this
                    .RefreshLimitCount(), this.Yit())), this.RefreshEnable())
        }
        TryRefreshMultiSkillCoolDown() {
            var t, i, s = this.SkillButtonData.GetMultiSkillInfo();
            return !(!s || 0 === s.NextSkillId || (t = s.RemainingStartTime, i = s.StartTime, 0 < t ? this
                .PlaySkillCd(t, i) : this.PlaySkillCd(s.RemainingStopTime, s.StopTime - i, !0), 0))
        }
        Yit() {
            var t, i; - 1 === this.SkillButtonData.GetSkillId() ? this.PlaySkillCd(0, 0) : (i = this.SkillButtonData
                    .GetGroupSkillCdInfo()) ? this.IsHideNumComp && 0 < i.RemainingCount ? this.PlaySkillCd(0, 0) :
                (t = i.CurRemainingCd, i = i.CurMaxCd, this.PlaySkillCd(t, i)) : this.SkillButtonData
                .HasCdComponent() || this.PlaySkillCd(0, 0)
        }
        PlaySkillCd(t, i, s = !1) {
            BattleSkillItem.zit.Start(), this.HideCdText = s, 0 < t && 0 < i ? this.SkillButtonData.IsCdVisible() ?
                this.Zit(t, i) : this.eot(t) : this.FinishSkillCoolDown(), BattleSkillItem.zit.Stop()
        }
        Zit(t, i, s) {
            const e = this.SkillButtonData?.GetSkillId();
            this.KSp() && this.tot(!0, void 0, !0), this.PlaySkillTimeDown(t, i, () => {
                this.SkillButtonData.IsMultiStageSkill() && this.TryRefreshMultiSkillCoolDown();
                var t = e === this.SkillButtonData?.GetSkillId();
                this.SkillButtonData.RefreshIsEnable(), this.KSp() ? (this.oot(!1), this.tot(t, void 0, !
                    1)) : t && this.rot(), this.SkillButtonData.IsVehicleSkillInCd() && this.j6l(), s?.()
            })
        }
        eot(t) {
            this.ResetSkillCoolDown();
            this.yit = TimerSystem_1.TimerSystem.Delay(() => {
                this.SkillButtonData.RefreshIsEnable(), this.FinishSkillCoolDown()
            }, t * TimeUtil_1.TimeUtil.InverseMillisecond), this.not(this.yit)
        }
        rot() {
            var t;
            !this.SkillButtonData || this.SkillButtonData.GetCdCompletedEffectId() < 0 || 0 !== this.qit && ((t =
                    this.GetUiNiagara(6))
                .bIsUIActive || t.SetUIActive(!0), t.ActivateSystem(!0))
        }
        PlaySkillTimeDown(t, i, s) {
            this.sot(), t <= (this.cit = 0) ? this.lit.SetUIActive(!1) : (this.cit = t, this.mit = i, this.dit =
                Time_1.Time.FlowTime * TimeUtil_1.TimeUtil.Millisecond - (i - t), this
                .OnCoolDownFinishedCallback = s, this.HideCdText ? this.CoolDownUiText.SetText("") : this
                .CoolDownUiText.SetText(this.cit.toFixed(this.CdFixedPoint)), this.hit = TimerSystem_1
                .TimerSystem.Forever(this.kit, BattleUiDefine_1.SKILL_COOLDOWN_INTERVAL), this.not(this.hit),
                this.lit.SetUIActive(!0), SkillCdController_1.SkillCdController.IsPause() && this.uit
                ?.SetFillAmount((i - t) / i))
        }
        FinishSkillCoolDown() {
            var t;
            this.ResetSkillCoolDown(), this.OnCoolDownFinishedCallback && (t = this.OnCoolDownFinishedCallback, this
                .OnCoolDownFinishedCallback = void 0, t())
        }
        Wit(t) {
            var i;
            this.cit <= 0 || this.mit <= 0 || !this.uit || (i = (Time_1.Time.FlowTime * TimeUtil_1.TimeUtil
                .Millisecond - this.dit) / this.mit, this.uit.SetFillAmount(i))
        }
        ResetSkillCoolDown() {
            this.lit.SetUIActive(!1), this.sot(), this.cit = 0
        }
        sot() {
            TimerSystem_1.TimerSystem.Has(this.hit) && TimerSystem_1.TimerSystem.Remove(this.hit), TimerSystem_1
                .TimerSystem.Has(this.yit) && TimerSystem_1.TimerSystem.Remove(this.yit)
        }
        RefreshEnable(t = !1) {
            var i;
            this.SkillButtonData && (i = this.aot(), this.SetSkillItemEnable(i, t))
        }
        DisableButton() {
            this.SetSkillItemEnable(!1, !0)
        }
        RefreshVisible() {
            var t;
            this.RootItem?.IsValid() && ((t = this.IsVisible()) !== this.RootItem.bIsUIActive || this.sit && t !==
                this.sit.bIsUIActive) && this.OnRefreshVisible(t)
        }
        OnRefreshVisible(t) {
            t ? this.IsShowOrShowing || (this.Show(), this.RefreshEnable(!0), this.Fnm?.()) : this.IsHideOrHiding ||
                (this.TryReleaseButton(), this.Hide(), this.Fnm?.())
        }
        GetGuideItem() {
            if (!this.IsCreateOrCreating) {
                let t = this.GetTexture(4);
                return void 0 === t ? void 0 : ObjectUtils_1.ObjectUtils.IsValid(t) && t.IsUIActiveInHierarchy() ||
                    void 0 !== (t = this.GetSprite(3)) ? [this.RootItem, t] : void 0
            }
        }
        GetSpriteGuideItem() {
            var t;
            return !this.IsCreateOrCreating && void 0 !== (t = this.GetSprite(3)) && ObjectUtils_1.ObjectUtils
                .IsValid(t) && t ? [this.RootItem, t] : void 0
        }
        GetTextureGuideItem() {
            var t;
            return !this.IsCreateOrCreating && void 0 !== (t = this.GetTexture(4)) && ObjectUtils_1.ObjectUtils
                .IsValid(t) ? [this.RootItem, t] : void 0
        }
        RefreshCdCompletedEffect() {
            var t;
            !this.SkillButtonData || this.SkillButtonData.GetCdCompletedEffectId() <= 0 || 0 < this.SkillButtonData
                .AttributeId || (t = this.SkillButtonData.GetCdCompletedEffectConfig()) && (t = t.NiagaraPath,
                    StringUtils_1.StringUtils.IsEmpty(t) || !StringUtils_1.StringUtils.IsEmpty(this.pit) && this
                    .pit === t || (this.CancelLoadCdCompletedNiagara(), this.Tit = ResourceSystem_1.ResourceSystem
                        .LoadAsync(t, UE.NiagaraSystem, t => {
                            t?.IsValid() && this.GetUiNiagara(6)
                                ?.SetNiagaraSystem(t)
                        }), this.pit = t))
        }
        CancelLoadCdCompletedNiagara() {
            this.Tit && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Tit), this.Tit = void 0)
        }
        GetDynamicEffectConfig() {
            if (this.SkillButtonData) return this.SkillButtonData.GetDynamicEffectConfig()
        }
        CancelLoadDynamicEffectNiagara() {
            this.lKm.CancelLoadDynamicEffectNiagara()
        }
        RefreshDynamicEffect() {
            var t = this.GetDynamicEffectConfig();
            this.lKm.RefreshDynamicEffect(t)
        }
        SetDynamicEffectVisible(t) {
            this.lKm.SetDynamicEffectVisible(t)
        }
        RefreshTimeDilation() {
            this.hot(this.lot())
        }
        lot() {
            return SkillCdController_1.SkillCdController.IsPause() ? 0 : Time_1.Time.TimeDilation
        }
        not(t) {
            var i = this.lot() * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation;
            1 != i && (0 < i ? TimerSystem_1.TimerSystem.ChangeDilation(t, i) : TimerSystem_1.TimerSystem.Pause(t))
        }
        hot(t) {
            TimerSystem_1.TimerSystem.Has(this.hit) && (0 < t ? (TimerSystem_1.TimerSystem.IsPause(this.hit) &&
                        TimerSystem_1.TimerSystem.Resume(this.hit), TimerSystem_1.TimerSystem.ChangeDilation(this
                            .hit, t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)) :
                    TimerSystem_1.TimerSystem.IsPause(this.hit) || TimerSystem_1.TimerSystem.Pause(this.hit)),
                TimerSystem_1.TimerSystem.Has(this.yit) && (0 < t ? (TimerSystem_1.TimerSystem.IsPause(this.yit) &&
                        TimerSystem_1.TimerSystem.Resume(this.yit), TimerSystem_1.TimerSystem.ChangeDilation(this
                            .yit, t)) : TimerSystem_1.TimerSystem.IsPause(this.yit) || TimerSystem_1.TimerSystem
                    .Pause(this.yit))
        }
        Vit() {
            this.git && TimerSystem_1.TimerSystem.Has(this.git) && (TimerSystem_1.TimerSystem.Remove(this.git), this
                .git = void 0)
        }
        Fit() {
            var t = 7 === this.SkillButtonData?.GetButtonType() && !this.SkillButtonData.HasConfigFollower();
            return (this.SwitchComponent || t) && this.GetSwitchComponent.SetComponentActive(t), t
        }
        RefreshAttribute(t = !0) {
            var i, s;
            1 === this.SkillButtonData?.AttributeUsageMode ? this.ConfigLongPressComponent?.RefreshAttributeValue(
                this.SkillButtonData.GetAttribute()) : (i = this.HasListenAttribute(), (s = this.UltraComponent
                ?.Visible) !== i && (this._ot(i, 0), s) && this.uot(), i && (this.RefreshFrameSprite(), this
                .cot(), this.mot(), this.oot(t)), this.RefreshEnable())
        }
        _ot(t, i) {
            this.UltraComponentVisibleState = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this
                    .UltraComponentVisibleState, t, i), t = VisibleStateUtil_1.VisibleStateUtil.GetVisible(this
                    .UltraComponentVisibleState), (this.UltraComponent || t) && this.GetUltraComponent
                .SetComponentActive(t)
        }
        RefreshFrameSprite() {
            var t;
            this.KSp() && (t = this.SkillButtonData.GetFrameSpriteColor(), this.GetUltraComponent.SetFrameSprite(t))
        }
        oot(t = !0) {
            var i = this.SkillButtonData.GetAttribute(),
                s = this.SkillButtonData.GetMaxAttribute();
            0 === s ? (this.SetEnergyPercent(1, t), this.tot(t, !1, void 0)) : (this.SetEnergyPercent(i / s, t),
                this.tot(t, i < s, void 0))
        }
        tot(t, i, s) {
            let e = i,
                h = s;
            e || h || (void 0 === i && (s = this.SkillButtonData.GetAttribute(), i = this.SkillButtonData
                .GetMaxAttribute(), e = s < i), void 0 === h && (h = 0 < this.SkillButtonData
                .GetSkillRemainingCoolDown()));
            s = !e && !h;
            this.SetMaxEnergyEffectEnable(s), t && this.dot(s)
        }
        Kit() {
            return 7 === this.SkillButtonData?.GetButtonType() && this.SkillButtonData.IsSkillInItemUseBuffCd()
        }
        Qit() {
            var [t, i] = this.SkillButtonData.GetEquippedItemUsingBuffCd();
            return 0 < t && (this.Zit(t, i, () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeSelectedExploreId), this
                    .RefreshEnable()
            }), !0)
        }
        Xit() {
            return 7 === this.SkillButtonData?.GetButtonType() && this.SkillButtonData.IsSkillInItemUseSkillCd()
        }
        $it() {
            var [t, i] = this.SkillButtonData.GetEquippedItemUsingSkillCd();
            return 0 < t && (this.Zit(t, i, () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeSelectedExploreId), this
                    .RefreshEnable()
            }), !0)
        }
        V6l() {
            return 5 === this.SkillButtonData?.GetButtonType() && this.SkillButtonData.IsVehicleSkillInCd()
        }
        j6l() {
            var [t, i] = this.SkillButtonData.GetVehicleSkillCd();
            return 0 < t && (this.Zit(t, i, () => {
                this.RefreshEnable()
            }), !0)
        }
        RefreshEquipExplore() {
            const t = this.GetItem(9);
            var i, s, e;
            t.IsUIActiveSelf() && t.SetUIActive(!1), this.SkillButtonData.GetExploreSkillChange() && (t.SetUIActive(
                        !0), this.SkillButtonData.SetExploreSkillChange(!1), this.jit(), this.Iit = TimerSystem_1
                    .TimerSystem.Delay(() => {
                        this.Iit = void 0, t.SetUIActive(!1)
                    }, EQUIP_EFFECT_TIME)), this.GetSwitchComponent.RefreshSwitch(), this.SkillButtonData
                ?.IsExploreAsFight || this.SkillButtonData?.IsSkillIdChangeByTag() ? (this.GetSwitchComponent
                    .UpdateNumPanel(!1), this.GetSwitchComponent.UpdatePointPanel(!1)) : ((i = ModelManager_1
                        .ModelManager.RouletteModel.IsExploreSkillHasNum()) ? (s = ModelManager_1.ModelManager
                        .RouletteModel.GetExploreSkillShowNum(), this.GetSwitchComponent.UpdateNumPanel(i, s)) :
                    this.GetSwitchComponent.UpdateNumPanel(i), s = ModelManager_1.ModelManager.RouletteModel
                    .CurrentExploreSkillId, (i = ModelManager_1.ModelManager.RouletteModel.IsExploreSkillHasSetNum(
                        s)) ? ([s, e] = ModelManager_1.ModelManager.RouletteModel.GetExploreSkillShowSetNumById(s),
                        this.GetSwitchComponent.UpdatePointPanel(i, e, s)) : this.GetSwitchComponent
                    .UpdatePointPanel(i))
        }
        jit() {
            this.Iit && (TimerSystem_1.TimerSystem.Remove(this.Iit), this.Iit = void 0)
        }
        SetMaxEnergyEffectEnable(t) {
            this.GetUltraComponent.SetUltraEffectEnable(t)
        }
        Cot(t) {}
        got(t) {
            this.GetUltraComponent.SetUltraUpEffectEnable(t)
        }
        SetEnergyPercent(t, i) {
            this.GetUltraComponent.SetBarPercent(t, i)
        }
        dot(t) {
            this.Cit !== t && ((this.Cit = t) ? this.fot() : this.uot())
        }
        fot() {
            this.Cot(!0)
        }
        uot() {
            this.UltraComponent && (this.Cot(!1), this.SetMaxEnergyEffectEnable(!1), this.got(!1))
        }
        cot() {
            var t;
            this.KSp() && (t = this.SkillButtonData.GetMaxAttributeEffectPath(), StringUtils_1.StringUtils.IsEmpty(
                    t) || this.GetUltraComponent.RefreshUltraEffect(t, this.SkillButtonData
                    .GetMaxAttributeColor()), ModelManager_1.ModelManager.BattleLinkModel?.CheckInDreamLink() ?
                this.GetUltraComponent.RefreshUltraDynamicEffect(BattleLinkDefine_1.SKILL_BUTTON_EFFECT_PATH) :
                this.GetUltraComponent.StopUltraDynamicEffect())
        }
        mot() {
            var t;
            !this.SkillButtonData || this.SkillButtonData.GetMaxAttributeBurstEffectId() <= 0 || (t = this
                .SkillButtonData.GetMaxAttributeBurstEffectConfig()) && (t = t.NiagaraPath, StringUtils_1
                .StringUtils.IsEmpty(t) || this.GetUltraComponent.RefreshUltraTipsEffect(t))
        }
        SetLimitUseSkillCount(t) {
            this.GetNumComponent?.SetRemainingCount(t)
        }
        RefreshLimitCount(s = !1) {
            if (this.SkillButtonData) {
                let t = !1,
                    i = 0;
                this.SkillButtonData.IsLimitCountCustom ? (t = !0, i = this.SkillButtonData.RemainingCountCustom) :
                    this.SkillButtonData.IsLimitCountVehicleSkill ? (t = !0, i = this.SkillButtonData
                        .RemainingCountVehicleSkill) : (e = this.SkillButtonData.GetGroupSkillCdInfo(), (t =
                        void 0 !== e && 1 < e.LimitCount) && (i = e.RemainingCount));
                var e = this.NumComponent?.TargetActive ?? !1;
                e === t && !s || !this.NumComponent && !t || this.GetNumComponent?.SetComponentActive(t), t && this
                    .SetLimitUseSkillCount(i)
            }
        }
        RefreshSkillButtonLongPress() {
            var t, i;
            this.SkillButtonData && ((t = this.SkillButtonData.IsShowLongPress()) ? ((i = this
                        .GetLongPressComponent)
                    .SetComponentActive(t), i.SetAction(this.SkillButtonData.GetActionType()), this
                    .SkillButtonData.RefreshLongPressDuration(), i.SetDuration(this.SkillButtonData
                        .GetLongPressDuration()), this.SkillButtonData.GetIsLongPressing() && i.StartProgress()
                    ) : this.LongPressComponent?.SetComponentActive(!1))
        }
        L6g(t = !0) {
            this.SkillButtonData && ((t = this.SkillButtonData.IsEnableDotIndicator && t) !== (this
                .DotIndicatorComponent?.IsComponentActive ?? !1) && (this.DotIndicatorComponent ? this
                .DotIndicatorComponent.SetComponentActive(t) : this.GetDotIndicatorComponent
                ?.SetComponentActive(t)), t) && this.DotIndicatorComponent && (this.DotIndicatorComponent
                .SetCount(this.SkillButtonData.DotIndicatorCount), t = this.SkillButtonData
                .DotIndicatorIconPath ?? "", this.DotIndicatorComponent.SetIconPath(t))
        }
        RefreshCustomHdData(t = -1, i = 0) {
            if (100 < t) 101 === t && this.RefreshConfigLongPress(t, i);
            else switch (t) {
                case 5:
                    this.L6g();
                    break;
                case 6:
                case 7:
                    this.RefreshConfigLongPress(t, i)
            }
        }
        InitVehicleHandle() {
            this.SkillButtonData?.InitVehicleHandle()
        }
        RefreshConfigLongPress(t = -1, i = 0) {
            var s;
            this.SkillButtonData && (this.SkillButtonData.GetIsConfigShowLongPress() ? ((s = this
                        .GetConfigLongPressComponent)
                    .SetComponentActive(!0), s.SetAction(this.SkillButtonData.GetActionType()), s.SetDuration(
                        this.SkillButtonData.GetLongPressTime()), s.SetSharedFxActions(this.SkillButtonData
                        .GetValidSharedHoldRingFxActions()), s.SetCustomLogicParam(this.SkillButtonData, t, i)
                    ) : this.ConfigLongPressComponent?.SetComponentActive(!1))
        }
        RefreshExtraEffect() {
            if (this.SkillButtonData) {
                var t = this.SkillButtonData.GetFormationData();
                if (t && 0 !== t.ExtraEffect) {
                    if (this.ExtraEffectComponent) {
                        if (this.ExtraEffectComponent.GetEffectType() === t.ExtraEffect) return this
                            .ExtraEffectComponent.SetComponentActive(!0), void this.ExtraEffectComponent
                            .Refresh(t.ExtraEffectDuration);
                        this.ExtraEffectComponent.Destroy(), this.ExtraEffectComponent = void 0
                    }
                    1 === t.ExtraEffect && (this.ExtraEffectComponent = new BattleSkillExtraEffectRhythmItem_1
                            .BattleSkillExtraEffectRhythmItem, this.ExtraEffectComponent.Init(this
                                .GetExtraContainer()), this.ExtraEffectComponent.SetComponentActive(!0), this
                            .ExtraEffectComponent.Refresh(t.ExtraEffectDuration)), this.ExtraEffectComponent
                        ?.SetEffectType(t.ExtraEffect)
                } else this.ExtraEffectComponent && this.ExtraEffectComponent.SetComponentActive(!1)
            }
        }
        RefreshSlideControl() {
            this.SkillButtonData && this.SkillButtonData.IsEnableSlideControl && ModelManager_1.ModelManager
                .BattleUiModel.SlideControlData.Preload()
        }
        aot() {
            return !!this.SkillButtonData && this.SkillButtonData.IsEnable()
        }
        IsVisible() {
            return !!this.SkillButtonData && this.SkillButtonData.IsVisible()
        }
        GetAttributeId() {
            return this.SkillButtonData.AttributeId
        }
        HasListenAttribute() {
            return !!this.SkillButtonData && this.SkillButtonData.HasAttribute()
        }
        KSp() {
            return void 0 !== this.SkillButtonData && this.SkillButtonData.HasAttribute() && 0 === this
                .SkillButtonData.AttributeUsageMode
        }
        GetSkillButtonData() {
            return this.SkillButtonData
        }
        GetInputIndex() {
            return this.Eit
        }
        OnInputAction(t = !1) {
            (t || this.SkillButtonData && this.SkillButtonData.IsEnable() && this.SkillButtonData.IsVisible()) &&
            this.ClickEffect?.Play()
        }
        SetVisibleByExploreMode(t, i = !1) {
            let s = !1;
            t ? (this.qit = this.Git, s = !0) : this.qit = 0, this.RootItem && (this.RootItem.SetRaycastTarget(s),
                this.GetItem(8)
                .SetUIActive(t), i ? (this.AlphaTweenComp ? this.AlphaTweenComp.Stop() : this.AlphaTweenComp =
                    this.RootActor.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), (t = this
                        .AlphaTweenComp.GetPlayTween())
                    .from = this.RootItem.GetAlpha(), t.to = this.qit, this.AlphaTweenComp.Play()) : (this
                    .AlphaTweenComp && this.AlphaTweenComp.Stop(), this.RootItem.SetAlpha(this.qit)))
        }
        OnDeactivate() {}
        SetOnVisibleChangedCallback(t) {
            this.Fnm = t
        }
        SetSkillItemLayout(t) {
            var i;
            this.XGu !== t.Index && (this.XGu = t.Index, (i = this.RootItem?.GetParentAsUIItem())
                ?.SetUIParent(t.Item), 0 === t.Index) && i?.SetHierarchyIndex(1)
        }
        GetKeyItem() {
            return this.KeyItem
        }
        GetSkillButtonInteractive() {
            return this.ait?.IsSelfInteractive ?? !1
        }
    }(exports.BattleSkillItem = BattleSkillItem)
    .zit = Stats_1.Stat.Create("[SkillButton]PlaySkillCd");
//# sourceMappingURL=BattleSkillItem.js.map
