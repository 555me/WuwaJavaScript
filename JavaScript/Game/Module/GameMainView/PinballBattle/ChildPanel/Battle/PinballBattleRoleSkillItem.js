"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBuffItem = exports.PinballBattleRoleSkillItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    KscEnv_1 = require("../../../../../KuroSimpleCombat/KscEnv"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../../Activity/ActivityControllerHolder"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    curChargeType = 70,
    maxChargeType = 71,
    curHpType = 3,
    maxHpType = 2,
    MAX_BUFF_SHOW_COUNT = 4,
    SKILL_CLICK_COOLDOWN = 500,
    chargeBarRange = [.552, .882];
class PinballBattleRoleSkillItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = CommonDefine_1.INVALID_VALUE, this.RAp = void 0, this.rCC = void 0, this
            .OVc = void 0, this.Hea = void 0, this.vJa = void 0, this.gup = void 0, this.oCC = void 0, this
            .N$C = !1, this._ii = void 0, this.Iup = void 0, this.Tup = void 0, this.mup = void 0, this.LAp =
            FNameUtil_1.FNameUtil.GetDynamicFName("percent"), this.OnSkillClickCallback = void 0, this.W2p = 0,
            this.i4p = (e, t) => {
                this.dFe === e && this.RefreshPerformance()
            }, this.GjC = () => {
                var e;
                Time_1.Time.ServerTimeStamp - this.W2p < SKILL_CLICK_COOLDOWN || (this.oCC?.Attrs_.Get(
                        curChargeType) ?? 0) < (this.oCC?.Attrs_.Get(maxChargeType) ?? 0) || (e =
                        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController) && !e
                    .LaunchPhaseController?.IsActive() && void 0 !== (e = e.GetModel())
                    .GetRoleSlotIndex(this.dFe) && e.GetKscEntityByRoleId(this.dFe)
                    ?.KscEntity?.IsPlayerAlive && this.OnSkillClickCallback?.(this.dFe)
            }, this.aCC = (e, t) => {
                this.hCC(), this.RefreshPerformance()
            }, this.Rup = (e, t) => {
                this.qnp(), this.RefreshPerformance()
            }, this.fup = (e, t) => {
                if (this.mup || (this.mup = []), e) {
                    const i = this.dRc(e);
                    if (void 0 !== i) {
                        e = this.mup.findIndex(e => e.BuffId === i);
                        if (0 === t) - 1 !== e && (this.mup = this.mup.filter(e => e.BuffId !== i));
                        else if (-1 !== e) this.mup[e].BuffCount = t;
                        else {
                            e = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(i, t);
                            if (!e) return;
                            this.mup?.push(e)
                        }
                        this.RefreshBuff()
                    }
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UILayoutBase],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UISprite],
            [12, UE.UISprite],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UITexture],
            [16, UE.UISprite],
            [17, UE.UISprite]
        ], this.BtnBindInfo = [
            [1, this.GjC]
        ]
    }
    OnStart() {
        this.RAp = this.GetTexture(15), this.rCC = this.GetSprite(12), this.OVc = new GenericLayout_1
            .GenericLayout(this.GetLayoutBase(8), () => new PinballBattleBuffItem), this.Hea =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPinballRoleStateChange, this.i4p)
    }
    OnBeforeDestroy() {
        this.ClearDelegate(), this.Hea?.Clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnPinballRoleStateChange, this.i4p)
    }
    Refresh(e) {
        var t, i;
        (this.dFe = e) === CommonDefine_1.INVALID_VALUE ? (this.ClearDelegate(), this.vJa = void 0, this
            .RefreshPerformanceByState(0)) : (t = ConfigManager_1.ConfigManager.PinballConfig
            .GetPinballRoleConfigById(e), this.SetTextureShowUntilLoaded(t.Icon, this.GetTexture(0)), this
            .SetSpriteByPath(t.RoleSkillIcon, this.GetSprite(16), !1), this.SetSpriteByPath(t.RoleSkillIcon,
                this.GetSprite(17), !1), (t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                .CurSubModel.GetKscEntityByRoleId(e)
                ?.KscEntity) ? (t = (this.vJa = t)
                .GetSkillComp()) ? (i = t.AttrSet_) ? (this.BindAttrDelegate(i), this.qnp(), this.hCC(),
                this.RefreshPerformance(), this.pup(t), this.RefreshBuff()) : Log_1.Log.CheckWarn() && Log_1
            .Log.Warn("PinballBattle", 90, "找不到角色id对应的属性集！RoleId：" + e) : Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("PinballBattle", 90, "找不到角色id对应的技能组件！RoleId：" + e) : Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("PinballBattle", 90, "找不到角色id对应的实体！RoleId：" + e))
    }
    StartClickCooldown() {
        this.W2p = Time_1.Time.ServerTimeStamp
    }
    ClearDelegate() {
        this.UnBindAttrDelegate(), this.vup()
    }
    BindAttrDelegate(e) {
        this.UnBindAttrDelegate(), this.oCC = e, this.Iup = (0, puerts_1.toManualReleaseDelegate)(this.aCC),
            this.oCC?.AssignAttrListen(curChargeType, this.Iup), this.oCC?.AssignAttrListen(maxChargeType, this
                .Iup), this.Tup = (0, puerts_1.toManualReleaseDelegate)(this.Rup), this.oCC?.AssignAttrListen(
                curHpType, this.Tup), this.oCC?.AssignAttrListen(maxHpType, this.Tup)
    }
    UnBindAttrDelegate() {
        void 0 !== this.oCC && (this.oCC?.RemoveAttrListen(curChargeType, this.Iup), this.oCC?.RemoveAttrListen(
                maxChargeType, this.Iup), this.oCC?.RemoveAttrListen(curHpType, this.Tup), this.oCC
            ?.RemoveAttrListen(maxHpType, this.Tup), (0, puerts_1.releaseManualReleaseDelegate)(this.aCC), (
                0, puerts_1.releaseManualReleaseDelegate)(this.Rup), this.Iup = void 0, this.Tup = void 0,
            this.oCC = void 0)
    }
    hCC() {
        var e = this.oCC?.Attrs_.Get(curChargeType) ?? 0,
            t = this.oCC?.Attrs_.Get(maxChargeType) ?? 0;
        this.rCC?.SetFillAmount(MathUtils_1.MathUtils.Lerp(chargeBarRange[0], chargeBarRange[1], e / t)), e <
            t ? this.N$C = !1 : this.N$C || (this.N$C = !0, ActivityControllerHolder_1.ActivityControllerHolder
                .PinballController?.ShowRoleSkillMaxTips(this.dFe), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnPinballRoleChargeMax, this.dFe), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnGuideTriggerEvent, "PinballRoleChargeMax"), Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Guide", 95, "[Pinball] 角色充能满提示"))
    }
    qnp() {
        var e = this.oCC?.Attrs_.Get(curHpType) ?? 0,
            t = this.oCC?.Attrs_.Get(maxHpType) ?? 0;
        this.RAp?.SetCustomMaterialScalarParameter(this.LAp, e / t)
    }
    pup(e) {
        this.vup(), this.gup = e;
        var t = (0, puerts_1.$ref)(UE.NewMap(UE.KSC_DA_Buff, UE.BuiltinInt)),
            i = (e.GetAllBuffs(t), (0, puerts_1.$unref)(t)),
            s = [];
        for (let e = 0; e < i.Num(); e++) {
            var h = i.GetKey(e),
                r = this.dRc(h),
                h = i.Get(h);
            void 0 !== r && void 0 !== h && (r = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(r,
                h)) && s.push(r)
        }
        this.yup(s), e.OnKSCBuffChange.Add(this.fup)
    }
    vup() {
        void 0 !== this.gup && this.gup.OnKSCBuffChange.Remove(this.fup)
    }
    yup(e) {
        this.mup = e
    }
    RefreshBuff() {
        var e;
        this.mup && (e = ModelManager_1.ModelManager.PinballModel.GetBuffViewList(this.mup,
            MAX_BUFF_SHOW_COUNT), this.OVc.RefreshByData(e), this.GetItem(10)
            ?.SetUIActive(this.mup.length > MAX_BUFF_SHOW_COUNT))
    }
    dRc(e) {
        return KscEnv_1.KscEnv.KscSubsystem?.GetKSCWorld()
            ?.LoadedBuffDa.Get(e)
    }
    RefreshPerformance() {
        var e, t;
        void 0 !== this.oCC && (e = this.oCC.Attrs_.Get(curChargeType) ?? 0, t = this.oCC.Attrs_.Get(
                maxChargeType) ?? 0, this.vJa && !this.vJa.IsPlayerAlive ? this.RefreshPerformanceByState(
            3) : t <= e ? this.RefreshPerformanceByState(2) : this.RefreshPerformanceByState(1))
    }
    RefreshPerformanceByState(e) {
        this._ii !== e && (this.GetItem(13)
            ?.SetUIActive(0 === e), this.GetItem(14)
            ?.SetUIActive(0 !== e), 0 !== e) && (this.GetItem(2)
            ?.SetUIActive(3 === e), this.GetItem(4)
            ?.SetUIActive(1 === e || 2 === e), this.GetItem(6)
            ?.SetUIActive(2 === e), this.GetItem(3)
            ?.SetUIActive(3 === e), this.GetItem(5)
            ?.SetUIActive(1 === e), this.GetItem(7)
            ?.SetUIActive(2 === e), this.GetLayoutBase(8)
            ?.RootUIComp.SetUIActive(3 !== e), this.RAp?.SetUIActive(3 !== e), this.rCC?.SetUIActive(3 !==
                e), this.GetTexture(0)
            ?.SetIsGray(3 === e), this.h9i(e), this._ii = e)
    }
    h9i(e) {
        this.Hea?.StopPlayingSequence(), 2 === e ? this.Hea?.PlayOrReplaySequenceByName("Charge_Done") : 2 ===
            this._ii && this.Hea?.PlayOrReplaySequenceByName("Charge_Out")
    }
}
exports.PinballBattleRoleSkillItem = PinballBattleRoleSkillItem;
class PinballBattleBuffItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    Refresh(e, t, i) {
        var s;
        this.GetText(1)
            ?.SetUIActive(0 !== e.BuffType && 1 < e.BuffCount), 0 === e.BuffType ? (s = ConfigManager_1
                .ConfigManager.PinballConfig.GetPinballBuffConfigById(e.BuffId), this.TrySetSpriteByPath(s
                    .BuffIcon, this.GetSprite(0), !1)) : (s = ControllerHolder_1.ControllerHolder
                .KuroSimpleCombatController.CurSubModel.WorldConfigCache?.CommonBuffIconMap.get(e.BuffType),
                this.TrySetSpriteByPath(s, this.GetSprite(0), !1), this.GetText(1)
                ?.SetText(e.BuffCount.toString()))
    }
}
exports.PinballBattleBuffItem = PinballBattleBuffItem;
//# sourceMappingURL=PinballBattleRoleSkillItem.js.map
