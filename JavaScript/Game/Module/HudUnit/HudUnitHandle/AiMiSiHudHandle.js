"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudHandle = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    AiMiSiHudUnit_1 = require("../HudUnit/AiMiSiHudUnit"),
    HudUnitHandleBase_1 = require("./HudUnitHandleBase");
class AiMiSiHudHandle extends HudUnitHandleBase_1.HudUnitHandleBase {
    constructor() {
        super(...arguments), this.GUg = void 0, this.Wst = void 0, this.Xte = void 0, this.ldt = [], this.Pe =
            new AiMiSiHudUnit_1.AiMiSiHudData, this.xie = () => {
                this.FUg(), this.NUg(), this.VUg(), this.Rst()
            }, this.HUg = (t, i) => {
                this.Pe.IsMechanism = i, this.GUg?.MarkDataDirty()
            }, this.jUg = (t, i) => {
                this.Pe.IsJoint = i, this.GUg?.MarkDataDirty()
            }, this.$Ug = (t, i) => {
                this.Pe.IsSpecialJoint = i, this.GUg?.MarkDataDirty()
            }, this.WUg = (t, i) => {
                this.Pe.IsSprint = i, this.GUg?.MarkDataDirty()
            }, this.aXe = (t, i) => {
                this.Pe.InFight = i, this.GUg?.MarkDataDirty()
            }, this.DFg = (t, i) => {
                this.Pe.IsModeOne = i, this.GUg?.RefreshModeIcon()
            }, this.ayo = (t, i) => {
                this.Pe.InAir = !i, this.GUg?.MarkDataDirty()
            }, this.UFg = (t, i) => {
                this.Pe.IsUltraBuff = i, this.GUg?.MarkDataDirty()
            }, this.$fC = (t, i) => {
                this.Pe.EmptyEndurance = i, this.GUg?.MarkDataDirty()
            }, this.gne = () => {
                this.GUg?.OnHurt()
            }, this.QUg = (t, i, s) => {
                this.VUg()
            }, this.xFg = (t, i, s) => {
                this.Rst()
            }
    }
    OnInitialize() {
        super.OnInitialize(), this.FUg(), this.NewHudUnit(AiMiSiHudUnit_1.AiMiSiHudUnit, "UiItem_AimisiHUD", !1)
            .then(t => {
                this.GUg = t, this.GUg && (this.GUg.InitData(this.Pe), this.NUg(), this.VUg(), this.Rst())
            })
    }
    OnDestroyed() {
        this.GUg && (this.DestroyHudUnit(this.GUg), this.GUg = void 0), this.KUg()
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie)
    }
    FUg() {
        var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        t && 1210 === t.RoleConfig?.Id ? (this.Wst = t, this.Xte = t.GameplayTagComponent, this.Pe
            .IsForeground = !0, this.Xte ? (this.mdt(225676701, this.HUg), this.mdt(833486288, this.jUg),
                this.mdt(982722547, this.$Ug), this.mdt(146914653, this.WUg), this.mdt(1996802261, this
                .aXe), this.mdt(1140274167, this.DFg), this.mdt(1023074086, this.ayo), this.mdt(860414201,
                    this.UFg), this.mdt(-1750579735, this.$fC), this.Pe.IsMechanism = this.Xte.HasTag(
                    225676701), this.Pe.IsJoint = this.Xte.HasTag(833486288), this.Pe.IsSpecialJoint = this
                .Xte.HasTag(982722547), this.Pe.IsSprint = this.Xte.HasTag(146914653), this.Pe.InFight =
                this.Xte.HasTag(1996802261), this.Pe.IsModeOne = this.Xte.HasTag(1140274167), this.Pe
                .InAir = !this.Xte.HasTag(1023074086), this.Pe.IsUltraBuff = this.Xte.HasTag(860414201),
                this.Pe.EmptyEndurance = this.Xte.HasTag(-1750579735), this.GUg?.RefreshModeIcon()) : (this
                .Pe.IsMechanism = !1, this.Pe.IsJoint = !1, this.Pe.IsSpecialJoint = !1, this.Pe
                .IsSprint = !1, this.Pe.InFight = !1, this.Pe.IsModeOne = !1, this.Pe.InAir = !1, this.Pe
                .IsUltraBuff = !1, this.Pe.EmptyEndurance = !1), this.Wst?.EntityHandle?.Valid &&
            EventSystem_1.EventSystem.AddWithTarget(this.Wst.EntityHandle.Entity, EventDefine_1.EEventName
                .CharBeHitLocal, this.gne), (t = this.Wst.AttributeComponent)
            .AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5, this.QUg), t
            .AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max, this.QUg), t
            .AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life, this.xFg), t.AddListener(
                CharacterAttributeTypes_1.EAttributeId.l5n, this.xFg)) : (this.KUg(), this.Pe
            .IsForeground = !1), this.GUg?.MarkDataDirty()
    }
    KUg() {
        var t;
        this.Wst && (this.Wst.EntityHandle?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(this.Wst
                    .EntityHandle.Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne), (t = this.Wst
                    .AttributeComponent)
                .RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5, this.QUg), t
                .RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max, this.QUg), t
                .RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life, this.xFg), t
                .RemoveListener(CharacterAttributeTypes_1.EAttributeId.l5n, this.xFg)), this.Wst = void 0), this
            .Xte = void 0;
        for (const i of this.ldt) i.EndTask();
        this.ldt.length = 0
    }
    NUg() {
        this.GUg && this.GUg.SetTargetVisible(void 0 !== this.Wst)
    }
    VUg() {
        if (this.GUg) {
            var i = this.Wst?.AttributeComponent;
            if (i) {
                let t = 0;
                var s = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5),
                    i = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max);
                0 < i && (t = s / i), this.GUg.SetEnduranceProgress(t)
            }
        }
    }
    Rst() {
        if (this.GUg) {
            let t = 0;
            var i, s = this.Wst?.AttributeComponent;
            s && (i = s.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life), 0 < (s = s
                    .GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n))) && (t = i / s), this.GUg
                .SetHpPercent(t)
        }
    }
    mdt(t, i) {
        this.Xte && (t = this.Xte.ListenForTagAddOrRemove(t, i)) && this.ldt.push(t)
    }
    OnInputControllerChanged(t, i) {
        !this.GUg || t === i || 5 !== t && 5 !== i || (this.GUg.RefreshKeyNode(), this.GUg
            .RefreshRotateMachineSpeed())
    }
}
exports.AiMiSiHudHandle = AiMiSiHudHandle;
//# sourceMappingURL=AiMiSiHudHandle.js.map
