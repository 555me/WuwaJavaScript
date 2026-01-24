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
        super(...arguments), this.PUg = void 0, this.Wst = void 0, this.Xte = void 0, this.ldt = [], this.Pe = new AiMiSiHudUnit_1.AiMiSiHudData, this.xie = () => {
            this.AUg(), this.DUg(), this.UUg(), this.Rst()
        }, this.xUg = (t, i) => {
            this.Pe.IsMechanism = i, this.PUg?.MarkDataDirty()
        }, this.BUg = (t, i) => {
            this.Pe.IsJoint = i, this.PUg?.MarkDataDirty()
        }, this.kUg = (t, i) => {
            this.Pe.IsSpecialJoint = i, this.PUg?.MarkDataDirty()
        }, this.qUg = (t, i) => {
            this.Pe.IsSprint = i, this.PUg?.MarkDataDirty()
        }, this.aXe = (t, i) => {
            this.Pe.InFight = i, this.PUg?.MarkDataDirty()
        }, this.FGg = (t, i) => {
            this.Pe.IsModeOne = i, this.PUg?.RefreshModeIcon()
        }, this.ayo = (t, i) => {
            this.Pe.InAir = !i, this.PUg?.MarkDataDirty()
        }, this.NGg = (t, i) => {
            this.Pe.IsUltraBuff = i, this.PUg?.MarkDataDirty()
        }, this.d5g = (t, i) => {
            this.Pe.EmptyEndurance = i, this.PUg?.MarkDataDirty()
        }, this.gne = () => {
            this.PUg?.OnHurt()
        }, this.OUg = (t, i, s) => {
            this.UUg()
        }, this.VGg = (t, i, s) => {
            this.Rst()
        }
    }
    OnInitialize() {
        super.OnInitialize(), this.AUg(), this.NewHudUnit(AiMiSiHudUnit_1.AiMiSiHudUnit, "UiItem_AimisiHUD", !1).then(t => {
            this.PUg = t, this.PUg && (this.PUg.InitData(this.Pe), this.DUg(), this.UUg(), this.Rst())
        })
    }
    OnDestroyed() {
        this.PUg && (this.DestroyHudUnit(this.PUg), this.PUg = void 0), this.GUg()
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie)
    }
    AUg() {
        var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        t && 1210 === t.CreatureRoleId ? (this.Wst = t, this.Xte = t.GameplayTagComponent, this.Pe.IsForeground = !0, this.Xte ? (this.mdt(225676701, this.xUg), this.mdt(833486288, this.BUg), this.mdt(982722547, this.kUg), this.mdt(146914653, this.qUg), this.mdt(1996802261, this.aXe), this.mdt(1140274167, this.FGg), this.mdt(1208529032, this.ayo), this.mdt(860414201, this.NGg), this.mdt(-1750579735, this.d5g), this.Pe.IsMechanism = this.Xte.HasTag(225676701), this.Pe.IsJoint = this.Xte.HasTag(833486288), this.Pe.IsSpecialJoint = this.Xte.HasTag(982722547), this.Pe.IsSprint = this.Xte.HasTag(146914653), this.Pe.InFight = this.Xte.HasTag(1996802261), this.Pe.IsModeOne = this.Xte.HasTag(1140274167), this.Pe.InAir = !this.Xte.HasTag(1208529032), this.Pe.IsUltraBuff = this.Xte.HasTag(860414201), this.Pe.EmptyEndurance = this.Xte.HasTag(-1750579735)) : (this.Pe.IsMechanism = !1, this.Pe.IsJoint = !1, this.Pe.IsSpecialJoint = !1, this.Pe.IsSprint = !1, this.Pe.InFight = !1, this.Pe.IsModeOne = !1, this.Pe.InAir = !1, this.Pe.IsUltraBuff = !1, this.Pe.EmptyEndurance = !1), this.Wst?.EntityHandle?.Valid && EventSystem_1.EventSystem.AddWithTarget(this.Wst.EntityHandle.Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne), (t = this.Wst.AttributeComponent).AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5, this.OUg), t.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max, this.OUg), t.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life, this.VGg), t.AddListener(CharacterAttributeTypes_1.EAttributeId.l5n, this.VGg)) : (this.GUg(), this.Pe.IsForeground = !1), this.PUg?.MarkDataDirty()
    }
    GUg() {
        var t;
        this.Wst && (this.Wst.EntityHandle?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(this.Wst.EntityHandle.Entity, EventDefine_1.EEventName.CharBeHitLocal, this.gne), (t = this.Wst.AttributeComponent).RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5, this.OUg), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max, this.OUg), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Life, this.VGg), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.l5n, this.VGg)), this.Wst = void 0), this.Xte = void 0;
        for (const i of this.ldt) i.EndTask();
        this.ldt.length = 0
    }
    DUg() {
        this.PUg && this.PUg.SetTargetVisible(void 0 !== this.Wst)
    }
    UUg() {
        if (this.PUg) {
            var i = this.Wst?.AttributeComponent;
            if (i) {
                let t = 0;
                var s = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5),
                    i = i.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy5Max);
                0 < i && (t = s / i), this.PUg.SetEnduranceProgress(t)
            }
        }
    }
    Rst() {
        if (this.PUg) {
            let t = 0;
            var i, s = this.Wst?.AttributeComponent;
            s && (i = s.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life), 0 < (s = s.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n))) && (t = i / s), this.PUg.SetHpPercent(t)
        }
    }
    mdt(t, i) {
        this.Xte && (t = this.Xte.ListenForTagAddOrRemove(t, i)) && this.ldt.push(t)
    }
    OnInputControllerChanged(t, i) {
        !this.PUg || t === i || 5 !== t && 5 !== i || (this.PUg.RefreshKeyNode(), this.PUg.RefreshRotateMachineSpeed())
    }
}
exports.AiMiSiHudHandle = AiMiSiHudHandle;
//# sourceMappingURL=AiMiSiHudHandle.js.map