"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarDaniya = exports.SpecialEnergyBarDaniyaSlot = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    AbilityEvent_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/AbilityEvent"),
    CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarDaniyaSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.StateA = !1, this.SZC = !1
    }
    GetKeyEnable() {
        return this.SZC
    }
    RefreshSlotKeyEnable(t, i = !1) {
        t === this.SZC && !i || (this.SZC = t, this.KeyItem?.RefreshKeyEnable(t, i))
    }
    RefreshBarPercent(t = !1) {
        var i = this.PercentMachine.GetCurPercent(),
            s = this.GetKeyEnable();
        for (let t = 0; t < this.SlotItemList.length; t++) {
            var h = this.SlotItemList[t],
                e = i * this.SlotNum - t;
            this.StateA ? (h.UpdatePercent(e, 1 <= i), h.SetBarPercent(e)) : (h.UpdatePercentWithFullEffect(e, e % 1.001 * .41, !1), h.UpdatePercent(e, !1))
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
        super(...arguments), this.tgC = void 0, this.igC = void 0, this._ii = 0, this.FKC = [], this.NKC = [], this.Jmp = [], this.VKC = void 0, this.p4u = void 0, this.HKC = void 0, this.jKC = 1, this.iHr = 0, this.hgC = (t, i) => {
            this._Oe()
        }, this.QQC = (t, i) => {
            i && (i = -691094278 === t ? 10 : 12, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 OnPlayAnim", ["10:ToB,12:ToA", i]), this.PlayTweenAnim(i))
        }, this.ugC = (t, i, s) => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 能量64", ["", i]), this.$KC(i)
        }, this.Dop = (t, i) => {
            this.xop()
        }, this.WKC = (t, i, s) => {
            this.KKC(i)
        }, this.cgC = (t, i) => {
            this.dgC()
        }, this.YKC = 0, this.zKC = 0, this.pgC = !1, this.vgC = void 0, this.ygC = (t, i) => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 星针", ["buffId", t]), this.dgC()
        }, this.JKC = !1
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
        this.tgC = new SpecialEnergyBarDaniyaSlot, this.tgC.InitData(this.RoleData, this.Config), this.tgC.ForceHideBottomLine = !0, this.tgC.StateA = !0, await this.tgC.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    async InitBarItem2() {
        this.igC = new SpecialEnergyBarDaniyaSlot;
        var t = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(CONFIG_INFO_B);
        this.igC.InitData(this.RoleData, t), this.igC.ForceHideBottomLine = !0, await this.igC.InitByActorAsync(this.GetItem(4).GetOwner())
    }
    BP_(i, t, s) {
        var h = this.GetItem(t),
            e = this.GetItem(s);
        i.push(h);
        for (let t = 2; t <= 5; t++) {
            var r = LguiUtil_1.LguiUtil.DuplicateActor(h.GetOwner(), e).GetComponentByClass(UE.UIItem.StaticClass());
            i.push(r)
        }
    }
    OnStart() {
        this.BP_(this.FKC, 3, 2), this.BP_(this.NKC, 8, 7);
        for (let t = 17; t <= 20; t++) this.Jmp.push(this.GetItem(t));
        for (let t = 9; t <= 12; t++) this.InitTweenAnim(t);
        this.VKC = this.GetSprite(6), this._Oe(!0), this.pgC && this.JKC || (this.p4u.SetFillAmount(0), this.HKC.SetUIActive(!1)), this.PlayTweenAnim(0 === this._ii ? 12 : 10)
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(-667955792, this.hgC), this.ListenForTagAddOrRemoveChanged(-1858618066, this.hgC), this.ListenForTagAddOrRemoveChanged(-691094278, this.QQC), this.ListenForTagAddOrRemoveChanged(1295960075, this.QQC), this.ListenForTagAddOrRemoveChanged(-611340180, this.Dop), this.xop(), this.ListenForTagAddOrRemoveChanged(-1112646384, this.cgC), this.ListenForTagAddOrRemoveChanged(930340490, this.cgC), this.AttributeComponent.AddListener(ENERGY_STAR, this.ugC), this.AttributeComponent.AddListener(ENERGY_R2, this.WKC)
    }
    xop() {
        var t = this.iHr;
        if (this.iHr = this.TagComponent?.HasTag(-611340180) ? PCT_STAR_BAR_BUFFID2 : PCT_STAR_BAR_BUFFID1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 更新buffId", ["", this.iHr]), t !== this.iHr) {
            var i = (i, s) => {
                    for (let t = 0; t < i.length; t++) i[t].SetUIActive(t < s)
                },
                s = this.iHr === PCT_STAR_BAR_BUFFID2;
            i(this.FKC, s ? 5 : 3), i(this.NKC, s ? 5 : 3);
            for (const h of this.Jmp) h.SetUIActive(s);
            this.$KC(this.AttributeComponent.GetCurrentValue(ENERGY_STAR))
        }
        i = this.RoleData?.EntityHandle?.Entity;
        i && (0 !== t && AbilityEvent_1.AbilityEvent.Remove(i, 3, t, this.ygC), AbilityEvent_1.AbilityEvent.Add(i, 3, this.iHr, this.ygC)), this.vgC = void 0, this.dgC()
    }
    $KC(i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 RefreshStarItems");
        var s = 0 === this._ii ? this.FKC : this.NKC;
        for (let t = 0; t < s.length; t++) {
            var h = s[t];
            t < i ? h.IsUIActiveSelf() || h.SetUIActive(!0) : h.SetUIActive(!1)
        }
    }
    KKC(t) {
        t /= this.AttributeComponent.GetCurrentValue(ENERGY_R2_MAX);
        this.VKC.SetFillAmount(t), 1 <= t && this.YKC < 1 && this.PlayTweenAnim(11), this.YKC = t
    }
    OnBarPercentChanged() {
        var t = this.PercentMachine.GetCurPercent();
        0 === this._ii ? (1 <= t && this.zKC < 1 && this.PlayTweenAnim(9), this.tgC.RefreshSlotKeyEnable(0 < t), this.zKC = t) : this.igC.RefreshSlotKeyEnable(0 < t)
    }
    _Oe(t = !1) {
        this.TagComponent.HasTag(-667955792) ? this.Owt(0, t) : this.Owt(1, t)
    }
    Owt(t, i = !1) {
        t === this._ii && !i || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 状态改变", ["ste", t], ["self", this.RootItem.IsUIActiveSelf()], ["parentx", this.RootItem.IsUIActiveInHierarchy()]), this._ii = t, this.p4u = this.GetSprite(0 === t ? 1 : 5), this.HKC = this.GetItem(0 === t ? 14 : 16), i = this.GetItem(0 === t ? 13 : 15), this.jKC = i.GetParentAsUIItem().Width, this.dgC(), this.$KC(this.AttributeComponent.GetCurrentValue(ENERGY_STAR)), i = this.PercentMachine.GetCurPercent(), 0 === t ? this.tgC.RefreshSlotKeyEnable(0 < i, !0) : (this.igC.RefreshSlotKeyEnable(0 < i, !0), this.KKC(this.AttributeComponent.GetCurrentValue(ENERGY_R2))))
    }
    dgC(t = 0) {
        this.pgC = this.TagComponent.HasTag(-1112646384) || this.TagComponent.HasTag(930340490), this.pgC || (this.vgC = this.BuffComponent?.GetBuffById(this.iHr), this.vgC && this.vgC.IsValid() && (this.pgC = !0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "达妮娅能量条 RefreshStarState", ["", this.pgC]), this.pgC && this.TgC()
    }
    TgC() {
        var t;
        this.pgC && (this.vgC && this.vgC.IsValid() || (this.vgC = this.BuffComponent?.GetBuffById(this.iHr)), this.vgC && this.vgC.IsActive() ? (t = 1 - ((t = this.vgC.GetRemainPeriod() ?? 0) < 0 ? 0 : MathUtils_1.MathUtils.SafeDivide(t, this.vgC.Period)), this.p4u.SetFillAmount(t), this.HKC.IsUIActiveSelf() ? (this.HKC.SetAnchorOffsetX(this.jKC * t), t <= 0 && this.HKC.SetUIActive(!1)) : 0 < t && this.HKC.SetUIActive(!0), this.JKC = !0) : this.JKC && (this.JKC = !1, this.p4u.SetFillAmount(0), this.HKC.SetUIActive(!1)))
    }
    Tick(t) {
        super.Tick(t), this.tgC?.Tick(t), this.igC?.Tick(t), this.TgC()
    }
    OnBeforeDestroy() {
        this.FKC.length = 0, this.NKC.length = 0;
        var t = this.RoleData?.EntityHandle?.Entity;
        t && AbilityEvent_1.AbilityEvent.Remove(t, 3, this.iHr, this.ygC), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarDaniya = SpecialEnergyBarDaniya;
//# sourceMappingURL=SpecialEnergyBarDaniya.js.map