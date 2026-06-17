"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillButtonUiGamepadData = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    SkillButtonUiGamepadDataBase_1 = require("./SkillButtonUiGamepadDataBase"),
    mainKeys = ["Gamepad_FaceButton_Top", "Gamepad_FaceButton_Left", "Gamepad_FaceButton_Bottom",
        "Gamepad_FaceButton_Right"
    ],
    MAIN_HALF_NUM = 4,
    dPadKeys = ["Gamepad_DPad_Up", "Gamepad_DPad_Left", "Gamepad_DPad_Down", "Gamepad_DPad_Right"],
    DPAD_KEY_NUM = 4,
    subKeys = ["Gamepad_LeftTrigger", "Gamepad_RightTrigger", "Gamepad_LeftShoulder", "Gamepad_RightShoulder"],
    SUB_KEY_NUM = 3,
    actionNameToButtonTypeMap = new Map([
        [InputMappingsDefine_1.actionMappings.跳跃, 1],
        [InputMappingsDefine_1.actionMappings.攀爬, 2],
        [InputMappingsDefine_1.actionMappings.攻击, 4],
        [InputMappingsDefine_1.actionMappings.闪避, 5],
        [InputMappingsDefine_1.actionMappings.技能1, 6],
        [InputMappingsDefine_1.actionMappings.幻象1, 7],
        [InputMappingsDefine_1.actionMappings.大招, 8],
        [InputMappingsDefine_1.actionMappings.幻象2, 9],
        [InputMappingsDefine_1.actionMappings.瞄准, 101],
        [InputMappingsDefine_1.actionMappings.通用交互, 104],
        [InputMappingsDefine_1.actionMappings.任务追踪, 105]
    ]),
    initActionNames = [InputMappingsDefine_1.actionMappings.跳跃, InputMappingsDefine_1.actionMappings.攻击,
        InputMappingsDefine_1.actionMappings.闪避, InputMappingsDefine_1.actionMappings.技能1, InputMappingsDefine_1
        .actionMappings.幻象1, InputMappingsDefine_1.actionMappings.大招, InputMappingsDefine_1.actionMappings.幻象2,
        InputMappingsDefine_1.actionMappings.瞄准, InputMappingsDefine_1.actionMappings.通用交互
    ],
    mainSecondButtonTypeSet = new Set([1, 2, 4, 5, 6, 8, 7, 9, 101, 104]),
    subButtonTypeSet = new Set([1, 2, 4, 6, 8, 7, 9, 11, 101, 104]),
    phantomRoleButtonTypeSet = new Set([101, 104]);
class SkillButtonUiGamepadData extends SkillButtonUiGamepadDataBase_1.SkillButtonUiGamepadDataBase {
    constructor() {
        super(...arguments), this.Byo = [], this.AllowChangeKeyReasonSet = new Set, this._oh = new Set, this
            .qyo = new Map, this.Gyo = new Map, this.Nyo = 1, this.Oyo = void 0, this.Fyo = void 0, this.Vyo =
            void 0, this.Hyo = void 0, this.vjd = void 0, this.jyo = !1, this.IsShowCombineButton = !1, this
            .VRn = !1, this.Wyo = !1, this.Qyo = !1, this.Xyo = !1, this.Climbing = !1, this.CurStateTagId = 0,
            this.StateButtonTypeList = void 0, this.IsPhantomRole = !1, this.PhantomRoleButtonTypeList = void 0,
            this.Iqa = new Map
    }
    Init() {
        this.GamepadDataType = 0, this.jyo = !1, this.$yo(), this.Yyo(), this.SwitchInteractData.Init(0,
                InputMappingsDefine_1.actionMappings.幻象1), this.RefreshBaseConfigByUserSetting(), ModelManager_1
            .ModelManager.SceneTeamModel.GetCurrentEntity?.Valid && (this.mHs(), this.vEa(), this
                .ChangeSkillOnAimStateChange()), this.RefreshSwitchInteractOpen(!0), this.RefreshButtonData()
    }
    Clear() {
        this.ControlCameraByMoveAxis = !1, this.ClearInputAxis()
    }
    $yo() {
        this.Byo.length = 0;
        for (var [t] of actionNameToButtonTypeMap) this.Byo.push(t);
        this.Byo.push(InputMappingsDefine_1.actionMappings.手柄主攻击), this.Byo.push(InputMappingsDefine_1
            .actionMappings.手柄副攻击)
    }
    GetAllActionNameList() {
        return this.Byo
    }
    Yyo() {
        this.NoneIcon = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconXboxNoneIcon")
    }
    RefreshBaseConfigByUserSetting() {
        this.CombineButtonKey = "Gamepad_LeftShoulder";
        let t = 0;
        for (const o of mainKeys) this.ButtonKeyList[t] = o, t++;
        for (const r of dPadKeys) this.ButtonKeyList[t] = r, t++;
        for (const _ of subKeys) _ !== this.CombineButtonKey && ("Gamepad_RightTrigger" === _ && (this.Nyo = t -
            MAIN_HALF_NUM - DPAD_KEY_NUM), this.ButtonKeyList[t] = _, t++);
        this.ButtonKeyList[t] = "Gamepad_RightThumbstick", this.Oyo = void 0, this.Fyo = void 0, this.Vyo =
            void 0, this.Hyo = void 0, this.qyo.clear();
        for (const f of initActionNames) {
            var i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(f);
            if (i) {
                var e = [];
                if (i.GetKeyNameList(e), e) {
                    for (const u of e) this.ButtonKeyList.includes(u) && (this.qyo.set(u, f),
                        "Gamepad_RightTrigger" === u) && (this.Oyo = f, this.Fyo = e.concat(), this.Fyo
                        .splice(this.Fyo.indexOf(u), 1), this.Fyo.push("Gamepad_RightThumbstick"));
                    f === InputMappingsDefine_1.actionMappings.攻击 && (this.Vyo = e.concat(), this.Hyo = this.Vyo
                        .concat(), this.Hyo.push("Gamepad_RightTrigger"))
                }
            }
        }
        var s;
        this.Oyo === InputMappingsDefine_1.actionMappings.攻击 ? (s = [], InputSettingsManager_1
            .InputSettingsManager.GetActionBinding(InputMappingsDefine_1.actionMappings.攀爬)
            ?.GetKeyNameList(s), this.vjd = s) : this.vjd = void 0, this.Gyo.clear();
        for (const g of initActionNames) {
            var n = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(g);
            if (n) {
                var a, h, p = new Map;
                n.GetKeyMap(p);
                for ([a, h] of p) a === this.CombineButtonKey && this.ButtonKeyList.includes(h) && this.Gyo.set(
                    h, g)
            }
        }
        this.Zyo(), this.Oah(), this.eIo(), this.KWa()
    }
    Oah() {
        this.RouletteKey = void 0, this.RouletteMainKey = void 0, this.RouletteSecondKey = void 0;
        var t = InputMappingsDefine_1.actionMappings.幻象探索选择界面,
            i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t)
            ?.GetGamepadKeyNameListReadonly();
        if (i?.length && "Gamepad_Invalid" !== i[0]) this.RouletteKey = i[0];
        else {
            i = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(t);
            if (i?.HasGamepadCombinationAction()) {
                var e, s, t = new Map;
                i.GetGamepadKeyNameMap(t);
                for ([e, s] of t) return this.RouletteMainKey = e, void(this.RouletteSecondKey = s)
            }
        }
    }
    Zyo() {
        var t = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1
                .actionMappings.手柄主攻击),
            i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1
                .actionMappings.攻击),
            e = [],
            s = [];
        if (t?.GetGamepadKeyNameList(e), i?.GetGamepadKeyNameList(s), !this.tIo(e, s)) {
            let t = [];
            (t = t.concat(s)) ? InputSettingsManager_1.InputSettingsManager.SetActionKeys(InputMappingsDefine_1
                .actionMappings.手柄主攻击, t): InputSettingsManager_1.InputSettingsManager.SetActionKeys(
                InputMappingsDefine_1.actionMappings.手柄主攻击, [])
        }
        var n = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(
                InputMappingsDefine_1.actionMappings.手柄主攻击),
            a = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(
                InputMappingsDefine_1.actionMappings.攻击),
            t = new Map,
            i = new Map;
        if (n?.GetGamepadKeyNameMap(t), a?.GetGamepadKeyNameMap(i), !this.iIo(t, i)) {
            if (t)
                for (var [h, p] of t) {
                    var o = n.CurrentBindingType;
                    InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(
                        InputMappingsDefine_1.actionMappings.手柄主攻击, h, p, o)
                }
            if (i)
                for (var [r, _] of i) {
                    var f = a.CurrentBindingType;
                    InputSettingsManager_1.InputSettingsManager.AddCombinationActionKeyMap(InputMappingsDefine_1
                        .actionMappings.手柄主攻击, r, _, f)
                }
        }
    }
    tIo(i, e) {
        if (i !== e) {
            if (!i || !e) return !1;
            if (i.length !== e.length) return !1;
            for (let t = 0; t < i.length; t++)
                if (i[t] !== e[t]) return !1
        }
        return !0
    }
    iIo(t, i) {
        if (t !== i) {
            if (!t || !i) return !1;
            if (t.size !== i.size) return !1;
            for (var [e, s] of t)
                if (i.get(e) !== s) return !1
        }
        return !0
    }
    eIo() {
        this.MainSkillButtonTypeList.length = MAIN_HALF_NUM;
        for (let t = 0; t < MAIN_HALF_NUM; t++) this.MainSkillButtonTypeList[t] = this.oIo(t, !1), this
            .MainSkillCombineButtonTypeList[t] = this.oIo(t, !0);
        this.DpadSkillButtonTypeList.length = DPAD_KEY_NUM, this.DpadSkillCombineButtonTypeList.length =
            DPAD_KEY_NUM;
        for (let t = 0; t < DPAD_KEY_NUM; t++) this.DpadSkillButtonTypeList[t] = this.oIo(MAIN_HALF_NUM + t, !
            1), this.DpadSkillCombineButtonTypeList[t] = this.oIo(MAIN_HALF_NUM + t, !0);
        this.SubSkillButtonTypeList.length = SUB_KEY_NUM;
        for (let t = 0; t < SUB_KEY_NUM; t++) this.SubSkillButtonTypeList[t] = this.oIo(MAIN_HALF_NUM +
            DPAD_KEY_NUM + t, !1), this.SubSkillCombineButtonTypeList[t] = this.oIo(MAIN_HALF_NUM +
            DPAD_KEY_NUM + t, !0);
        this.SubAimSkillButtonTypeList.length = SUB_KEY_NUM + 1;
        for (let t = 0; t < SUB_KEY_NUM; t++) this.SubAimSkillButtonTypeList[t] = this.SubSkillButtonTypeList[
        t];
        this.SubAimSkillButtonTypeList[this.Nyo] = 11, this.SubAimSkillButtonTypeList[SUB_KEY_NUM] = this
            .SubSkillButtonTypeList[this.Nyo]
    }
    KWa() {
        for (const t of this.MainSkillCombineButtonTypeList)
            if (0 !== t) return void(this.IsShowCombineButton = !0);
        for (const i of this.SubSkillCombineButtonTypeList)
            if (0 !== i) return void(this.IsShowCombineButton = !0);
        this.IsShowCombineButton = !1
    }
    oIo(t, i) {
        let e = void 0;
        t = this.ButtonKeyList[t];
        return (e = (i ? this.Gyo : this.qyo)
            .get(t)) && actionNameToButtonTypeMap.get(e) || 0
    }
    RefreshSwitchInteractOpen(t = !1) {
        this.SwitchInteractData.RefreshSwitchInteractOpen(t)
    }
    RefreshButtonData() {
        if (this.rIo(), this.CurButtonTypeList.length = 0, this.jyo) {
            for (let t = 0; t < MAIN_HALF_NUM; t++) {
                var i = this.$Wa(this.MainSkillCombineButtonTypeList, t);
                0 !== this.MainSkillCombineButtonTypeList[t] ? this.CurButtonTypeList.push(i) : this
                    .CurButtonTypeList.push(this.$Wa(this.MainSkillButtonTypeList, t))
            }
            for (let t = 0; t < MAIN_HALF_NUM; t++) this.CurButtonTypeList.push(this.$Wa(this
                .MainSkillCombineButtonTypeList, t, !0));
            for (let t = 0; t < DPAD_KEY_NUM; t++) {
                var e = this.$Wa(this.DpadSkillCombineButtonTypeList, t);
                0 !== this.DpadSkillCombineButtonTypeList[t] ? this.CurButtonTypeList.push(e) : this
                    .CurButtonTypeList.push(this.$Wa(this.DpadSkillButtonTypeList, t))
            }
            for (let t = 0; t < SUB_KEY_NUM; t++) this.aIo(this.SubSkillCombineButtonTypeList[t])
        } else {
            for (let t = 0; t < MAIN_HALF_NUM; t++) this.CurButtonTypeList.push(this.$Wa(this
                .MainSkillButtonTypeList, t));
            for (let t = 0; t < MAIN_HALF_NUM; t++) this.CurButtonTypeList.push(this.$Wa(this
                .MainSkillCombineButtonTypeList, t, !0));
            for (let t = 0; t < DPAD_KEY_NUM; t++) this.CurButtonTypeList.push(this.$Wa(this
                .DpadSkillButtonTypeList, t));
            if (this.Wyo)
                for (let t = 0; t < SUB_KEY_NUM + 1; t++) this.jyo && 11 === this.SubAimSkillButtonTypeList[
                    t] || this.aIo(this.SubAimSkillButtonTypeList[t]);
            else {
                for (let t = 0; t < SUB_KEY_NUM; t++) this.aIo(this.SubSkillButtonTypeList[t]);
                this.CurButtonTypeList.push(void 0)
            }
        }
        var t;
        return this.Climbing && -1 !== (t = this.CurButtonTypeList.indexOf(4)) && (this.CurButtonTypeList[t] =
                2), ModelManager_1.ModelManager.SkillButtonUiModel.GetButtonTypeList()
            .includes(12) && 0 <= (t = this.CurButtonTypeList.indexOf(101)) && (this.CurButtonTypeList[t] = 12),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "RefreshGamepadButton", ["", this
                .CurButtonTypeList
            ]), !0
    }
    $Wa(t, i, e = !1) {
        t = t[i];
        return (101 === t || this.nIo(t)) && this.sIo(t, e) ? t : 0
    }
    sIo(t, i = !1) {
        return this.IsPhantomRole ? !(!phantomRoleButtonTypeSet.has(t) && !this.PhantomRoleButtonTypeList
            ?.includes(t)) : !(0 !== this.CurStateTagId && this.StateButtonTypeList && !this
            .StateButtonTypeList.includes(t) || i && !mainSecondButtonTypeSet.has(t))
    }
    nIo(t) {
        var i, e;
        return !!t && ((e = (i = ModelManager_1.ModelManager.SkillButtonUiModel)
                .GetSkillButtonDataByButton(t)) ? e.IsVisible() : i.GetBehaviorButtonDataByButton(t)
            ?.IsVisible())
    }
    aIo(t) {
        this.IsPhantomRole || 0 !== this.CurStateTagId ? this.sIo(t) ? this.CurButtonTypeList.push(t) : this
            .CurButtonTypeList.push(void 0) : subButtonTypeSet.has(t) ? this.CurButtonTypeList.push(t) : this
            .CurButtonTypeList.push(void 0)
    }
    rIo() {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (t?.Valid) {
            var i = t.Entity.CheckGetComponent(221),
                t = (this.Climbing = i.HasTag(504239013), this.CurStateTagId = 0, this.StateButtonTypeList =
                    void 0, ModelManager_1.ModelManager.SkillButtonUiModel?.CurSkillButtonIndexData
                    ?.ButtonIndexConfig?.GamepadButtonTypeMap);
            if (t)
                for (var [e, s] of t)
                    if (i.HasTag(e)) return this.CurStateTagId = e, void(this.StateButtonTypeList = s.ArrayInt)
        }
    }
    GetButtonTypeByActionName(t) {
        return actionNameToButtonTypeMap.get(t) ?? 0
    }
    IsAim() {
        return 1 === this.GetBehaviorButtonDataByButtonType(101)
            ?.State || this.VRn
    }
    SetIsPressCombineButton(t) {
        this.jyo !== t && (this.jyo = t, this.RefreshButtonData())
    }
    GetIsPressCombineButton() {
        return this.jyo
    }
    GetBehaviorButtonDataByButtonType(t) {
        return ModelManager_1.ModelManager.SkillButtonUiModel.GetBehaviorButtonDataByButton(t)
    }
    RefreshSkillButtonData(t) {
        1 === t && (this.mHs(), this.vEa(), this.ChangeSkillOnAimStateChange(), this.RefreshButtonData(), this
            .RefreshInteractBehaviorData())
    }
    mHs() {
        this.IsPhantomRole = !1;
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        t?.Valid && (t = t.Entity.GetComponent(0)) && (t = t.GetRoleConfig(), this.IsPhantomRole = 2 === t
            .RoleType, this.IsPhantomRole) && (t = ModelManager_1.ModelManager.SkillButtonUiModel, this
            .PhantomRoleButtonTypeList = t?.GetCurSkillButtonEntityData()
            ?.SkillButtonIndexConfig?.DesktopButtonTypeList)
    }
    RefreshAimState() {
        return this.vEa(), !!this.ChangeSkillOnAimStateChange() && (this.RefreshButtonData(), !0)
    }
    vEa() {
        var t = ModelManager_1.ModelManager.BattleUiModel.FormationData.GetFollowerAiming();
        return this.VRn !== t && (this.VRn = t, !0)
    }
    ChangeSkillOnAimStateChange() {
        return this.IsAim() !== this.Wyo && (this.lIo(), !0)
    }
    lIo() {
        if (!this.Xyo) {
            this.Xyo = !0, this.Wyo = !this.Wyo;
            var t = Global_1.Global.CharacterController;
            if (this.Wyo)
                if (this.Oyo === InputMappingsDefine_1.actionMappings.攻击)
                    if (this.Hyo) {
                        t.SetActionEnable(InputMappingsDefine_1.actionMappings.攻击, !1);
                        for (const i of this.Hyo) t.SetCustomAction(i, InputMappingsDefine_1.actionMappings.攻击);
                        if (t.SetCustomAction("Gamepad_RightThumbstick", InputMappingsDefine_1.actionMappings
                                .攻击), t.SetActionEnable(InputMappingsDefine_1.actionMappings.攀爬, !1), this.vjd)
                            for (const e of this.vjd) "Gamepad_RightTrigger" !== e && t.SetCustomAction(e,
                                InputMappingsDefine_1.actionMappings.攀爬);
                        t.SetCustomAction("Gamepad_RightThumbstick", InputMappingsDefine_1.actionMappings.攀爬)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "攻击输入没有绑定任何按键，瞄准时使RT键生效");
            else {
                if (this.Oyo) {
                    t.SetActionEnable(this.Oyo, !1);
                    for (const s of this.Fyo) t.SetCustomAction(s, this.Oyo)
                } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "手柄RT没有绑定任何输入，瞄准时不需要更换原有按键绑定");
                if (this.Hyo) {
                    t.SetActionEnable(InputMappingsDefine_1.actionMappings.攻击, !1);
                    for (const n of this.Hyo) t.SetCustomAction(n, InputMappingsDefine_1.actionMappings.攻击)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "攻击输入没有绑定任何按键，瞄准时使RT键生效")
            } else if (this.Oyo === InputMappingsDefine_1.actionMappings.攻击) {
                t.SetActionEnable(InputMappingsDefine_1.actionMappings.攀爬, !0), t.SetActionEnable(
                    InputMappingsDefine_1.actionMappings.攻击, !0);
                for (const a of this.Hyo) t.ResetAllCustomAction(a);
                if (this.vjd)
                    for (const h of this.vjd) "Gamepad_RightTrigger" !== h && t.ResetAllCustomAction(h);
                t.ResetAllCustomAction("Gamepad_RightThumbstick")
            } else {
                if (this.Oyo) {
                    t.SetActionEnable(this.Oyo, !0);
                    for (const p of this.Fyo) t.ResetAllCustomAction(p)
                }
                t.SetActionEnable(InputMappingsDefine_1.actionMappings.攻击, !0);
                for (const o of this.Hyo) t.ResetAllCustomAction(o)
            }
            this.Xyo = !1
        }
    }
    RefreshInteractBehaviorData() {
        var t, i = this.GetBehaviorButtonDataByButtonType(104);
        i && (t = UiManager_1.UiManager.IsViewOpen("InteractionHintView"), i.SetEnable(t), this
            .SwitchInteractData.SetInteractExist(t, 0))
    }
    OnActionKeyChanged(t) {
        if (t === InputMappingsDefine_1.actionMappings.幻象探索选择界面) this.Oah(), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.BattleUiRouletteKeyChanged);
        else if (!(0 < this.AllowChangeKeyReasonSet.size)) return 0 < this._oh.size ? this.Qyo ? void 0 : void(
            initActionNames.includes(t) && (this.Qyo = !0)) : void(this.Xyo || initActionNames.includes(
            t) && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "在未知情况下触发了改键"))
    }
    AddChangeKeyReason(t) {
        0 === this._oh.size && this.Wyo && this.lIo(), this._oh.add(t), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Battle", 17, "添加手柄改键原因", ["EGamepadChangeKeyReason", t])
    }
    RemoveChangeKeyReason(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "移除手柄改键原因", ["EGamepadChangeKeyReason", t]),
            this._oh.delete(t), 0 === this._oh.size && (this.Qyo && (this.Qyo = !1, this
                    .RefreshBaseConfigByUserSetting()), this.IsAim() !== this.Wyo && this.lIo(), this
                .RefreshButtonData(), Info_1.Info.IsInGamepad()) && ModelManager_1.ModelManager
            .SkillButtonUiModel?.GetCurSkillButtonEntityData()
            ?.RefreshSkillButtonData(3)
    }
    AddAllowChangeKeyReason(t) {
        this.AllowChangeKeyReasonSet.add(t)
    }
    RemoveAllowChangeKeyReason(t) {
        this.AllowChangeKeyReasonSet.delete(t)
    }
    CacheInputAxis(t, i) {
        this.Iqa.set(t, i)
    }
    GetInputAxis(t) {
        return this.Iqa.get(t) ?? 0
    }
    ClearInputAxis() {
        this.Iqa.clear()
    }
}
exports.SkillButtonUiGamepadData = SkillButtonUiGamepadData;
//# sourceMappingURL=SkillButtonUiGamepadData.js.map
