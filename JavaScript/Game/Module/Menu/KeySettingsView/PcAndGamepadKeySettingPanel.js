"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PcAndGamepadKeySettingPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    KeySettingById_1 = require("../../../../Core/Define/ConfigQuery/KeySettingById"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    InputKeyUtils_1 = require("../../../InputSettings/InputKeyUtils"),
    InputSettings_1 = require("../../../InputSettings/InputSettings"),
    InputSettingsController_1 = require("../../../InputSettings/InputSettingsController"),
    InputSettingsManager_1 = require("../../../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    CommonTabData_1 = require("../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    CommonTabItemBase_1 = require("../../Common/TabComponent/TabItem/CommonTabItemBase"),
    ConfirmBoxController_1 = require("../../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GenericPromptController_1 = require("../../GenericPrompt/GenericPromptController"),
    KeySettingDefine_1 = require("../../KeySetting/KeySettingDefine"),
    RouletteController_1 = require("../../Roulette/RouletteController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MenuController_1 = require("../MenuController"),
    MenuDefine_1 = require("../MenuDefine"),
    KeySettingExclusiveTypeTabItem_1 = require("./KeySettingExclusiveTypeTabItem"),
    KeySettingPanel_1 = require("./KeySettingPanel"),
    KeySettingPanelResetButton_1 = require("./KeySettingPanelResetButton"),
    KeySettingRowData_1 = require("./KeySettingRowData"),
    PsGamepadItem_1 = require("./PsGamepadItem"),
    XboxGamepadItem_1 = require("./XboxGamepadItem"),
    keySettingRowDataHiddenTypeList = [0, 1],
    keySettingRowDataControllerTypeList = [1, 2],
    resetBtnTextMap = [];
resetBtnTextMap[1] = [], resetBtnTextMap[2] = [], resetBtnTextMap[1][0] = "KeyPositionReset_PC_Walk", resetBtnTextMap[1]
    [2] = "KeyPositionReset_PC_Drive", resetBtnTextMap[2][0] = "KeyPositionReset_Handle_Walk", resetBtnTextMap[2][2] =
    "KeyPositionReset_Handle_Drive";
class PcAndGamepadKeySettingPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.axi = void 0, this.hxi = void 0, this.xcf = [], this.Lkn = new Map, this.wd1 =
            new Map, this.oxi = 0, this.cxi = void 0, this.mxi = void 0, this.dxi = void 0, this.Cxi = new Map,
            this.gxi = 0, this.fxi = [], this.pxi = void 0, this.vxi = void 0, this.GamepadItem = void 0, this
            .Mxi = void 0, this.m2n = void 0, this.Bcf = void 0, this.kcf = 0, this.qcf = 0, this.Ocf = void 0,
            this.Exi = () => {
                let t = this.oxi;
                t = 1 === this.gxi ? this.Sxi(2) : this.Sxi(1), this.Refresh(t), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.FinishGuideStepByEvent, MenuDefine_1.STOP_GUIDE_TAG)
            }, this.yxi = () => {
                let t = this.oxi;
                t = 1 === this.gxi ? this.Sxi(2) : this.Sxi(1), this.Refresh(t), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.FinishGuideStepByEvent, MenuDefine_1.STOP_GUIDE_TAG)
            }, this.Ixi = () => {
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(446),
                    e = resetBtnTextMap?.at(this.oxi)
                    ?.at(this.kcf);
                e && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e), t.SetTextArgs(e)), t
                    .FunctionMap.set(2, () => {
                        keySettingRowDataHiddenTypeList.forEach(i => {
                            keySettingRowDataControllerTypeList.forEach(t => {
                                for (const e of this.Gcf(t, this.kcf, i)) e.ResetKey(t)
                            })
                        }), InputSettingsController_1.InputSettingsController.InputSettingUpdateRequest(
                            !1), this.Refresh(this.oxi)
                    }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(t)
            }, this.Prh = () => {
                UiManager_1.UiManager.OpenView("OperationPreferencesView")
            }, this.Fcf = () => new KeySettingExclusiveTypeTabItem_1.KeySettingExclusiveTypeTabItem, this.Ncf =
            t => {
                this.Vcf(t)
            }, this.Txi = (t, e, i) => {
                this.axi?.SelectKeySettingRow(i);
                var i = t.OpenViewType;
                if (0 !== i) {
                    switch (i) {
                        case 1:
                            RouletteController_1.RouletteController.OpenAssemblyView(1);
                            break;
                        case 2:
                            MenuController_1.MenuController.OpenChangeLockView()
                    }
                    this.Lxi()
                } else t.IsLock ? (GenericPromptController_1.GenericPromptController.ShowPromptByCode(
                    "KeyLock"), this.Lxi()) : (this.cxi = t, this.mxi = e, 2 === t.BothActionName.length ? (
                        i = {
                            InputControllerType: this.oxi,
                            KeySettingRowData: t,
                            OnConfirmCallback: this.Dxi
                        }, UiManager_1.UiManager.OpenView("ChangeActionTipsView", i), this.Lxi()) : this
                    .Rxi())
            }, this.Uxi = t => {
                1 !== this.oxi && (this.Mxi = t) && (t = t.GetDisplayKeyName(this.oxi)) ? this.GamepadItem
                    ?.SetKeysEnable(t) : this.GamepadItem?.SetAllKeyDisable()
            }, this.Axi = t => {
                1 !== this.oxi && this.Mxi && this.Mxi.ConfigId !== t?.ConfigId || this.GamepadItem
                    ?.SetAllKeyDisable()
            }, this.Pxi = (t, e, i) => {
                this.hxi?.SelectKeySettingRow(i);
                var i = t.OpenViewType;
                if (0 !== i) {
                    switch (i) {
                        case 1:
                            RouletteController_1.RouletteController.OpenAssemblyView(1);
                            break;
                        case 2:
                            MenuController_1.MenuController.OpenChangeLockView()
                    }
                    this.Lxi()
                } else t.IsLock ? (GenericPromptController_1.GenericPromptController.ShowPromptByCode(
                    "KeyLock"), this.Lxi()) : (this.cxi = t, this.mxi = e, 2 === t.BothActionName.length ? (
                        i = {
                            InputControllerType: this.oxi,
                            KeySettingRowData: t,
                            OnConfirmCallback: this.Dxi
                        }, UiManager_1.UiManager.OpenView("ChangeActionTipsView", i), this.Lxi()) : this
                    .Rxi())
            }, this.Dxi = t => {
                this.cxi && t && (this.cxi.ChangeBothAction(this.oxi), this.mxi?.Refresh(this.cxi, this.oxi),
                    InputSettingsController_1.InputSettingsController.InputSettingUpdateRequest(!1),
                    InputSettings_1.InputSettings.SaveKeyMappings()), this.Lxi()
            }, this.rAt = (e, i) => {
                if (!UiManager_1.UiManager.IsViewOpen("RepeatKeyTipsView") && ModelManager_1.ModelManager
                    .MenuModel.IsWaitForKeyInput) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 95, "[KeySetting] 输入");
                    var i = i.KeyName.toString(),
                        s = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1
                            .actionMappings.放弃改键);
                    if (s && s.HasKey(i)) this.Lxi();
                    else if (this.cxi)
                        if (this.cxi.IsLock) GenericPromptController_1.GenericPromptController.ShowPromptByCode(
                            "KeyLock"), this.Lxi();
                        else if (e) this.xxi(i);
                    else {
                        if (1 < this.fxi.length) {
                            if (!this.cxi.CanCombination) return Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "InputSettings", 10, "[KeySetting]改键失败，原因：该输入在配置上不允许修改成组合键", [
                                    "ActionOrAxisName", this.cxi.GetActionOrAxisName()
                                ]), GenericPromptController_1.GenericPromptController.ShowPromptByCode(
                                "ErrorKey"), void this.wxi();
                            if (!this.cxi.IsAllowCombinationKey(this.fxi[0], this.fxi[1])) return Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("InputSettings", 10,
                                    "[KeySetting]改键失败，原因：尝试修改为组合输入，但不在允许设置的组合按键范围配置里内", ["ActionOrAxisName",
                                        this.cxi.GetActionOrAxisName()
                                    ], ["MainKey", this.fxi[0]], ["SecondKey", this.fxi[1]]),
                                GenericPromptController_1.GenericPromptController.ShowPromptByCode(
                                    "ErrorKey"), void this.wxi()
                        } else {
                            if (!this.cxi.IsAllowKey(this.fxi[0])) return Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("InputSettings", 10, "[KeySetting]改键失败，原因：不在允许设置的组合按键范围配置里内", [
                                    "ActionOrAxisName", this.cxi.GetActionOrAxisName()
                                ], ["this.EditKeyNameList[0]", this.fxi[0]]), GenericPromptController_1
                                .GenericPromptController.ShowPromptByCode("ErrorKey"), void this.wxi();
                            if (!MenuController_1.MenuController.IsInputControllerTypeIncludeKey(this.oxi, this
                                    .fxi[0])) return GenericPromptController_1.GenericPromptController
                                .ShowPromptByCode("ErrorKey"), void this.wxi()
                        }
                        let t = this.Gcf(2, this.kcf, 0);
                        (InputSettings_1.InputSettings.IsKeyboardKey(i) || InputSettings_1.InputSettings
                            .IsMouseButton(i)) && (t = this.Gcf(1, this.kcf, 0));
                        const o = this.Bxi(t, this.fxi, this.cxi);
                        if (o && o.IsCheckSameKey) {
                            s = this.cxi.GetCurrentKeyName(this.oxi);
                            if (!o.CanCombination && 1 < s.length) return ControllerHolder_1.ControllerHolder
                                .ScrollingTipsController.ShowTipsByTextId("CombineKeyDisable"), void this
                                .wxi();
                            if (this.cxi.CanDisable) return this.Lxi(), void ControllerHolder_1.ControllerHolder
                                .ScrollingTipsController.ShowTipsByTextId("KeyUnalterable_Text");
                            const h = [this.fxi[0]];
                            e = this.fxi[1], i = (e && h.push(e), {
                                InputControllerType: this.oxi,
                                CurrentKeySettingRowData: this.cxi,
                                RepeatKeySettingRowData: o,
                                OnCloseCallback: t => {
                                    var e, i, s, n, r;
                                    t ? (this.Lxi(), t = this.cxi.GetCurrentKeyName(this.oxi), o
                                            .IsActionOrAxis || this.cxi.IsActionOrAxis || o
                                            .GetActionOrAxisName() !== this.cxi
                                            .GetActionOrAxisName() || o.IsCombination(this.oxi) ||
                                            this.cxi.IsCombination(this.oxi) ? (o.SetKey(t, this
                                                .oxi), this.cxi.SetKey(h, this.oxi)) : (e = this.cxi
                                                .GetAxisKeyScaleMap(), r = this.cxi
                                                .ConvertKeyToActionOrAxis(h[0]), i = this.cxi
                                                .ConvertKeyToActionOrAxis(t[0]), s = e.get(r), (n =
                                                    e.get(i)) && e.set(r, n), s && e.set(i, s), this
                                                .cxi.SetAxisBindingKeys(e, this.cxi.BindingType)), (
                                                r = this.bxi())
                                            ?.RefreshRow(this.cxi), r?.RefreshRow(o), this.Dkn(this
                                                .cxi, h), this.Dkn(o, t), InputSettingsController_1
                                            .InputSettingsController.InputSettingUpdateRequest(!1),
                                            InputSettings_1.InputSettings.SaveKeyMappings()) : this
                                        .qxi(!0)
                                }
                            });
                            this.qxi(!1), void UiManager_1.UiManager.OpenView("RepeatKeyTipsView", i)
                        } else 0 < this.fxi.length && (this.cxi.SetKey(this.fxi, this.oxi), this.mxi?.Refresh(
                                this.cxi, this.oxi), this.Dkn(this.cxi, this.fxi), InputSettingsController_1
                            .InputSettingsController.InputSettingUpdateRequest(!1), InputSettings_1
                            .InputSettings.SaveKeyMappings(), this.Lxi())
                    } else this.Lxi()
                }
            }, this.TZa = () => {
                1 === this.gxi && (this.GetItem(7)
                    ?.bIsUIActive && this.Lxi(), this.Refresh(1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UIButtonComponent],
            [16, UE.UIButtonComponent],
            [17, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Exi],
            [1, this.yxi],
            [9, this.Ixi],
            [14, this.Ixi],
            [15, this.Prh],
            [16, this.Prh]
        ]
    }
    async OnBeforeStartAsync() {
        this.axi = new KeySettingPanel_1.KeySettingPanel, this.axi.BindOnWaitInput(this.Txi), this.axi
            .BindOnHover(this.Uxi), this.axi.BindOnUnHover(this.Axi);
        var t = this.axi.CreateByActorAsync(this.GetItem(6)
                .GetOwner()),
            e = (this.hxi = new KeySettingPanel_1.KeySettingPanel, this.hxi.BindOnWaitInput(this.Pxi), this.hxi
                .BindOnHover(this.Uxi), this.hxi.BindOnUnHover(this.Axi), this.hxi.CreateByActorAsync(this
                    .GetItem(5)
                    .GetOwner())),
            i = (this.pxi = new XboxGamepadItem_1.XboxGamepadItem, this.pxi.CreateByResourceIdAsync(
                "UiItem_HandleSetXBox", this.GetItem(10))),
            s = (this.vxi = new PsGamepadItem_1.PsGamepadItem, this.vxi.CreateByResourceIdAsync(
                "UiItem_HandleSetPs", this.GetItem(10))),
            n = (this.m2n = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(7)), this.Ocf =
                new KeySettingPanelResetButton_1.KeySettingPanelResetButton, this.Ocf.CreateByActorAsync(this
                    .GetButton(9)
                    .GetOwner())),
            r = this.Hcf();
        await Promise.all([t, e, i, s, n, r])
    }
    async Hcf() {
        var t = [],
            e = (this.Bcf = new TabComponent_1.TabComponent(this.GetItem(17), this.Fcf, this.Ncf, void 0), this
                .jcf());
        t.push(this.Bcf.RefreshTabItemAsync(e)), await Promise.all(t)
    }
    Vcf(t) {
        var e = KeySettingDefine_1.menuKeySettingExclusiveTypeList[t];
        e !== this.kcf && (this.kcf = e, this.qcf = t, this.Refresh(this.oxi), Log_1.Log.CheckDebug()) && Log_1
            .Log.Debug("Menu", 95, "[KeySetting] 切换独占类型页签", ["index", t])
    }
    jcf() {
        var t = [];
        for (const s of KeySettingDefine_1.menuKeySettingExclusiveTypeList) {
            var e, i = ConfigManager_1.ConfigManager.MenuBaseConfig.GetExclusiveTypeConfigById(s);
            i && (e = new CommonTabItemBase_1.CommonTabItemData, i = new CommonTabData_1.CommonTabData(i
                    .IconSpritePath, new CommonTabTitleData_1.CommonTabTitleData(i.Name)), e.Data = i, t
                .push(e))
        }
        return t
    }
    $cf(t) {
        t ? (this.Bcf.GetTabItemMap()
            .forEach(t => {
                t.SetForceSwitch(0, !1)
            }), this.Bcf.SelectToggleByIndex(this.qcf, !0, !0)) : (this.Bcf.ResetSelectIndex(), this.Bcf
            .GetTabItemMap()
            .forEach(t => {
                t.SetForceSwitch(2, !1)
            }))
    }
    oWf() {
        let t = void 0;
        return ModelManager_1.ModelManager.BattleUiModel?.MotorcycleData?.IsDriving && (t = 2),
            KeySettingDefine_1.menuKeySettingExclusiveTypeList.indexOf(t ?? 0)
    }
    Wcf(t) {
        for (const s of keySettingRowDataControllerTypeList)
            for (const n of KeySettingDefine_1.menuKeySettingExclusiveTypeList) {
                var e = this.Gcf(s, n, 0),
                    i = this.Gcf(s, n, 1);
                this.Qcf(e, i, t, s, n)
            }
    }
    OnStart() {
        var t = ConfigManager_1.ConfigManager.MenuBaseConfig.GetAllKeyTypeConfig();
        t && (this.Lkn.clear(), this.wd1.clear(), this.Gxi(), this.Wcf(t), this.Rka(), this.Fxi(), this.Ore(),
            t = this.oWf(), this.Bcf.SelectToggleByIndex(t, !0))
    }
    OnBeforeDestroy() {
        this.kre(), this.Vxi(), this.m2n?.Clear(), this.m2n = void 0, this.axi = void 0, this.hxi = void 0, this
            .cxi = void 0, this.mxi = void 0, this.pxi = void 0, this.vxi = void 0, this.GamepadItem = void 0,
            this.Mxi = void 0
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnDeviceLangChange, this.TZa)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnDeviceLangChange, this.TZa)
    }
    Akn(e, i) {
        var s = [];
        for (const r of e.ConnectedKeySettingIdList) {
            let t = void 0;
            var n = KeySettingById_1.configKeySettingById.GetConfig(r);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 95, "[KeySetting] 设置连锁键位 连锁Id", [
                "KeySettingRowData", e.GetKeySettingConfig()
                ?.Id
            ], ["Id", r]), (t = n && n.OnlyWorkNotShow ? this.Ad1(r) : this.Ukn(r)) ? (t.SetKey(i, this
                .oxi), s.push(t)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 95,
                "[KeySetting] 设置连锁键位 连锁Id 找不到数据", ["KeySettingRowData", e.GetKeySettingConfig()
                    ?.Id
                ], ["Id", r])
        }
        return s
    }
    Dkn(t, e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 95, "[KeySetting] 设置连锁键位", [
            "KeySettingRowData", t.GetKeySettingConfig()
            ?.Id
        ], ["KeyNameList", e], ["连锁列表", t.ConnectedKeySettingIdList]);
        var t = this.Akn(t, e),
            i = this.bxi();
        for (const s of t) i?.RefreshRow(s)
    }
    Gxi() {
        this.Cxi.set(1, {
            DeviceType: 1,
            NameTextId: "Text_KeyBoard_Text"
        }), this.Cxi.set(2, {
            DeviceType: 2,
            NameTextId: "Text_Handle_Text"
        })
    }
    Gcf(t, e, i) {
        let s = this.xcf[t],
            n = (s || (s = [], this.xcf[t] = s), s[e]),
            r = (n || (n = [], s[e] = n), n[i]);
        return r || (r = [], n[i] = r), r
    }
    Qcf(e, i, t, s, n) {
        e.length = 0, i.length = 0;
        var r = ConfigManager_1.ConfigManager.MenuBaseConfig;
        for (const _ of t) {
            var o = _.TypeId,
                h = r.GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(o, s, n) ?? [],
                o = r.GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(o, 0, n) ?? [],
                h = h.concat(o);
            if (!(h.length <= 0)) {
                let t = !1;
                for (const l of h)
                    if (!l.OnlyWorkNotShow) {
                        t = !0;
                        break
                    } t && ((o = new KeySettingRowData_1.KeySettingRowData)
                    .InitializeKeyType(_), e.push(o)), h.sort((t, e) => t.SortId === e.SortId ? t.Id - e
                    .Id : t.SortId - e.SortId);
                for (const g of h) {
                    var a = new KeySettingRowData_1.KeySettingRowData;
                    a.InitializeKeySetting(g), (g.OnlyWorkNotShow ? (i.push(a), this.wd1) : (e.push(a), this
                            .Lkn))
                        .set(g.Id, a)
                }
            }
        }
    }
    Rka() {
        var t = Info_1.Info.IsPs5Platform() || Info_1.Info.IsXboxPlatform(),
            e = Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInGamepad(),
            e = (this.GetButton(0)
                ?.RootUIComp.SetUIActive(!t && !e), this.GetButton(1)
                ?.RootUIComp.SetUIActive(!t && !e), InputKeyUtils_1.InputKeyUtils.GetLastGamepadEnum()),
            e = Info_1.Info.IsInGamepad() && Info_1.Info.CheckIsBackBoneGamepad(e),
            t = t || e;
        this.GetItem(12)
            ?.SetUIActive(!t)
    }
    Refresh(t) {
        this.oxi = t;
        var e = this.Hxi(t);
        this.jxi(e), this.Wxi(t, this.kcf), this.Kxi(t), this.Kcf(t)
    }
    jxi(t) {
        this.gxi = t;
        var t = this.Cxi.get(t);
        t && (t = t.NameTextId, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t), 1 === this.gxi ? (this
            .GetButton(0)
            ?.SetSelfInteractive(!1), this.GetButton(1)
            ?.SetSelfInteractive(!0)) : (this.GetButton(0)
            ?.SetSelfInteractive(!0), this.GetButton(1)
            ?.SetSelfInteractive(!1)))
    }
    Pn1(t, e) {
        this.axi?.Refresh(this.Gcf(1, e, 0), t), this.axi?.SetActive(!0), this.hxi?.SetActive(!1), this.GetItem(
                4)
            ?.SetUIActive(!0), this.GetItem(3)
            ?.SetUIActive(!1), this.cGu(t)
    }
    xn1(t, e) {
        this.hxi?.Refresh(this.Gcf(2, e, 0), t), this.hxi?.SetActive(!0), this.axi?.SetActive(!1), this.GetItem(
                4)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!0), this.cGu(t)
    }
    cGu(t) {
        var e;
        1 === t ? (this.GetButton(9)
            ?.RootUIComp.SetUIActive(!0), this.GetButton(15)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(16)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(13)
            ?.SetUIActive(!1)) : 2 === t && (t = Info_1.Info.IsHomeConsolePlatform(), e = InputKeyUtils_1
            .InputKeyUtils.GetLastGamepadEnum(), e = Info_1.Info.CheckIsBackBoneGamepad(e), t = t || e, this
            .GetButton(9)
            ?.RootUIComp.SetUIActive(!t), this.GetButton(15)
            ?.RootUIComp.SetUIActive(!t), this.GetButton(16)
            ?.RootUIComp.SetUIActive(t), this.GetItem(13)
            ?.SetUIActive(t))
    }
    Wxi(t, e) {
        switch (t) {
            case 1:
                this.Pn1(t, e);
                break;
            case 2:
                this.xn1(t, e)
        }
    }
    Kxi(t) {
        (2 === t ? (t = InputKeyUtils_1.InputKeyUtils.GetLastGamepadEnum(), Info_1.Info.CheckIsPsGamepad(t) ? (
            this.GamepadItem = this.vxi, this.vxi?.SetActive(!0), this.pxi) : (this.GamepadItem = this
            .pxi, this.pxi?.SetActive(!0), this.vxi)) : (this.GamepadItem = void 0, this.vxi?.SetActive(!1),
            this.pxi))
        ?.SetActive(!1)
    }
    Kcf(t) {
        1 === t ? this.Ocf?.SetConfirmText("PlayerController_ResetButton") : 2 === t && this.Ocf
            ?.SetConfirmText("PlayerController_ResetButton_Controller")
    }
    Hxi(t) {
        switch (t) {
            case 1:
                return 1;
            case 2:
                return 2
        }
        return 0
    }
    Sxi(t) {
        return 1 === t ? 1 : 2
    }
    Bxi(t, e, i) {
        if (!(e.length <= 0))
            for (const s of t)
                if (s !== i && s.HasKey(e, this.oxi)) return s
    }
    Rxi() {
        this.axi?.StopScroll(), this.hxi?.StopScroll(), this.$cf(!1), this.GetButton(9)
            ?.RootUIComp.SetUIActive(!1), this.dxi = TimerSystem_1.GameplayTimerSystem.Next(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]当等待键盘输入改键时26"),
                    this.GamepadItem?.SetAllKeyDisable(), this.Mxi = void 0, this.Vxi(), this.qxi(!0), this
                    .Fxi("EditKey_Text")
            }), this.Bcf.GetTabItemMap()
            .forEach(t => {
                t.SetForceSwitch(2, !1)
            })
    }
    Lxi() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]当输入改键结束时"), this.qxi(!1), this
            .Vxi(), this.Fxi(), this.bxi()
            ?.SelectKeySettingRow(void 0), UiLayer_1.UiLayer.SetShowMaskLayer("KeySettingMask", !1), this.$cf(!
                0), this.cGu(this.oxi)
    }
    xxi(t) {
        this.fxi.push(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]记录要设置的按键", [
            "EditKeyNameList", this.fxi
        ])
    }
    qxi(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]设置是否允许输入", ["isWait", t]),
            this.wxi(), ModelManager_1.ModelManager.MenuModel.IsWaitForKeyInput = t, InputDistributeController_1
            .InputDistributeController.RefreshInputTag(), UiLayer_1.UiLayer.SetShowMaskLayer("KeySettingMask",
                t)
    }
    wxi() {
        this.fxi.length = 0
    }
    Vxi() {
        this.dxi && TimerSystem_1.GameplayTimerSystem.Has(this.dxi) && (TimerSystem_1.GameplayTimerSystem
            .Remove(this.dxi), this.dxi = void 0)
    }
    Fxi(t) {
        StringUtils_1.StringUtils.IsEmpty(t) ? (this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!0), this.m2n.StopCurrentSequence()) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(8), t), this.GetItem(7)
            ?.SetUIActive(!0), this.GetItem(11)
            ?.SetUIActive(!1), this.m2n.PlayLevelSequenceByName("Start"))
    }
    Ukn(t) {
        return this.Lkn.get(t)
    }
    Ad1(t) {
        return this.wd1.get(t)
    }
    bxi() {
        switch (this.oxi) {
            case 1:
                return this.axi;
            case 2:
                return this.hxi
        }
    }
    GetGuideItemByKeySettingId(t, e) {
        var i = this.bxi(),
            t = this.Ukn(t);
        if (i && t) return i.GetRowByData(t, e)
            ?.GetRootItem()
    }
}
exports.PcAndGamepadKeySettingPanel = PcAndGamepadKeySettingPanel;
//# sourceMappingURL=PcAndGamepadKeySettingPanel.js.map
