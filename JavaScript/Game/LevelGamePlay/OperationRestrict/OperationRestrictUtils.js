"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OperationRestrictUtils = void 0;
const Log_1 = require("../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
InputEnums_1 = require("../../Input/InputEnums");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
FormationDataController_1 = require("../../Module/Abilities/FormationDataController");
ExploreSkillFlagDefine_1 = require("../../Module/Functional/ExploreSkillFlag/ExploreSkillFlagDefine");
InputManager_1 = require("../../Ui/Input/InputManager");
InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine");
UiManager_1 = require("../../Ui/UiManager");
LevelEventLockInputState_1 = require("../LevelEventLockInputState");
LevelEventLockMaskModule_1 = require("../LevelEventLockMaskModule");
InputTagModifyUtils_1 = require("./InputTagModifyUtils");
class OperationRestrictUtils
{
    static SetOperationRestrictByOption(t)
    {
        switch (t.Type)
        {
            case IAction_1.EPlayerOperationType.DisableAll:
                this.SetOperationRestrictByDisableOption(t);
                break;
            case IAction_1.EPlayerOperationType.EnableAll:
                this.SetOperationRestrictEnableAll();
                break;
            case IAction_1.EPlayerOperationType.DisableModule:
                this.SetOperationRestrictByDisableSectionalOption(t)
        }
    }
    static SetOperationRestrictEnableAll()
    {
        this.SetInputUnlock();
        this.ClearInputLimitView();
        this.SetBattleUiEnableAll(!1);
        this.SetInputBlockRestrict(!1);
        this.SetMoveEnableAll();
        this.SetInteractEnable(!1);
        this.SetSkillEnableAll(), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        ModelManager_1.ModelManager.LevelGamePlayModel.LevelRestrictOperationBlockAll = !1;
        ControllerHolder_1.ControllerHolder.PhoneMsgController.IsPhoneMsgTipEnable = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips)
    }
    static SetOperationRestrictByDisableOption(t)
    {
        this.SetInputDisableAll();
        this.ClearInputLimitView();
        t.DisplayMode === IAction_1.EDisplayModeInPlayerOp.HideUi ? this.SetBattleUiDisableAll(!0) : this.SetBattleUiEnableAll(!1), UiManager_1.UiManager.IsViewShow("BattleView") ? this.SetInputBlockRestrict(!0) : this.SetInputBlockRestrict(!1);
        this.SetMoveDisableAll();
        this.SetInteractDisable(!0);
        this.SetSkillDisableAll(), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        ModelManager_1.ModelManager.LevelGamePlayModel.LevelRestrictOperationBlockAll = !0;
        ControllerHolder_1.ControllerHolder.PhoneMsgController.IsPhoneMsgTipEnable = !1
    }
    static SetOperationRestrictByDisableSectionalOption(t)
    {
        this.SetInputEnableAll();
        this.SetBattleUiEnableAll(!1);
        this.ClearInputLimitView();
        this.SetBattleUiRestrictByUiOption(t.UiOption);
        this.SetInputBlockRestrict(!1);
        this.SetMoveRestrictByMoveOption(t.MoveOption);
        this.SetCameraRestrictByCameraOption(t.CameraOption);
        this.SetInteractRestrictByInteractOption(t.SceneInteractionOption);
        this.SetSkillRestrictBySkillOption(t.SkillOption), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        ModelManager_1.ModelManager.LevelGamePlayModel.LevelRestrictOperationBlockAll = !1
    }
    static SetInputUnlock()
    {
        LevelEventLockInputState_1.LevelEventLockInputState.Unlock()
    }
    static SetInputLimitView(t, e)
    {
        var i = LevelEventLockInputState_1.LevelEventLockInputState.InputLimitView.indexOf(t);
        n = -1 !== i;
        e ? n || LevelEventLockInputState_1.LevelEventLockInputState.InputLimitView.push(t) : n && LevelEventLockInputState_1.LevelEventLockInputState.InputLimitView.splice(i, 1)
    }
    static ClearInputLimitView()
    {
        LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc = !1;
        LevelEventLockInputState_1.LevelEventLockInputState.InputLimitView = []
    }
    static SetInputEnableAll()
    {
        var t = [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag, InputDistributeDefine_1.inputDistributeTagDefine.InteractionRootTag];
        LevelEventLockInputState_1.LevelEventLockInputState.RealLockInput ? LevelEventLockInputState_1.LevelEventLockInputState.InputTagNames = t : LevelEventLockInputState_1.LevelEventLockInputState.Lock(t)
    }
    static SetInputDisableAll()
    {
        LevelEventLockInputState_1.LevelEventLockInputState.RealLockInput ? LevelEventLockInputState_1.LevelEventLockInputState.InputTagNames = [] : LevelEventLockInputState_1.LevelEventLockInputState.Lock([])
    }
    static SetInputRestrictByTag(t, e)
    {
        LevelEventLockInputState_1.LevelEventLockInputState.RealLockInput || LevelEventLockInputState_1.LevelEventLockInputState.Lock([InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag, InputDistributeDefine_1.inputDistributeTagDefine.InteractionRootTag]), InputTagModifyUtils_1.InputTagModifyUtils.SetEnableInputTag(LevelEventLockInputState_1.LevelEventLockInputState.InputTagNames, t, e)
    }
    static GetInputEnableByTag(t)
    {
        return !LevelEventLockInputState_1.LevelEventLockInputState.RealLockInput || InputTagModifyUtils_1.InputTagModifyUtils.GetIsInputTagEnable(LevelEventLockInputState_1.LevelEventLockInputState.InputTagNames, t, !1)
    }
    static SetExploreSkillInputRestrict(t)
    {
        ModelManager_1.ModelManager.BattleInputModel.SetInputEnable(InputEnums_1.EInputAction.幻象1, !t, 0)
    }
    static SetBattleUiEnableAll(t)
    {
        if (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(1, 1), t)
        {
            this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag, !0);
            LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc = !1;
            for (const i of InputManager_1.InputManager.GetAllViewHotKeyHandle())
            {
                var e = i.ViewName;
                e && this.SetInputLimitView(e, !1)
            }
        }
    }
    static SetBattleUiDisableAll(t)
    {
        if (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(1, void 0, 1), t)
        {
            this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag, !1);
            LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc = !0;
            for (const i of InputManager_1.InputManager.GetAllViewHotKeyHandle())
            {
                var e = i.ViewName;
                e && this.SetInputLimitView(e, !0)
            }
        }
    }
    static SetBattleUiRestrictByUiOption(t)
    {
        t?.Type === IAction_1.EUiOperationType.Disable ? this.SetBattleUiRestrictByDisableUiOption(t) : t?.Type === IAction_1.EUiOperationType.EnableSectionalUi ? this.SetBattleUiRestrictByEnableSectionalUiOption(t) : this.SetBattleUiRestrictByEnableUiOption(t)
    }
    static SetBattleUiRestrictByEnableUiOption(t)
    {
        if (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(1; this.sYc, !0, !0, 1), LevelEventLockInputState_1.LevelEventLockInputState.RealLockInput)
        {
            this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag, !0);
            LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc = !1;
            for (const i of InputManager_1.InputManager.GetAllViewHotKeyHandle())
            {
                var e = i.ViewName;
                e && this.SetInputLimitView(e, !1)
            }
        }
    }
    static SetBattleUiRestrictByDisableUiOption(t)
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(1; this.sYc, !1, !0, 1);
        this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag, !1);
        LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc = !0;
        for (const i of InputManager_1.InputManager.GetAllViewHotKeyHandle())
        {
            var e = i.ViewName;
            e && this.SetInputLimitView(e, !0)
        }
    }
    static SetBattleUiRestrictByEnableSectionalUiOption(t)
    {
        var e = new Set;
        i = new Set;
        if (t.ShowEsc ? e.add(1) : (i.add(1); LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc = !0); t.ShowMiniMap ? e.add(4) : (i.add(4); this.SetInputLimitView("WorldMapView", !0)), (t.ShowQuestTrack ? (e.add(5), e) : (i.add(5), i)).add(17), (t.ShowScreenEffect ? e : i).add(24), (t.ShowPositionOfficial ? e : i).add(26); t.ShowSystem) e.add(3), e.add(2), e.add(6);
        else
        {
            i.add(3), i.add(2), i.add(6);
            for (const a of InputManager_1.InputManager.GetAllViewHotKeyHandle())
            {
                var n = a.ViewName;
                n && "WorldMapView" !== n && this.SetInputLimitView(n, !0)
            }
        }
        if (t.ShowOther)
            for (const l of this.sYc) i.has(l) || e.has(l) || e.add(l);
        else if (!1 === t.ShowOther)
        {
            for (const o of this.sYc) i.has(o) || e.has(o) || i.add(o);
            i.add(27)
        }
        else
        {
            (t.ShowRoleFormation ? (e.add(7), e) : (i.add(7), i)).add(8), (t.ShowRoleStatus ? e : i).add(11), (t.ShowBossStatus ? e : i).add(13), (t.ShowMonsterHpBar ? (e.add(14), e) : (i.add(14), i)).add(15), (t.ShowDamageText ? e : i).add(16), (t.ShowGuideLayer ? e : i).add(27);
            for (const s of this.sYc) i.has(s) || e.has(s) || i.add(s)
        }
        if (t.AlwaysShowUiSections)
            for (const r of t.AlwaysShowUiSections) r === IAction_1.EUiElement.Guide && (i.delete(27), e.add(27));
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(1, Array.from(i), !1, !0, 1), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(1, Array.from(e), !0, !0, 1)
    }
    static SetBattleUiRestrictByUiChildType(t, e)
    {
        e?.length && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(1, e, !1, !0, 1), t?.length && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(1, t, !0, !0, 1)
    }
    static get sYc()
    {
        if (!this.aYc)
        {
            this.aYc = [];
            for (let t = 0; t < 46; t++) 12 !== t && 18 !== t && 19 !== t && 9 !== t && 10 !== t && 39 !== t && 40 !== t && 20 !== t && 21 !== t && this.aYc.push(t)
        }
        return this.aYc
    }
    static SetInputBlockRestrict(t)
    {
        LevelEventLockMaskModule_1.LevelEventLockMaskModule.SetLockMask(t)
    }
    static SetMoveRestrictByMoveOption(t)
    {
        t?.Type === IAction_1.EMoveOperationType.Disable ? this.SetMoveRestrictByDisableMoveOption(t) : this.SetMoveEnableAll()
    }
    static SetMoveEnableAll()
    {
        ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(!0, !0, !0, !0);
        this.hYc(477750727, !1);
        this.hYc(-63548288, !1);
        this.hYc(229513169, !1)
    }
    static SetMoveDisableAll()
    {
        ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(!1, !1, !1, !1)
    }
    static SetSwitchTeamRoleRestrict(t)
    {
        this.YSy(-1697149502, t)
    }
    static SetMoveRestrictByDisableMoveOption(t)
    {
        this.hYc(477750727, !!t.ForbidSprint);
        this.hYc(-63548288, !!t.ForceWalk);
        this.hYc(229513169, !(t.ForceWalk || !t.ForceJog)), ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(t.Forward, t.Back, t.Left, t.Right)
    }
    static hYc(t, e)
    {
        this.YSy(t, e)
    }
    static YSy(t, e)
    {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        FormationDataController_1.FormationDataController.IsPlayerExist(i) ? e ? FormationDataController_1.FormationDataController.HasPlayerTag(i, t, !0) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 40, "[OperationRestrictUtils.SetPlayerRestrictTag] 添加Tag", ["TagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)]), FormationDataController_1.FormationDataController.AddPlayerTag(i, t)) : FormationDataController_1.FormationDataController.HasPlayerTag(i, t, !0) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 40, "[OperationRestrictUtils.SetPlayerRestrictTag] 删除Tag", ["TagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)]), FormationDataController_1.FormationDataController.RemovePlayerTag(i, t)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, "[OperationRestrictUtils.SetPlayerRestrictTag] 找不到当前玩家", ["PlayerId", i], ["TagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)])
    }
    static SetInteractRestrictByInteractOption(t)
    {
        t?.Type === IAction_1.ESceneInteractionOperationType.Disable ? this.SetInteractDisable(!0) : this.SetInteractEnable(!0)
    }
    static SetInteractEnable(t)
    {
        t && this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.InteractionRootTag, !0);
        this.SetBattleUiRestrictByUiChildType([19], void 0)
    }
    static SetInteractDisable(t)
    {
        t && this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.InteractionRootTag, !1);
        this.SetBattleUiRestrictByUiChildType(void 0, [19])
    }
    static SetCameraRestrictByCameraOption(t)
    {
        t?.Type === IAction_1.ECameraOperationType.Disable ? this.SetCameraDisable() : t?.Type === IAction_1.ECameraOperationType.EnableSection ? (this.SetCameraDisable(); this.SetCameraEnableSection(t)) : this.SetCameraEnable()
    }
    static SetCameraEnable()
    {
        this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag, !0)
    }
    static SetCameraDisable()
    {
        this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag, !1)
    }
    static SetCameraEnableSection(t)
    {
        t.EnableRotate && this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraRotationTag, !0), t.EnableZoom && this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraZoomTag, !0)
    }
    static SetSkillRestrictBySkillOption(t)
    {
        t && t?.Type !== IAction_1.ESkillOperationType.Enable ? t?.Type === IAction_1.ESkillOperationType.DisableSection ? this.SetSkillRestrictByDisableSectionalSkillOption(t) : t?.Type === IAction_1.ESkillOperationType.Disable && this.SetSkillRestrictByDisableSkillOption(t) : this.SetSkillEnableAll()
    }
    static SetSkillEnableAll()
    {
        ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(1, !0), ModelManager_1.ModelManager.ExploreModel.MotorcycleHookDetectRestriction.SetDisabled(!1, "SetSkillEnableAll"), ModelManager_1.ModelManager.ExploreModel.MotorcycleHookDetectRestriction.ClearSkillIdRestrictions("SetSkillEnableAll"), ModelManager_1.ModelManager.ExploreSkillFlagModel.EnableAllExploreSkillFlag(), ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(0, !0);
        this.SetSwitchTeamRoleRestrict(!1);
        this.SetBattleUiRestrictByUiChildType(this._vg, void 0), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!0, 0)
    }
    static SetSkillDisableAll()
    {
        this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag, !1), ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(1, !1), ModelManager_1.ModelManager.ExploreModel.MotorcycleHookDetectRestriction.SetDisabled(!0, "SetSkillDisableAll"), ModelManager_1.ModelManager.ExploreSkillFlagModel.DisableAllExploreSkillFlag(), ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(0, !1);
        this.SetBattleUiRestrictByUiChildType(void 0; this._vg), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!1, 0)
    }
    static SetSkillRestrictByDisableSkillOption(t)
    {
        this.SetInputRestrictByTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag, !1), ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(1, !t.DisableSkillWheel), ModelManager_1.ModelManager.ExploreModel.MotorcycleHookDetectRestriction.SetDisabled(!0, "SetSkillDisableAll"), ModelManager_1.ModelManager.ExploreSkillFlagModel.DisableAllExploreSkillFlag(), ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(0, !1);
        t.DisplayMode === IAction_1.EDisplayModeInSkillOp.Hide ? (this.SetBattleUiRestrictByUiChildType(void 0; this._vg), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!1, 0)) : t.DisplayMode === IAction_1.EDisplayModeInSkillOp.Ashen ? (this.SetBattleUiRestrictByUiChildType(this._vg, void 0), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!1, 0)) : void 0 === t.DisplayMode ? (this.SetBattleUiRestrictByUiChildType(this._vg, void 0), ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!0, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, "[OperationRestrictUtils.SetSkillRestrictByDisableSkillOption] 配置出错", ["SkillOption", t])
    }
    static SetSkillRestrictByDisableSectionalSkillOption(t)
    {
        ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(1, !t.DisableSkillWheel);
        var e = t.DisableExploreSkill?.ExploreSkillList;
        i = !!t.DisableExploreSkill?.IsComplementary;
        n = ModelManager_1.ModelManager.ExploreModel.MotorcycleHookDetectRestriction;
        a = "SetSkillRestrictByDisableSectionalSkillOption";
        n.SetDisabled(!1, a);
        for (const r of ExploreSkillFlagDefine_1.levelOperationRestrictExploreSkillTypes)
        {
            const l = !!e?.includes(r);
            o = i ? l : !l;
            n.CanHandleSkillId(r) ? n.SetDisabledBySkillId(r, !o, a) : ModelManager_1.ModelManager.ExploreSkillFlagModel.SetExploreSkillFlagEnable(r, o)
        }
        const l = !!e?.includes(IAction_1.EExploreSkillType.PlaceTemporaryTeleport);
        o = i ? l : !l;
        ModelManager_1.ModelManager.LevelFuncFlagModel.SetFuncFlagEnable(0, o);
        this.SetSwitchTeamRoleRestrict(!!t.DisableSwitchRole);
        var s = new Set;
        t.DisableBattleSkill?.IsDisableCharacterSkill && OperationRestrictUtils.vUf(
        {
            DisableJump: !0,
            DisableShowClimb: !0,
            DisableAttack: !0,
            DisableDodge: !0,
            DisableSkill1: !0,
            DisableUltimateSkill: !0,
            DisableSwitchRole1: !0,
            DisableSwitchRole2: !0,
            DisableSwitchRole3: !0,
            DisableLock: !0,
            DisableAim: !0
        }, s), t.DisableBattleSkill?.IsDisablePhantomSkill && s.add(InputEnums_1.EInputAction.幻象2), t.DisableBattleSkill?.IsDisableCharacterSectionalSkill && OperationRestrictUtils.vUf(t.DisableBattleSkill.IsDisableCharacterSectionalSkill, s), void 0 === t.DisplayMode || t.DisplayMode === IAction_1.EDisplayModeInSkillOp.Disable ? (this.SetBattleUiRestrictByUiChildType(this._vg, void 0), s.size <= 0 ? ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnable(!0, 0) : ModelManager_1.ModelManager.BattleInputModel.SetAllInputEnableWithIgnoreSet(!0, s, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 40, "[OperationRestrictUtils.SetSkillRestrictByDisableSectionalSkillOption] 配置出错", ["SkillOption", t])
    }
    static vUf(t, e)
    {
        for (const i of this.yUf) t[i.OptionKey] && e.add(i.InputAction)
    }
}(exports.OperationRestrictUtils = OperationRestrictUtils)._vg = [9, 10, 39];
OperationRestrictUtils.aYc = void 0;
OperationRestrictUtils.yUf = [
{
    OptionKey: "DisableJump",
    InputAction: InputEnums_1.EInputAction.跳跃
},
{
    OptionKey: "DisableShowClimb",
    InputAction: InputEnums_1.EInputAction.攀爬
},
{
    OptionKey: "DisableAttack",
    InputAction: InputEnums_1.EInputAction.攻击
},
{
    OptionKey: "DisableDodge",
    InputAction: InputEnums_1.EInputAction.闪避
},
{
    OptionKey: "DisableSkill1",
    InputAction: InputEnums_1.EInputAction.技能1
},
{
    OptionKey: "DisableUltimateSkill",
    InputAction: InputEnums_1.EInputAction.大招
},
{
    OptionKey: "DisableExploreInput",
    InputAction: InputEnums_1.EInputAction.幻象1
},
{
    OptionKey: "DisableSwitchRole1",
    InputAction: InputEnums_1.EInputAction.切换角色1
},
{
    OptionKey: "DisableSwitchRole2",
    InputAction: InputEnums_1.EInputAction.切换角色2
},
{
    OptionKey: "DisableSwitchRole3",
    InputAction: InputEnums_1.EInputAction.切换角色3
},
{
    OptionKey: "DisableLock",
    InputAction: InputEnums_1.EInputAction.锁定目标
},
{
    OptionKey: "DisableAim",
    InputAction: InputEnums_1.EInputAction.瞄准
}];
//# sourceMappingURL=OperationRestrictUtils.js.map
