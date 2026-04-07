"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBossHpBar = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    KscEnv_1 = require("../../../../../KuroSimpleCombat/KscEnv"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiFloatTween_1 = require("../../../../Util/Lgui/LguiFloatTween"),
    PinballBattleRoleSkillItem_1 = require("./PinballBattleRoleSkillItem"),
    curSkillType = 80,
    MAX_SKILL_READY_VALUE = 100;
class PinballBattleBossHpBar extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.vJa = void 0, this.xdC = void 0, this.bdC = void 0, this.pqC = void 0, this.OVc = void 0, this.Uip = void 0, this.Dip = void 0, this.Wrp = 0, this.Krp = void 0, this.vqC = void 0, this.SqC = (i, t) => {
            this.MqC()
        }, this.xip = (i, t) => {
            if (this.Uip || (this.Uip = []), i) {
                const e = this.dRc(i);
                if (void 0 !== e) {
                    i = this.Uip.findIndex(i => i.BuffId === e);
                    if (0 === t) - 1 !== i && (this.Uip = this.Uip.filter(i => i.BuffId !== e));
                    else if (-1 !== i) this.Uip[i].BuffCount = t;
                    else {
                        i = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(e, t);
                        if (!i) return;
                        this.Uip?.push(i)
                    }
                    this.tst()
                }
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UILayoutBase],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.bdC = this.GetSprite(0), this.Wrp = this.bdC?.Width ?? 0, this.pqC = this.GetSprite(1), this.OVc = new GenericLayout_1.GenericLayout(this.GetLayoutBase(2), () => new PinballBattleRoleSkillItem_1.PinballBattleBuffItem)
    }
    OnBeforeDestroy() {
        this.DBi(), this.Krp?.Destroy()
    }
    Qrp(i) {
        return MathUtils_1.MathUtils.Lerp(-this.Wrp, 0, i)
    }
    Xrp(i, t = .3) {
        var e;
        this.bdC && (this.Krp || (this.Krp = new LguiFloatTween_1.LguiFloatTween), e = this.bdC.GetAnchorOffsetX() ?? 0, Math.abs(e - i) < .01 || (this.Krp.BindUpdateTween(i => {
            this.bdC?.SetAnchorOffsetX(i)
        }), this.Krp.PlayTween(e, i, t)))
    }
    Refresh(i) {
        switch (i.ActionType) {
            case 0:
            case 1:
                var t;
                void 0 === this.vJa ? (this.AU(i.EntityId), t = i.CurHp / i.MaxHp, t = this.Qrp(t), this.bdC?.SetAnchorOffsetX(t)) : (t = i.CurHp / i.MaxHp, t = this.Qrp(t), this.Xrp(t));
                break;
            case 2:
                this.PdC(i.EntityId)
        }
    }
    AU(i) {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
            i = t.GetEntityCreatureId(i),
            t = t.GetKscEntityHandle(i)?.KscEntity;
        t ? (this.vJa = t, this.xdC = t.SkillComp_?.AttrSet_, this.SetUiActive(!0), this.xdC && this.BindSkillDelegate(this.xdC), (i = t.SkillComp_) ? (this.Bip(i), this.tst()) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "未找到技能组件，无法绑定Boss血条！")) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "未根据ksc实体id找到指定Ksc实体，无法绑定Boss血条！")
    }
    PdC(i) {
        i === this.vJa?.EntityId_ && (this.DBi(), this.vJa = void 0, this.xdC = void 0, this.Dip = void 0, this.SetUiActive(!1))
    }
    DBi() {
        this.UnBindSkillDelegate(), this.kip()
    }
    BindSkillDelegate(i) {
        this.UnBindSkillDelegate(), this.vqC = (0, puerts_1.toManualReleaseDelegate)(this.SqC), i.AssignAttrListen(curSkillType, this.vqC)
    }
    UnBindSkillDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(curSkillType, this.vqC), (0, puerts_1.releaseManualReleaseDelegate)(this.SqC), this.vqC = void 0)
    }
    MqC() {
        var i;
        this.xdC && (i = this.xdC.Attrs_.Get(curSkillType) ?? 0, this.pqC?.SetFillAmount(i / MAX_SKILL_READY_VALUE))
    }
    Bip(i) {
        this.kip(), this.Dip = i;
        var t = (0, puerts_1.$ref)(new UE.TMap),
            e = (i.GetAllBuffs(t), (0, puerts_1.$unref)(t)),
            s = [];
        for (let i = 0; i < e.Num(); i++) {
            var r = e.GetKey(i),
                h = this.dRc(r),
                r = e.Get(r);
            void 0 !== h && void 0 !== r && (h = ModelManager_1.ModelManager.PinballModel?.CreateBuffView(h, r)) && s.push(h)
        }
        this.qip(s), i.OnKSCBuffChange.Add(this.xip)
    }
    kip() {
        void 0 !== this.Dip && this.Dip.OnKSCBuffChange.Remove(this.xip)
    }
    qip(i) {
        this.Uip = i
    }
    tst() {
        this.Uip && this.OVc?.RefreshByData(this.Uip)
    }
    dRc(i) {
        return KscEnv_1.KscEnv.KscSubsystem?.GetKSCWorld()?.LoadedBuffDa.Get(i)
    }
}
exports.PinballBattleBossHpBar = PinballBattleBossHpBar;
//# sourceMappingURL=PinballBattleBossHpBar.js.map