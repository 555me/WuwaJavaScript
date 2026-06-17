"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KeySettingViewModel = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    KeySettingById_1 = require("../../../Core/Define/ConfigQuery/KeySettingById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    InputSettingsController_1 = require("../../InputSettings/InputSettingsController"),
    InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    GenericPromptController_1 = require("../GenericPrompt/GenericPromptController"),
    KeySettingRowData_1 = require("../Menu/KeySettingsView/KeySettingRowData"),
    MenuController_1 = require("../Menu/MenuController"),
    RouletteController_1 = require("../Roulette/RouletteController");
class KeySettingViewModel {
    static get IsEditing() {
        return this.P_d
    }
    static get InputControllerType() {
        return this.rEa
    }
    static set InputControllerType(t) {
        this.rEa = t
    }
    static get CurrentDeviceType() {
        switch (this.InputControllerType) {
            case 1:
                return 1;
            case 2:
                return 2
        }
        return 0
    }
    static OnViewStart() {
        this.Ore(), Info_1.Info.IsInKeyBoard() ? this.InputControllerType = 1 : Info_1.Info.IsInGamepad() && (this
            .InputControllerType = 2)
    }
    static InitData(t = 0) {
        var e = ConfigManager_1.ConfigManager.MenuBaseConfig.GetAllKeyTypeConfig();
        e && (this.Lkn.clear(), this.wd1.clear(), this.Nxi(e, t), this.Oxi(e, t))
    }
    static GetKeySettingDataList() {
        return 1 === this.InputControllerType ? this.lxi : 2 === this.InputControllerType ? this.bAn : []
    }
    static OnViewDestroy() {
        this.ht()
    }
    static ResetSettings() {
        for (const t of this.lxi) t.ResetKey(1);
        for (const e of this.Mpm) e.ResetKey(1);
        for (const i of this.bAn) i.ResetKey(2);
        for (const n of this.Epm) n.ResetKey(2)
    }
    static ExternalFinishEditKey() {
        this.Lxi()
    }
    static WaitKeySetting(t, e) {
        this.cxi = t, this.SelectKey(t), this.NYu(t, e);
        var e = t.OpenViewType;
        if (0 !== e) {
            switch (e) {
                case 1:
                    RouletteController_1.RouletteController.OpenAssemblyView(1);
                    break;
                case 2:
                    MenuController_1.MenuController.OpenChangeLockView()
            }
            this.Lxi()
        } else t.IsLock ? (GenericPromptController_1.GenericPromptController.ShowPromptByCode("KeyLock"), this
            .Lxi()) : 2 === (this.cxi = t)
            .BothActionName.length ? (e = {
                InputControllerType: this.InputControllerType,
                KeySettingRowData: t,
                OnConfirmCallback: this.Dxi
            }, UiManager_1.UiManager.OpenView("ChangeActionTipsView", e), this.Lxi()) : this.Rxi()
    }
    static SelectKey(t) {
        this.VYu(t)
    }
    static HoverKey(t) {
        this.jYu(t)
    }
    static UnHoverKey(t) {
        this.HYu(t)
    }
    static AddOnWaitKeySettingDelegate(t) {
        this.$Yu.includes(t) || this.$Yu.push(t)
    }
    static RemoveOnWaitKeySettingDelegate(t) {
        t = this.$Yu.indexOf(t); - 1 !== t && this.$Yu.splice(t, 1)
    }
    static AddOnKeyChangeDelegate(t) {
        this.WYu.includes(t) || this.WYu.push(t)
    }
    static RemoveOnKeyChangeDelegate(t) {
        t = this.WYu.indexOf(t); - 1 !== t && this.WYu.splice(t, 1)
    }
    static AddOnKeySelectedDelegate(t) {
        this.QYu.includes(t) || this.QYu.push(t)
    }
    static RemoveOnKeySelectedDelegate(t) {
        t = this.QYu.indexOf(t); - 1 !== t && this.QYu.splice(t, 1)
    }
    static AddOnBeforeBeginEditKeyDelegate(t) {
        this.KYu.includes(t) || this.KYu.push(t)
    }
    static RemoveOnBeforeBeginEditKeyDelegate(t) {
        t = this.KYu.indexOf(t); - 1 !== t && this.KYu.splice(t, 1)
    }
    static AddOnBeginEditKeyDelegate(t) {
        this.XYu.includes(t) || this.XYu.push(t)
    }
    static RemoveOnBeginEditKeyDelegate(t) {
        t = this.XYu.indexOf(t); - 1 !== t && this.XYu.splice(t, 1)
    }
    static AddOnFinishEditKeyDelegate(t) {
        this.YYu.includes(t) || this.YYu.push(t)
    }
    static RemoveOnFinishEditKeyDelegate(t) {
        t = this.YYu.indexOf(t); - 1 !== t && this.YYu.splice(t, 1)
    }
    static AddOnKeyHoverDelegate(t) {
        this.zYu.includes(t) || this.zYu.push(t)
    }
    static RemoveOnKeyHoverDelegate(t) {
        t = this.zYu.indexOf(t); - 1 !== t && this.zYu.splice(t, 1)
    }
    static AddOnKeyUnHoverDelegate(t) {
        this.JYu.includes(t) || this.JYu.push(t)
    }
    static RemoveOnKeyUnHoverDelegate(t) {
        t = this.JYu.indexOf(t); - 1 !== t && this.JYu.splice(t, 1)
    }
    static NYu(e, i) {
        this.$Yu.forEach(t => {
            t(e, i)
        })
    }
    static ZYu(e, i) {
        this.WYu.forEach(t => {
            t(e, i)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonKeySettingKeyChange, e, i)
    }
    static VYu(e) {
        this.QYu.forEach(t => {
            t(e)
        })
    }
    static ezu() {
        this.KYu.forEach(t => {
            t()
        })
    }
    static tzu() {
        this.XYu.forEach(t => {
            t()
        })
    }
    static izu() {
        this.YYu.forEach(t => {
            t()
        })
    }
    static jYu(e) {
        this.zYu.forEach(t => {
            t(e)
        })
    }
    static HYu(e) {
        this.JYu.forEach(t => {
            t(e)
        })
    }
    static Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt)
    }
    static kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt)
    }
    static ht() {
        this.$Yu.length = 0, this.WYu.length = 0, this.QYu.length = 0, this.KYu.length = 0, this.XYu.length = 0,
            this.YYu.length = 0, this.zYu.length = 0, this.JYu.length = 0, this.cxi = void 0, this.fxi.length = 0,
            this.bAn.length = 0, this.lxi.length = 0, this.Lkn.clear(), this.wd1.clear(), this.InputControllerType =
            0, this.Vxi(), this.kre()
    }
    static Nxi(t, e) {
        this.lxi.length = 0;
        var i = ConfigManager_1.ConfigManager.MenuBaseConfig;
        for (const r of t) {
            var n = r.TypeId,
                a = i.GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(n, 1, e) ?? [],
                n = i.GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(n, 0, e) ?? [],
                a = a.concat(n);
            if (!(a.length <= 0)) {
                n = new KeySettingRowData_1.KeySettingRowData;
                n.InitializeKeyType(r), 3 === e && (n.HelpBtnCallBack = ModelManager_1.ModelManager.RhythmShipModel
                    .OpenKeyHelpView), this.lxi.push(n), a.sort((t, e) => t.SortId === e.SortId ? t.Id - e.Id :
                    t.SortId - e.SortId);
                for (const o of a) {
                    var s = new KeySettingRowData_1.KeySettingRowData;
                    s.InitializeKeySetting(o), (o.OnlyWorkNotShow ? this.wd1 : (this.lxi.push(s), this.Lkn))
                        .set(o.Id, s)
                }
            }
        }
    }
    static Oxi(t, e) {
        this.bAn.length = 0;
        var i = ConfigManager_1.ConfigManager.MenuBaseConfig;
        for (const r of t) {
            var n = r.TypeId,
                a = i.GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(n, 2, e) ?? [],
                n = i.GetExclusiveKeySettingConfigByTypeIdAndInputControllerType(n, 0, e) ?? [],
                a = a.concat(n);
            if (!(a.length <= 0)) {
                n = new KeySettingRowData_1.KeySettingRowData;
                n.InitializeKeyType(r), 3 === e && (n.HelpBtnCallBack = ModelManager_1.ModelManager.RhythmShipModel
                    .OpenKeyHelpView), this.bAn.push(n), a.sort((t, e) => t.SortId === e.SortId ? t.Id - e.Id :
                    t.SortId - e.SortId);
                for (const o of a) {
                    var s = new KeySettingRowData_1.KeySettingRowData;
                    s.InitializeKeySetting(o), (o.OnlyWorkNotShow ? this.wd1 : (this.bAn.push(s), this.Lkn))
                        .set(o.Id, s)
                }
            }
        }
    }
    static xxi(t) {
        this.fxi.push(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]记录要设置的按键", [
            "EditKeyNameList", this.fxi
        ])
    }
    static wxi() {
        this.fxi.length = 0
    }
    static Rxi() {
        this.ezu(), this.dxi = TimerSystem_1.GameplayTimerSystem.Next(() => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]当等待键盘输入改键时25"), this
                .Vxi(), this.qxi(!0), this.tzu(), this.P_d = !0
        })
    }
    static Lxi() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]当输入改键结束时"), this.qxi(!1), this
            .Vxi(), this.SelectKey(void 0), UiLayer_1.UiLayer.SetShowMaskLayer("KeySettingMask", !1), this.izu(),
            this.P_d = !1
    }
    static qxi(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[KeySetting]设置是否允许输入", ["isWait", t]), this
            .wxi(), ModelManager_1.ModelManager.MenuModel.IsWaitForKeyInput = t, InputDistributeController_1
            .InputDistributeController.RefreshInputTag(), UiLayer_1.UiLayer.SetShowMaskLayer("KeySettingMask", t)
    }
    static Vxi() {
        this.dxi && TimerSystem_1.TimerSystem.Has(this.dxi) && (TimerSystem_1.TimerSystem.Remove(this.dxi), this
            .dxi = void 0)
    }
    static Bxi(t, e, i) {
        if (!(e.length <= 0))
            for (const n of t)
                if (n !== i && n.HasKey(e, this.InputControllerType)) return n
    }
    static Akn(t, e) {
        var i = [];
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 95, "[KeySetting]设置关联按键", ["id", t
            .GetKeySettingConfig()
            ?.Id
        ]);
        for (const a of t.ConnectedKeySettingIdList) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 95, "[KeySetting]设置关联按键-Connected Id", ["id",
                a
            ]);
            let t = void 0;
            var n = KeySettingById_1.configKeySettingById.GetConfig(a);
            (t = (n && n.OnlyWorkNotShow ? this.wd1 : this.Lkn)
                .get(a)) ? (t.SetKey(e, this.InputControllerType), i.push(t)) : Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("InputSettings", 95, "[KeySetting]设置关联按键-Connected Id拿不到", ["id", a])
        }
        return i
    }
    static Dkn(t, e) {
        for (const i of this.Akn(t, e)) this.ZYu(i, this.InputControllerType)
    }
}
exports.KeySettingViewModel = KeySettingViewModel, (_a = KeySettingViewModel)
    .$Yu = [], KeySettingViewModel.WYu = [], KeySettingViewModel.QYu = [], KeySettingViewModel.KYu = [],
    KeySettingViewModel.XYu = [], KeySettingViewModel.YYu = [], KeySettingViewModel.zYu = [], KeySettingViewModel
    .JYu = [], KeySettingViewModel.cxi = void 0, KeySettingViewModel.fxi = [], KeySettingViewModel.bAn = [],
    KeySettingViewModel.Epm = [], KeySettingViewModel.lxi = [], KeySettingViewModel.Mpm = [], KeySettingViewModel.Lkn =
    new Map, KeySettingViewModel.wd1 = new Map, KeySettingViewModel.rEa = 0, KeySettingViewModel.P_d = !1,
    KeySettingViewModel.dxi = void 0, KeySettingViewModel.rAt = (e, i) => {
        if (!UiManager_1.UiManager.IsViewOpen("RepeatKeyTipsView") && ModelManager_1.ModelManager.MenuModel
            .IsWaitForKeyInput) {
            var i = i.KeyName.toString(),
                n = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings
                    .放弃改键);
            if (n && n.HasKey(i)) _a.Lxi();
            else if (_a.cxi)
                if (_a.cxi.IsLock) GenericPromptController_1.GenericPromptController.ShowPromptByCode("KeyLock"), _a
                    .Lxi();
                else if (e) _a.xxi(i);
            else {
                if (1 < _a.fxi.length) {
                    if (!_a.cxi.CanCombination) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10,
                            "[KeySetting]改键失败，原因：该输入在配置上不允许修改成组合键", ["ActionOrAxisName", _a.cxi
                            .GetActionOrAxisName()]), GenericPromptController_1.GenericPromptController
                        .ShowPromptByCode("ErrorKey"), void _a.wxi();
                    if (!_a.cxi.IsAllowCombinationKey(_a.fxi[0], _a.fxi[1])) return Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("InputSettings", 10, "[KeySetting]改键失败，原因：尝试修改为组合输入，但不在允许设置的组合按键范围配置里内", [
                            "ActionOrAxisName", _a.cxi.GetActionOrAxisName()
                        ], ["MainKey", _a.fxi[0]], ["SecondKey", _a.fxi[1]]), GenericPromptController_1
                        .GenericPromptController.ShowPromptByCode("ErrorKey"), void _a.wxi()
                } else {
                    if (!_a.cxi.IsAllowKey(_a.fxi[0])) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings",
                            10, "[KeySetting]改键失败，原因：不在允许设置的组合按键范围配置里内", ["ActionOrAxisName", _a.cxi
                                .GetActionOrAxisName()
                            ], ["this.EditKeyNameList[0]", _a.fxi[0]]), GenericPromptController_1
                        .GenericPromptController.ShowPromptByCode("ErrorKey"), void _a.wxi();
                    if (!MenuController_1.MenuController.IsInputControllerTypeIncludeKey(_a.InputControllerType, _a.fxi[
                            0])) return GenericPromptController_1.GenericPromptController.ShowPromptByCode("ErrorKey"),
                        void _a.wxi()
                }
                let t = _a.bAn;
                (InputSettings_1.InputSettings.IsKeyboardKey(i) || InputSettings_1.InputSettings.IsMouseButton(i)) && (
                    t = _a.lxi);
                const r = _a.Bxi(t, _a.fxi, _a.cxi);
                if (r && r.IsCheckSameKey) {
                    const o = [_a.fxi[0]];
                    n = _a.fxi[1], e = (n && o.push(n), {
                        InputControllerType: _a.InputControllerType,
                        CurrentKeySettingRowData: _a.cxi,
                        RepeatKeySettingRowData: r,
                        OnCloseCallback: t => {
                            var e, i, n, a, s;
                            t ? (_a.Lxi(), t = _a.cxi.GetCurrentKeyName(_a.InputControllerType), r
                                .IsActionOrAxis || _a.cxi.IsActionOrAxis || r.GetActionOrAxisName() !==
                                _a.cxi.GetActionOrAxisName() || r.IsCombination(_a
                                .InputControllerType) || _a.cxi.IsCombination(_a.InputControllerType) ?
                                (r.SetKey(t, _a.InputControllerType), _a.cxi.SetKey(o, _a
                                    .InputControllerType)) : (e = _a.cxi.GetAxisKeyScaleMap(), i = o[0],
                                    n = t[0], a = e.get(i), (s = e.get(n)) && e.set(i, s), a && e.set(n,
                                        a), _a.cxi.SetAxisBindingKeys(e, _a.cxi.BindingType)), _a.ZYu(_a
                                    .cxi, _a.InputControllerType), _a.ZYu(r, _a.InputControllerType), _a
                                .Dkn(_a.cxi, o), _a.Dkn(r, t), InputSettingsController_1
                                .InputSettingsController.InputSettingUpdateRequest(!1), InputSettings_1
                                .InputSettings.SaveKeyMappings()) : _a.qxi(!0)
                        }
                    });
                    _a.qxi(!1), void UiManager_1.UiManager.OpenView("RepeatKeyTipsView", e)
                } else 0 < _a.fxi.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 95,
                        "[KeySetting]设置关联按键2322"), _a.cxi.SetKey(_a.fxi, _a.InputControllerType), _a.ZYu(_a.cxi, _a
                        .InputControllerType), _a.Dkn(_a.cxi, _a.fxi), InputSettingsController_1
                    .InputSettingsController.InputSettingUpdateRequest(!1), InputSettings_1.InputSettings
                    .SaveKeyMappings(), _a.Lxi())
            } else _a.Lxi()
        }
    }, KeySettingViewModel.Dxi = t => {
        _a.cxi && t && (_a.cxi.ChangeBothAction(_a.InputControllerType), _a.ZYu(_a.cxi, _a.InputControllerType),
            InputSettingsController_1.InputSettingsController.InputSettingUpdateRequest(!1), InputSettings_1
            .InputSettings.SaveKeyMappings()), _a.Lxi()
    };
//# sourceMappingURL=KeySettingViewModel.js.map
