"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarXigelika = exports.SpecialEnergyBarXigelikaSlot = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarXigelikaSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.PCC = new Array(4).fill(!0)
    }
    SwitchKeyItem(t) {
        t && (this.Config = t, this.KeyItem?.SetConfig(t), this.KeyItem?.SwitchToKeyInfoList(this.Config.KeyInfoList), this.ClearAllTagCountChangedCallback(), this.InitKeyEnableTag(), this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), !1))
    }
    SetSegmentVisible(t, i) {
        0 <= t && t < this.PCC.length && this.PCC[t] !== i && (this.PCC[t] = i, this.SlotItemList[t].SetUiActive(i))
    }
}
exports.SpecialEnergyBarXigelikaSlot = SpecialEnergyBarXigelikaSlot;
const BTN_E_CONFIG = 141201,
    ENERGY_B_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2,
    ENERGY_B_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max,
    ENERGY_C_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3,
    ENERGY_C_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3Max,
    locTagA = [-1024251437, -1507283505, 2061268015, 1811296088],
    locTagB = [1776983819, 1539739062, -1024386384, 14710215],
    locUsedTagA = [146581603, 1138767107, -28863205, -1327297476],
    locUsedTagB = [237349685, 1007378404, 382975799, 227367423];
class SpecialEnergyBarXigelika extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.$Hf = void 0, this.ACC = new Array(4).fill(!1), this.DCC = new Array(4).fill(!1), this.RbC = new Array(4).fill(-1), this.UCC = new Array(4).fill(!1), this.xCC = new Array(4).fill(!1), this.LbC = new Array(2).fill(!1), this.BCC = [], this.wZt = [], this.xMC = !1, this.BMC = void 0, this.kZC = !1, this.qZC = (t, i) => {
            i || (this.kZC = !0)
        }, this.$2C = (t, i, s) => {
            this.FCC(), this.VCC()
        }, this.qCC = (t, i, s) => {
            this.OCC()
        }, this.GCC = () => {
            this.FCC(), this.VCC()
        }, this.NCC = () => {
            this.FCC(), this.VCC()
        }, this.eXC = 0, this.WCC = 0
    }
    OnRegisterComponent() {
        var i = new Map([
            [9, UE.UISprite],
            [10, UE.UISprite],
            [11, UE.UISprite]
        ]);
        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 28; ++t) this.ComponentRegisterInfos.push([t, i.get(t) ?? UE.UIItem])
    }
    async OnBeforeStartAsync() {
        this.wZt.push(this.Config), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(BTN_E_CONFIG));
        var t = [];
        t.push(this.InitBarItem1()), await Promise.all(t)
    }
    async InitBarItem1() {
        this.$Hf = new SpecialEnergyBarXigelikaSlot, this.$Hf.InitData(this.RoleData, this.Config), this.$Hf.ForceHideBottomLine = !0, await this.$Hf.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    QCC() {
        this.TagComponent.HasTag(-1351112970) ? this.$Hf?.SwitchKeyItem(this.wZt[1]) : this.$Hf?.SwitchKeyItem(this.wZt[0])
    }
    EgC(i, s) {
        for (let t = 0; t < s.length; t++) i[t] = this.TagComponent.HasTag(s[t])
    }
    OnStart() {
        for (let t = 1; t <= 8; t++) this.BCC.push(this.GetItem(t));
        for (let t = 12; t <= 24; t++) this.InitTweenAnim(t);
        this.EgC(this.ACC, locTagA), this.EgC(this.DCC, locTagB), this.EgC(this.UCC, locUsedTagA), this.EgC(this.xCC, locUsedTagB), this.FCC(), this.VCC(), this.OCC(), 0 === this.PercentMachine.GetCurPercent() && (this.TweenAnimPlayer.StopAll(), this.TweenAnimPlayer.PlayTweenAnim(12)), this.QCC()
    }
    GMC() {
        this.BMC && TimerSystem_1.GameplayTimerSystem.Has(this.BMC) && TimerSystem_1.GameplayTimerSystem.Remove(this.BMC), this.BMC = void 0
    }
    SgC(t, e, h) {
        t.forEach((t, s) => {
            this.ListenForTagAddOrRemoveChanged(t, (t, i) => {
                e[s] = i, this.xMC || (this.xMC = !0, this.BMC = TimerSystem_1.GameplayTimerSystem.Next(() => {
                    this.xMC = !1, this.GMC(), h()
                }))
            })
        })
    }
    AddEvents() {
        super.AddEvents(), this.SgC(locTagA, this.ACC, this.GCC), this.SgC(locTagB, this.DCC, this.GCC), this.SgC(locUsedTagA, this.UCC, this.NCC), this.SgC(locUsedTagB, this.xCC, this.NCC), this.ListenForAttributeChanged(ENERGY_B_ATTR_ID, this.$2C), this.ListenForAttributeChanged(ENERGY_C_ATTR_ID, this.qCC), this.ListenForAttributeChanged(ENERGY_C_MAX_ATTR_ID, this.qCC), this.ListenForTagAddOrRemoveChanged(-1351112970, (t, i) => {
            this.QCC(), i || this.TweenAnimPlayer?.PlayTweenAnim(23)
        }), this.ListenForTagAddOrRemoveChanged(541004825, this.qZC), this.ListenForTagAddOrRemoveChanged(1840708227, this.qZC)
    }
    OCC() {
        var t = this.XCC(),
            i = t <= .5,
            s = i ? 2 * t : 2 * (t - .5);
        this.GetSprite(10).SetUIActive(!i), (i ? this.GetSprite(9) : (this.GetSprite(9).SetFillAmount(1), this.GetSprite(10))).SetFillAmount(s), (t < .5 && .5 === this.eXC || t < 1 && 1 <= this.eXC) && this.PlayTweenAnim(24), this.eXC = t
    }
    YCC() {
        var t = this.AttributeComponent?.GetCurrentValue(ENERGY_B_ATTR_ID) ?? 0,
            i = this.AttributeComponent?.GetCurrentValue(ENERGY_B_MAX_ATTR_ID) ?? 0;
        return i ? t / i : 0
    }
    XCC() {
        var t = this.AttributeComponent?.GetCurrentValue(ENERGY_C_ATTR_ID) ?? 0,
            i = this.AttributeComponent?.GetCurrentValue(ENERGY_C_MAX_ATTR_ID) ?? 0;
        return i ? t / i : 0
    }
    FCC() {
        var s = this.ACC,
            e = this.DCC,
            h = this.UCC,
            r = this.xCC,
            a = (s[0] || e[0]) && (s[1] || e[1]),
            _ = (s[2] || e[2]) && (s[3] || e[3]);
        let o = !1;
        for (let i = 0; i < 4; i++) {
            var n, l, T, c = this.RbC[i];
            let t = s[i] ? 0 : e[i] ? 1 : -1;
            (i <= 1 && a || 1 < i && _) && (t += 2), h[i] ? t = 4 : r[i] && (t = 5), 0 <= t ? (this.BCC[2 * i].SetUIActive(t % 2 == 0), this.BCC[2 * i + 1].SetUIActive(t % 2 == 1), c < 0 && 0 <= t && t < 2 && this.TweenAnimPlayer?.PlayTweenAnim(13 + i), T = c !== t && (0 === i && !a || 2 === i && !_), n = c !== t && c < 2 && (0 === i && a || 2 === i && _), l = c !== t && i % 2 == 0, c = c !== t && i % 2 == 1, T = T || n || c || o || this.kZC, o = l, T && 2 <= t && t <= 3 && this.TweenAnimPlayer?.PlayTweenAnim(17 + i)) : (this.BCC[2 * i].SetUIActive(!1), this.BCC[2 * i + 1].SetUIActive(!1)), this.RbC[i] = t
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "西格莉卡能量条 图标", ["state", this.RbC], ["2fx", this.kZC], ["sunIcon", s], ["moonIcon", e], ["sunHead", h], ["moonHead", r]), this.kZC = !1
    }
    VCC() {
        var i = this.UCC,
            s = this.xCC;
        let e = 0;
        for (let t = 0; t < 4; t++) i[t] && s[t] && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, "西格莉卡能量条 日月灵都是已用状态"), e += i[t] || s[t] ? 1 : 0, this.$Hf.SetSegmentVisible(t, !(i[t] || s[t]));
        var t = this.YCC(),
            h = (i[0] || s[0]) && (i[1] || s[1]) && .5 <= t,
            r = (i[2] || s[2]) && (i[3] || s[3]) && 1 <= t;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "西格莉卡能量条 日月灵", ["v", e], ["pct64", t]), h ? this.LbC[0] || (this.TweenAnimPlayer?.PlayTweenAnim(21), this.LbC[0] = !0) : this.LbC[0] = !1, r ? this.LbC[1] || (this.TweenAnimPlayer?.PlayTweenAnim(22), this.LbC[1] = !0) : this.LbC[1] = !1, this.GetItem(25).SetUIActive(.5 <= t), this.GetItem(26).SetUIActive(.5 <= t), this.GetItem(27).SetUIActive(1 <= t), 0 === e && 0 < this.WCC && (this.TweenAnimPlayer?.StopAllBut([23]), this.TweenAnimPlayer?.PlayTweenAnim(12)), this.WCC = e
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    Tick(t) {
        super.Tick(t), this.$Hf?.Tick(t)
    }
    OnBeforeDestroy() {
        this.BCC.length = 0, this.GMC(), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarXigelika = SpecialEnergyBarXigelika;
//# sourceMappingURL=SpecialEnergyBarXigelika.js.map