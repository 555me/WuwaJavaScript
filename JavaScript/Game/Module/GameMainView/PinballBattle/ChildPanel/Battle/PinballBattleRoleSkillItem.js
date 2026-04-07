"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBuffItem = exports.PinballBattleRoleSkillItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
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
    chargeBarRange = [.552, .882];
class PinballBattleRoleSkillItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = CommonDefine_1.INVALID_VALUE, this.iop = void 0, this.UdC = void 0, this.OVc = void 0, this.Hea = void 0, this.Dip = void 0, this.xdC = void 0, this.j6C = !1, this._ii = void 0, this.Yip = void 0, this.zip = void 0, this.Uip = void 0, this.rop = FNameUtil_1.FNameUtil.GetDynamicFName("percent"), this.t6C = () => {
            var e;
            (this.xdC?.Attrs_.Get(curChargeType) ?? 0) < (this.xdC?.Attrs_.Get(maxChargeType) ?? 0) || (e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController) && !e.LaunchPhaseController?.IsActive() && void 0 !== e.GetModel().GetRoleSlotIndex(this.dFe) && ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.ShowRoleSkillTips(this.dFe)
        }, this.qdC = (e, t) => {
            this.OdC(), this.RefreshPerformance()
        }, this.Jip = (e, t) => {
            this.SJC(), this.RefreshPerformance()
        }, this.xip = (e, t) => {
            if (this.Uip || (this.Uip = []), e) {
                const i = this.dRc(e);
                if (void 0 !== i) {
                    e = this.Uip.findIndex(e => e.BuffId === i);
                    if (0 === t) - 1 !== e && (this.Uip = this.Uip.filter(e => e.BuffId !== i));
                    else if (-1 !== e) this.Uip[e].BuffCount = t;
                    else {
                        e = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(i, t);
                        if (!e) return;
                        this.Uip?.push(e)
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
            [1, this.t6C]
        ]
    }
    OnStart() {
        this.iop = this.GetTexture(15), this.UdC = this.GetSprite(12), this.OVc = new GenericLayout_1.GenericLayout(this.GetLayoutBase(8), () => new PinballBattleBuffItem), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.ClearDelegate(), this.Hea?.Clear()
    }
    Refresh(e) {
        var t, i;
        (this.dFe = e) === CommonDefine_1.INVALID_VALUE ? (this.ClearDelegate(), this.RefreshPerformanceByState(0)) : (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e), this.SetTextureShowUntilLoaded(t.Icon, this.GetTexture(0)), this.SetSpriteByPath(t.RoleSkillIcon, this.GetSprite(16), !1), this.SetSpriteByPath(t.RoleSkillIcon, this.GetSprite(17), !1), (t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetKscEntityByRoleId(e)?.KscEntity?.GetSkillComp()) ? (i = t.AttrSet_) ? (this.BindAttrDelegate(i), this.SJC(), this.OdC(), this.RefreshPerformance(), this.Bip(t), this.RefreshBuff()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PinballBattle", 90, "找不到角色id对应的属性集！RoleId：" + e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PinballBattle", 90, "找不到角色id对应的技能组件！RoleId：" + e))
    }
    ClearDelegate() {
        this.UnBindAttrDelegate(), this.kip()
    }
    BindAttrDelegate(e) {
        this.UnBindAttrDelegate(), this.xdC = e, this.Yip = (0, puerts_1.toManualReleaseDelegate)(this.qdC), this.xdC?.AssignAttrListen(curChargeType, this.Yip), this.xdC?.AssignAttrListen(maxChargeType, this.Yip), this.zip = (0, puerts_1.toManualReleaseDelegate)(this.Jip), this.xdC?.AssignAttrListen(curHpType, this.zip), this.xdC?.AssignAttrListen(maxHpType, this.zip)
    }
    UnBindAttrDelegate() {
        void 0 !== this.xdC && (this.xdC?.RemoveAttrListen(curChargeType, this.Yip), this.xdC?.RemoveAttrListen(maxChargeType, this.Yip), this.xdC?.RemoveAttrListen(curHpType, this.zip), this.xdC?.RemoveAttrListen(maxHpType, this.zip), (0, puerts_1.releaseManualReleaseDelegate)(this.qdC), (0, puerts_1.releaseManualReleaseDelegate)(this.Jip), this.Yip = void 0, this.zip = void 0, this.xdC = void 0)
    }
    OdC() {
        var e = this.xdC?.Attrs_.Get(curChargeType) ?? 0,
            t = this.xdC?.Attrs_.Get(maxChargeType) ?? 0;
        this.UdC?.SetFillAmount(MathUtils_1.MathUtils.Lerp(chargeBarRange[0], chargeBarRange[1], e / t)), e < t ? this.j6C = !1 : this.j6C || (this.j6C = !0, ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.ShowRoleSkillMaxTips(this.dFe), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballRoleChargeMax, this.dFe), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "PinballRoleChargeMax"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "[Pinball] 角色充能满提示"))
    }
    SJC() {
        var e = this.xdC?.Attrs_.Get(curHpType) ?? 0,
            t = this.xdC?.Attrs_.Get(maxHpType) ?? 0;
        this.iop?.SetCustomMaterialScalarParameter(this.rop, e / t)
    }
    Bip(e) {
        this.kip(), this.Dip = e;
        var t = (0, puerts_1.$ref)(UE.NewMap(UE.KSC_DA_Buff, UE.BuiltinInt)),
            i = (e.GetAllBuffs(t), (0, puerts_1.$unref)(t)),
            s = [];
        for (let e = 0; e < i.Num(); e++) {
            var r = i.GetKey(e),
                h = this.dRc(r),
                r = i.Get(r);
            void 0 !== h && void 0 !== r && (h = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(h, r)) && s.push(h)
        }
        this.qip(s), e.OnKSCBuffChange.Add(this.xip)
    }
    kip() {
        void 0 !== this.Dip && this.Dip.OnKSCBuffChange.Remove(this.xip)
    }
    qip(e) {
        this.Uip = e
    }
    RefreshBuff() {
        var e;
        this.Uip && (e = ModelManager_1.ModelManager.PinballModel.GetBuffViewList(this.Uip, MAX_BUFF_SHOW_COUNT), this.OVc.RefreshByData(e), this.GetItem(10)?.SetUIActive(this.Uip.length > MAX_BUFF_SHOW_COUNT))
    }
    dRc(e) {
        return KscEnv_1.KscEnv.KscSubsystem?.GetKSCWorld()?.LoadedBuffDa.Get(e)
    }
    RefreshPerformance() {
        var e, t, i;
        void 0 !== this.xdC && (e = this.xdC.Attrs_.Get(curHpType) ?? 0, t = this.xdC.Attrs_.Get(curChargeType) ?? 0, i = this.xdC.Attrs_.Get(maxChargeType) ?? 0, e <= 0 ? this.RefreshPerformanceByState(3) : i <= t ? this.RefreshPerformanceByState(2) : this.RefreshPerformanceByState(1))
    }
    RefreshPerformanceByState(e) {
        this._ii !== e && (this.GetItem(13)?.SetUIActive(0 === e), this.GetItem(14)?.SetUIActive(0 !== e), 0 !== e) && (this.GetItem(2)?.SetUIActive(3 === e), this.GetItem(4)?.SetUIActive(1 === e || 2 === e), this.GetItem(6)?.SetUIActive(2 === e), this.GetItem(3)?.SetUIActive(3 === e), this.GetItem(5)?.SetUIActive(1 === e), this.GetItem(7)?.SetUIActive(2 === e), this.GetLayoutBase(8)?.RootUIComp.SetUIActive(3 !== e), this.iop?.SetUIActive(3 !== e), this.UdC?.SetUIActive(3 !== e), this.GetTexture(0)?.SetIsGray(3 === e), this.h9i(e), this._ii = e)
    }
    h9i(e) {
        this.Hea?.StopPlayingSequence(), 2 === e ? this.Hea?.PlayOrReplaySequenceByName("Charge_Done") : 2 === this._ii && this.Hea?.PlayOrReplaySequenceByName("Charge_Out")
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
        this.GetText(1)?.SetUIActive(0 !== e.BuffType && 1 < e.BuffCount), 0 === e.BuffType ? (s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBuffConfigById(e.BuffId), this.TrySetSpriteByPath(s.BuffIcon, this.GetSprite(0), !1)) : (s = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.WorldConfigCache?.CommonBuffIconMap.get(e.BuffType), this.TrySetSpriteByPath(s, this.GetSprite(0), !1), this.GetText(1)?.SetText(e.BuffCount.toString()))
    }
}
exports.PinballBattleBuffItem = PinballBattleBuffItem;
//# sourceMappingURL=PinballBattleRoleSkillItem.js.map