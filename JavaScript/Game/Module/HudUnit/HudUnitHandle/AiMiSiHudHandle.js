"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudHandle = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    AiMiSiHudUnit_1 = require("../HudUnit/AiMiSiHudUnit"),
    HudUnitHandleBase_1 = require("./HudUnitHandleBase");
class AiMiSiHudHandle extends HudUnitHandleBase_1.HudUnitHandleBase {
    constructor() {
        super(...arguments), this.BUg = void 0, this.Wst = void 0, this.Xte = void 0, this.ldt = [], this.Pe = new AiMiSiHudUnit_1.AiMiSiHudData, this.xie = () => {
            this.kUg(), this.qUg(), this.OUg(), this.Rst()
        }, this.GUg = (t, i) => {
            this.Pe.IsMechanism = i, this.BUg?.MarkDataDirty()
        }, this.FUg = (t, i) => {
            this.Pe.IsJoint = i, this.BUg?.MarkDataDirty()
        }, this.NUg = (t, i) => {
            this.Pe.IsSpecialJoint = i, this.BUg?.MarkDataDirty()
        }, this.VUg = (t, i) => {
            this.Pe.IsSprint = i, this.BUg?.MarkDataDirty()
        }, this.aXe = (t, i) => {
            this.Pe.InFight = i, this.BUg?.MarkDataDirty()
        }, this.vFg = (t, i) => {
            this.Pe.IsModeOne = i, this.BUg?.RefreshModeIcon()
        }, this.ayo = (t, i) => {
            this.Pe.InAir = !i, this.BUg?.MarkDataDirty()
        }, this.yFg = (t, i) => {
            this.Pe.IsUltraBuff = i, this.BUg?.MarkDataDirty()
        }, this.nuC = (t, i) => {
            this.Pe.EmptyEndurance = i, this.BUg?.MarkDataDirty()
        }, this.gne = () => {
            this.BUg?.OnHurt()
        }, this.HUg = (t, i, s) => {
            this.OUg()
        }, this.SFg = (t, i, s) => {
            this.Rst()
        }
    }
    OnInitialize() {
        super.OnInitialize(), this.kUg(), this.NewHudUnit(AiMiSiHudUnit_1.AiMiSiHudUnit, "UiItem_AimisiHUD", !1).then(t => {
            this.BUg = t, this.BUg && (this.BUg.InitData(this.Pe), this.qUg(), this.OUg(), this.Rst())
        })
    }
    OnDestroyed() {
        this.BUg && (this.DestroyHudUnit(this.BUg), this.BUg = void 0), this.jUg()
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie)
    }
    kUg() {
        var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        t && 1210 === t.RoleConfig?.Id ? (this.Wst = t, this.Xte = t.GameplayTagComponent, this.Pe.IsForeground = !0, this.Xte ? (this.mdt(225676701, this.GUg), this.mdt(833486288, this.FUg), this.mdt(982722547, this.NUg), this.mdt(146914653, this.VUg), this.mdt(1996802261, this.aXe), this.mdt(1140274167, this.vFg), this.mdt(1023074086, this.ayo), this.mdt(860414201, this.yFg), this.mdt(-1750579735, this.nuC), this.Pe.IsMechanism = this.Xte.HasTag(225676701), this.Pe.IsJoint = this.Xte.HasTag(833486288), this.Pe.IsSpecialJoint = this.Xte.HasTag(982722547), this.Pe.IsSprint = this.Xte.HasTag(146914653), this.Pe.InFight = this.Xte.HasTag(1996802261), this.Pe.IsModeOne = this.Xte.HasTag(1140274167), this.Pe.InAir = !this.Xte.HasTag(1023074086), this.Pe.IsUltraBuff = this.Xte.HasTag(860414201), this.Pe.EmptyEndurance = this.Xte.HasTag(-1750579735), this.BUg?.RefreshModeIcon()) : (this.Pe.IsMechanism = !1, this.Pe.IsJoint = !1, this.Pe.IsSpecialJoint = !1, this.Pe.IsSprint = !1, this.Pe.InFight = !1, this.Pe.IsModeOne = !1, this.Pe.InAir = !1, this.Pe.IsUltraBuff = !1, this.Pe.EmptyEndurance = !1), this.Wst?.EntityHandle?.Valid && EventSystem_1.EventSystem.AddWithTarget(this.Wst.EntityHandle.Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne), (t = this.Wst.AttributeComponent).AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5, this.HUg), t.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max, this.HUg), t.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life, this.SFg), t.AddListener(CharacterAttributeTypes_1.EAttributeId.l5n, this.SFg)) : (this.jUg(), this.Pe.IsForeground = !1), this.BUg?.MarkDataDirty()
    }
    jUg() {
        var t;
        this.Wst && (this.Wst.EntityHandle?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(this.Wst.EntityHandle.Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne), (t = this.Wst.AttributeComponent).RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5, this.HUg), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max, this.HUg), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life, this.SFg), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.l5n, this.SFg)), this.Wst = void 0), this.Xte = void 0;
        for (const i of this.ldt) i.EndTask();
        this.ldt.length = 0
    }
    qUg() {
        this.BUg && this.BUg.SetTargetVisible(void 0 !== this.Wst)
    }
    OUg() {
        if (this.BUg) {
            var i = this.Wst?.AttributeComponent;
            if (i) {
                let t = 0;
                var s = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5),
                    i = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max);
                0 < i && (t = s / i), this.BUg.SetEnduranceProgress(t)
            }
        }
    }
    Rst() {
        if (this.BUg) {
            let t = 0;
            var i, s = this.Wst?.AttributeComponent;
            s && (i = s.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life), 0 < (s = s.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n))) && (t = i / s), this.BUg.SetHpPercent(t)
        }
    }
    mdt(t, i) {
        this.Xte && (t = this.Xte.ListenForTagAddOrRemove(t, i)) && this.ldt.push(t)
    }
    OnInputControllerChanged(t, i) {
        !this.BUg || t === i || 5 !== t && 5 !== i || (this.BUg.RefreshKeyNode(), this.BUg.RefreshRotateMachineSpeed())
    }
}
exports.AiMiSiHudHandle = AiMiSiHudHandle;
//# sourceMappingURL=AiMiSiHudHandle.js.map