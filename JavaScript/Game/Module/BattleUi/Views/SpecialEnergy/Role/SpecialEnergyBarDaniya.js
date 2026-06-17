"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarDaniya = exports.SpecialEnergyBarDaniyaSlot = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    AbilityEvent_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/AbilityEvent"),
    CharacterAttributeTypes_1 = require(
        "../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarDaniyaSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.StateA = !1, this.Thp = !1
    }
    GetKeyEnable() {
        return this.Thp
    }
    RefreshSlotKeyEnable(t, i = !1) {
        t === this.Thp && !i || (this.Thp = t, this.KeyItem?.RefreshKeyEnable(t, i))
    }
    RefreshBarPercent(t = !1) {
        var i = this.PercentMachine.GetCurPercent(),
            s = this.GetKeyEnable();
        for (let t = 0; t < this.SlotItemList.length; t++) {
            var h = this.SlotItemList[t],
                e = i * this.SlotNum - t;
            this.StateA ? (h.UpdatePercent(e, 1 <= i), h.SetBarPercent(e)) : (h.UpdatePercentWithFullEffect(e,
                e % 1.001 * .41, !1), h.UpdatePercent(e, !1))
        }
        this.KeyItem?.RefreshKeyEnable(s, t)
    }
}
exports.SpecialEnergyBarDaniyaSlot = SpecialEnergyBarDaniyaSlot;
const CONFIG_INFO_B = 121102,
    PCT_STAR_BAR_BUFFID1 = 1211300001,
    PCT_STAR_BAR_BUFFID2 = 1211300002,
    ENERGY_STAR = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2,
    ENERGY_R2 = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3,
    ENERGY_R2_MAX = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3Max;
class SpecialEnergyBarDaniya extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.L0C = void 0, this.b0C = void 0, this._ii = 0, this.aep = [], this.hep = [],
            this.$Op = [], this.lep = void 0, this.p4u = void 0, this._ep = void 0, this.uep = 1, this.iHr = 0,
            this.x0C = (t, i) => {
                this._Oe()
            }, this.Btp = (t, i) => {
                i && (i = -691094278 === t ? 10 : 12, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96,
                    "达妮娅能量条 OnPlayAnim", ["10:ToB,12:ToA", i]), this.PlayTweenAnim(i))
            }, this.q0C = (t, i, s) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 能量64", ["", i]), this.cep(i)
            }, this.vmp = (t, i) => {
                this.ymp()
            }, this.dep = (t, i, s) => {
                this.mep(i)
            }, this.O0C = (t, i) => {
                this.G0C()
            }, this.Cep = 0, this.pep = 0, this.j0C = !1, this.$0C = void 0, this.W0C = (t, i) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 星针", ["buffId", t]), this.G0C()
            }, this.vep = !1
    }
    OnRegisterComponent() {
        var i = new Map([
            [1, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite]
        ]);
        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 21; ++t) this.ComponentRegisterInfos.push([t, i.get(t) ?? UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem1()), t.push(this.InitBarItem2()), await Promise.all(t)
    }
    async InitBarItem1() {
        this.L0C = new SpecialEnergyBarDaniyaSlot, this.L0C.InitData(this.RoleData, this.Config), this.L0C
            .ForceHideBottomLine = !0, this.L0C.StateA = !0, await this.L0C.InitByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    async InitBarItem2() {
        this.b0C = new SpecialEnergyBarDaniyaSlot;
        var t = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(
            CONFIG_INFO_B);
        this.b0C.InitData(this.RoleData, t), this.b0C.ForceHideBottomLine = !0, await this.b0C.InitByActorAsync(
            this.GetItem(4)
            .GetOwner())
    }
    BP_(i, t, s) {
        var h = this.GetItem(t),
            e = this.GetItem(s);
        i.push(h);
        for (let t = 2; t <= 5; t++) {
            var r = LguiUtil_1.LguiUtil.DuplicateActor(h.GetOwner(), e)
                .GetComponentByClass(UE.UIItem.StaticClass());
            i.push(r)
        }
    }
    OnStart() {
        this.BP_(this.aep, 3, 2), this.BP_(this.hep, 8, 7);
        for (let t = 17; t <= 20; t++) this.$Op.push(this.GetItem(t));
        for (let t = 9; t <= 12; t++) this.InitTweenAnim(t);
        this.lep = this.GetSprite(6), this._Oe(!0), this.j0C && this.vep || (this.p4u.SetFillAmount(0), this._ep
            .SetUIActive(!1)), this.PlayTweenAnim(0 === this._ii ? 12 : 10)
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(-667955792, this.x0C), this
            .ListenForTagAddOrRemoveChanged(-1858618066, this.x0C), this.ListenForTagAddOrRemoveChanged(-
                691094278, this.Btp), this.ListenForTagAddOrRemoveChanged(1295960075, this.Btp), this
            .ListenForTagAddOrRemoveChanged(-611340180, this.vmp), this.ymp(), this
            .ListenForTagAddOrRemoveChanged(-1112646384, this.O0C), this.ListenForTagAddOrRemoveChanged(
                930340490, this.O0C), this.AttributeComponent.AddListener(ENERGY_STAR, this.q0C), this
            .AttributeComponent.AddListener(ENERGY_R2, this.dep)
    }
    ymp() {
        var t = this.iHr;
        if (this.iHr = this.TagComponent?.HasTag(-611340180) ? PCT_STAR_BAR_BUFFID2 : PCT_STAR_BAR_BUFFID1,
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 更新buffId", ["", this.iHr]), t !==
            this.iHr) {
            var i = (i, s) => {
                    for (let t = 0; t < i.length; t++) i[t].SetUIActive(t < s)
                },
                s = this.iHr === PCT_STAR_BAR_BUFFID2;
            i(this.aep, s ? 5 : 3), i(this.hep, s ? 5 : 3);
            for (const h of this.$Op) h.SetUIActive(s);
            this.cep(this.AttributeComponent.GetCurrentValue(ENERGY_STAR))
        }
        i = this.RoleData?.EntityHandle?.Entity;
        i && (0 !== t && AbilityEvent_1.AbilityEvent.Remove(i, 4, t, this.W0C), AbilityEvent_1.AbilityEvent.Add(
            i, 4, this.iHr, this.W0C)), this.$0C = void 0, this.G0C()
    }
    cep(i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 RefreshStarItems");
        var s = 0 === this._ii ? this.aep : this.hep;
        for (let t = 0; t < s.length; t++) {
            var h = s[t];
            t < i ? h.IsUIActiveSelf() || h.SetUIActive(!0) : h.SetUIActive(!1)
        }
    }
    mep(t) {
        t /= this.AttributeComponent.GetCurrentValue(ENERGY_R2_MAX);
        this.lep.SetFillAmount(t), 1 <= t && this.Cep < 1 && this.PlayTweenAnim(11), this.Cep = t
    }
    OnBarPercentChanged() {
        var t = this.PercentMachine.GetCurPercent();
        0 === this._ii ? (1 <= t && this.pep < 1 && this.PlayTweenAnim(9), this.L0C.RefreshSlotKeyEnable(0 < t),
            this.pep = t) : this.b0C.RefreshSlotKeyEnable(0 < t)
    }
    _Oe(t = !1) {
        this.TagComponent.HasTag(-667955792) ? this.Owt(0, t) : this.Owt(1, t)
    }
    Owt(t, i = !1) {
        t === this._ii && !i || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 状态改变", ["ste",
                t
            ], ["self", this.RootItem.IsUIActiveSelf()], ["parentx", this.RootItem
                .IsUIActiveInHierarchy()
            ]), this._ii = t, this.p4u = this.GetSprite(0 === t ? 1 : 5), this._ep = this.GetItem(0 === t ?
                14 : 16), i = this.GetItem(0 === t ? 13 : 15), this.uep = i.GetParentAsUIItem()
            .Width, this.G0C(), this.cep(this.AttributeComponent.GetCurrentValue(ENERGY_STAR)), i = this
            .PercentMachine.GetCurPercent(), 0 === t ? this.L0C.RefreshSlotKeyEnable(0 < i, !0) : (this.b0C
                .RefreshSlotKeyEnable(0 < i, !0), this.mep(this.AttributeComponent.GetCurrentValue(
                    ENERGY_R2))))
    }
    G0C(t = 0) {
        this.j0C = this.TagComponent.HasTag(-1112646384) || this.TagComponent.HasTag(930340490), this.j0C || (
            this.$0C = this.BuffComponent?.GetBuffById(this.iHr), this.$0C && this.$0C.IsValid() && (this
                .j0C = !0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96,
            "达妮娅能量条 RefreshStarState", ["", this.j0C]), this.j0C && this.z0C()
    }
    z0C() {
        var t;
        this.j0C && (this.$0C && this.$0C.IsValid() || (this.$0C = this.BuffComponent?.GetBuffById(this.iHr)),
            this.$0C && this.$0C.IsActive() ? (t = 1 - ((t = this.$0C.GetRemainPeriod() ?? 0) < 0 ? 0 :
                    MathUtils_1.MathUtils.SafeDivide(t, this.$0C.Period)), this.p4u.SetFillAmount(t), this
                ._ep.IsUIActiveSelf() ? (this._ep.SetAnchorOffsetX(this.uep * t), t <= 0 && this._ep
                    .SetUIActive(!1)) : 0 < t && this._ep.SetUIActive(!0), this.vep = !0) : this.vep && (
                this.vep = !1, this.p4u.SetFillAmount(0), this._ep.SetUIActive(!1)))
    }
    Tick(t) {
        super.Tick(t), this.L0C?.Tick(t), this.b0C?.Tick(t), this.z0C()
    }
    OnBeforeDestroy() {
        this.aep.length = 0, this.hep.length = 0;
        var t = this.RoleData?.EntityHandle?.Entity;
        t && AbilityEvent_1.AbilityEvent.Remove(t, 4, this.iHr, this.W0C), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarDaniya = SpecialEnergyBarDaniya;
//# sourceMappingURL=SpecialEnergyBarDaniya.js.map
