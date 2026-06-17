"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillButtonUiMotorcycleGamepadData = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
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
    axisToActionKey = new Map([
        ["Gamepad_LeftTriggerAxis", "Gamepad_LeftTrigger"],
        ["Gamepad_RightTriggerAxis", "Gamepad_RightTrigger"]
    ]),
    actionNameToButtonTypeMap = new Map([
        [InputMappingsDefine_1.actionMappings.载具漂移, 1],
        [InputMappingsDefine_1.actionMappings.载具氮气, 5],
        [InputMappingsDefine_1.actionMappings.载具子弹跳, 6],
        [InputMappingsDefine_1.actionMappings.载具辅助机攻击, 4],
        [InputMappingsDefine_1.actionMappings.载具探索工具, 7],
        [InputMappingsDefine_1.actionMappings.载具退场技和下车, 8],
        [InputMappingsDefine_1.actionMappings.通用交互, 104],
        [InputMappingsDefine_1.actionMappings.载具视角切换, 101]
    ]),
    axisNameToButtonTypeMap = new Map([
        [InputMappingsDefine_1.axisMappings.MotorMoveForward, [201, 202]]
    ]),
    initActionNames = [InputMappingsDefine_1.actionMappings.载具漂移, InputMappingsDefine_1.actionMappings.载具氮气,
        InputMappingsDefine_1.actionMappings.载具子弹跳, InputMappingsDefine_1.actionMappings.载具探索工具, InputMappingsDefine_1
        .actionMappings.载具退场技和下车, InputMappingsDefine_1.actionMappings.通用交互, InputMappingsDefine_1.actionMappings.载具视角切换
    ],
    initAxisNames = [InputMappingsDefine_1.axisMappings.MotorMoveForward],
    mainSecondButtonTypeSet = new Set([1, 5, 6, 8, 7, 104, 101, 201, 202]),
    subButtonTypeSet = new Set([1, 5, 6, 8, 7, 104, 101, 201, 202]),
    musicActionNames = [InputMappingsDefine_1.actionMappings.载具音乐上一首, InputMappingsDefine_1.actionMappings.载具音乐下一首,
        InputMappingsDefine_1.actionMappings.载具音乐播放暂停
    ];
class SkillButtonUiMotorcycleGamepadData extends SkillButtonUiGamepadDataBase_1.SkillButtonUiGamepadDataBase {
    constructor() {
        super(...arguments), this.Byo = [], this.AllowChangeKeyReasonSet = new Set, this._oh = new Set, this
            .qyo = new Map, this.Gyo = new Map, this.Xhf = new Map, this.jyo = !1, this.IsShowCombineButton = !
            1, this.Qyo = !1, this.Xyo = !1, this.ShootEnable = !1, this.CurStateTagId = 0, this
            .StateButtonTypeList = void 0, this.Iqa = new Map, this.MusicSubKeyList = []
    }
    Init() {
        this.GamepadDataType = 1, this.jyo = !1, this.$yo(), this.Yyo(), this.SwitchInteractData.Init(1,
                InputMappingsDefine_1.actionMappings.载具探索工具), this.RefreshBaseConfigByUserSetting(), this
            .RefreshSwitchInteractOpen(!0), this.RefreshButtonData()
    }
    Clear() {
        this.ControlCameraByMoveAxis = !1, this.ClearInputAxis()
    }
    $yo() {
        for (var [t] of actionNameToButtonTypeMap) this.Byo.push(t)
    }
    GetAllActionNameList() {
        return this.Byo
    }
    GetAllAxisNameList() {
        return initAxisNames
    }
    Yyo() {
        this.NoneIcon = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconXboxNoneIcon")
    }
    RefreshBaseConfigByUserSetting() {
        this.CombineButtonKey = "Gamepad_LeftShoulder";
        let t = 0;
        for (const _ of mainKeys) this.ButtonKeyList[t] = _, t++;
        for (const u of dPadKeys) this.ButtonKeyList[t] = u, t++;
        for (const f of subKeys) f !== this.CombineButtonKey && (this.ButtonKeyList[t] = f, t++);
        this.ButtonKeyList[t] = "Gamepad_RightThumbstick", this.qyo.clear();
        for (const M of initActionNames) {
            var e = InputSettingsManager_1.InputSettingsManager.GetActionBinding(M);
            if (e) {
                var i = [];
                e.GetKeyNameList(i);
                for (const g of i) this.ButtonKeyList.includes(g) && this.qyo.set(g, M)
            }
        }
        this.Gyo.clear();
        for (const l of initActionNames) {
            var s = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(l);
            if (s) {
                var n, a, o = new Map;
                s.GetKeyMap(o);
                for ([n, a] of o) n === this.CombineButtonKey && this.ButtonKeyList.includes(a) && this.Gyo.set(
                    a, l)
            }
        }
        this.Xhf.clear();
        for (const m of initAxisNames) {
            var h = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(m);
            if (h)
                for (let t = 0; t < 2; t++) {
                    var r, p = h.GetGamepadKeyByIndex(t);
                    p && (r = axisToActionKey.get(p.KeyName) ?? p.KeyName) && this.ButtonKeyList.includes(r) &&
                        this.Xhf.set(r, {
                            AxisName: m,
                            KeyName: r,
                            Scale: p.Scale
                        })
                }
        }
        this.Oah(), this.Zef(), this.eIo(), this.KWa()
    }
    Oah() {
        this.RouletteKey = void 0, this.RouletteMainKey = void 0, this.RouletteSecondKey = void 0;
        var t = InputMappingsDefine_1.actionMappings.幻象探索选择界面,
            e = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t)
            ?.GetGamepadKeyNameListReadonly();
        if (e?.length && "Gamepad_Invalid" !== e[0]) this.RouletteKey = e[0];
        else {
            e = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(t);
            if (e?.HasGamepadCombinationAction()) {
                var i, s, t = new Map;
                e.GetGamepadKeyNameMap(t);
                for ([i, s] of t) return this.RouletteMainKey = i, void(this.RouletteSecondKey = s)
            }
        }
    }
    Zef() {
        this.MusicSubKeyList.length = 0;
        for (const n of musicActionNames) {
            var t = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(n);
            if (t) {
                var e, i, s = new Map;
                t.GetKeyMap(s);
                for ([e, i] of s) e === this.CombineButtonKey && (this.MusicSubKeyList.push(i), this
                    .ButtonKeyList.includes(i)) && this.Gyo.set(i, n)
            }
        }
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
            DPAD_KEY_NUM + t, !0)
    }
    KWa() {
        for (const t of this.MainSkillCombineButtonTypeList)
            if (0 !== t) return void(this.IsShowCombineButton = !0);
        for (const e of this.SubSkillCombineButtonTypeList)
            if (0 !== e) return void(this.IsShowCombineButton = !0);
        this.IsShowCombineButton = !1
    }
    oIo(t, e) {
        let i = void 0;
        t = this.ButtonKeyList[t];
        if (i = (e ? this.Gyo : this.qyo)
            .get(t)) return actionNameToButtonTypeMap.get(i) || 0;
        if (!e) {
            e = this.Xhf.get(t);
            if (e) {
                t = axisNameToButtonTypeMap.get(e.AxisName);
                if (t) return 1 === e.Scale ? t[0] : t[1]
            }
        }
        return 0
    }
    RefreshSwitchInteractOpen(t = !1) {
        this.SwitchInteractData.RefreshSwitchInteractOpen(t)
    }
    RefreshButtonData() {
        this.rIo();
        var t = this.CurButtonTypeList;
        if (this.CurButtonTypeList = this.LastButtonTypeList, this.LastButtonTypeList = t, this
            .CurButtonTypeList.length = 0, this.jyo) {
            for (let t = 0; t < MAIN_HALF_NUM; t++) {
                var e = this.$Wa(this.MainSkillCombineButtonTypeList, t);
                0 !== this.MainSkillCombineButtonTypeList[t] ? this.CurButtonTypeList.push(e) : this
                    .CurButtonTypeList.push(this.$Wa(this.MainSkillButtonTypeList, t))
            }
            for (let t = 0; t < MAIN_HALF_NUM; t++) this.CurButtonTypeList.push(this.$Wa(this
                .MainSkillCombineButtonTypeList, t, !0));
            for (let t = 0; t < DPAD_KEY_NUM; t++) {
                var i = this.$Wa(this.DpadSkillCombineButtonTypeList, t);
                0 !== this.DpadSkillCombineButtonTypeList[t] ? this.CurButtonTypeList.push(i) : this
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
            for (let t = 0; t < SUB_KEY_NUM; t++) this.aIo(this.SubSkillButtonTypeList[t]);
            this.CurButtonTypeList.push(void 0)
        }
        this.ShootEnable && -1 !== (t = this.CurButtonTypeList.indexOf(1)) && (this.CurButtonTypeList[t] = 4),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[Motorcycle]RefreshGamepadButton", ["",
                this.CurButtonTypeList
            ]);
        var s = this.CurButtonTypeList.length;
        for (let t = 0; t < s; t++)
            if (this.CurButtonTypeList[t] !== this.LastButtonTypeList[t]) return !0;
        return !1
    }
    $Wa(t, e, i = !1) {
        t = t[e];
        return (101 === t || this.nIo(t)) && this.sIo(t, i) ? t : 0
    }
    sIo(t, e = !1) {
        return !(0 !== this.CurStateTagId && this.StateButtonTypeList && !this.StateButtonTypeList.includes(
            t) || e && !mainSecondButtonTypeSet.has(t))
    }
    nIo(t) {
        var e, i;
        return !!t && ((i = (e = ModelManager_1.ModelManager.SkillButtonUiModel)
                .GetSkillButtonDataByButton(t)) ? i.IsVisible() : e.GetBehaviorButtonDataByButton(t)
            ?.IsVisible())
    }
    aIo(t) {
        0 !== this.CurStateTagId ? this.sIo(t) ? this.CurButtonTypeList.push(t) : this.CurButtonTypeList.push(
                void 0) : subButtonTypeSet.has(t) ? this.CurButtonTypeList.push(t) : this.CurButtonTypeList
            .push(void 0)
    }
    rIo() {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (t?.Valid) {
            var e = t.Entity.CheckGetComponent(221),
                t = (this.ShootEnable = e.HasTag(-1785184580), this.CurStateTagId = 0, this
                    .StateButtonTypeList = void 0, ModelManager_1.ModelManager.SkillButtonUiModel
                    ?.CurSkillButtonIndexData?.ButtonIndexConfig?.GamepadButtonTypeMap);
            if (t)
                for (var [i, s] of t)
                    if (e.HasTag(i)) return this.CurStateTagId = i, void(this.StateButtonTypeList = s.ArrayInt)
        }
    }
    GetButtonTypeByActionName(t) {
        return actionNameToButtonTypeMap.get(t) ?? 0
    }
    GetButtonTypeByAxisName(t, e) {
        t = axisNameToButtonTypeMap.get(t);
        return t ? 0 < e ? t[0] : t[1] : 0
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
        1 === t && (this.RefreshButtonData(), this.RefreshInteractBehaviorData())
    }
    RefreshInteractBehaviorData() {
        var t = this.GetBehaviorButtonDataByButtonType(104),
            e = UiManager_1.UiManager.IsViewOpen("InteractionHintView");
        t.SetEnable(e), this.SwitchInteractData.SetInteractExist(e, 0)
    }
    OnActionKeyChanged(t) {
        if (t === InputMappingsDefine_1.actionMappings.幻象探索选择界面) this.Oah(), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.BattleUiRouletteKeyChanged);
        else if (!(0 < this.AllowChangeKeyReasonSet.size)) return 0 < this._oh.size ? this.Qyo ? void 0 : void(
            initActionNames.includes(t) && (this.Qyo = !0)) : void(this.Xyo || initActionNames.includes(
            t) && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "在未知情况下触发了改键"))
    }
    AddChangeKeyReason(t) {
        this._oh.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "添加手柄改键原因", [
            "EGamepadChangeKeyReason", t
        ])
    }
    RemoveChangeKeyReason(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "移除手柄改键原因", ["EGamepadChangeKeyReason", t]),
            this._oh.delete(t), 0 === this._oh.size && (this.Qyo && (this.Qyo = !1, this
                .RefreshBaseConfigByUserSetting()), this.RefreshButtonData(), Info_1.Info.IsInGamepad()) &&
            ModelManager_1.ModelManager.SkillButtonUiModel?.GetCurSkillButtonEntityData()
            ?.RefreshSkillButtonData(3)
    }
    AddAllowChangeKeyReason(t) {
        this.AllowChangeKeyReasonSet.add(t)
    }
    RemoveAllowChangeKeyReason(t) {
        this.AllowChangeKeyReasonSet.delete(t)
    }
    CacheInputAxis(t, e) {
        this.Iqa.set(t, e)
    }
    GetInputAxis(t) {
        return this.Iqa.get(t) ?? 0
    }
    ClearInputAxis() {
        this.Iqa.clear()
    }
}
exports.SkillButtonUiMotorcycleGamepadData = SkillButtonUiMotorcycleGamepadData;
//# sourceMappingURL=SkillButtonUiMotorcycleGamepadData.js.map
