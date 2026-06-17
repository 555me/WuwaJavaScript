"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarXigelika = exports.SpecialEnergyBarXigelikaSlot = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarXigelikaSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.iyC = new Array(4)
            .fill(!0)
    }
    SwitchKeyItem(t) {
        t && (this.Config = t, this.KeyItem?.SetConfig(t), this.KeyItem?.SwitchToKeyInfoList(this.Config
                .KeyInfoList), this.ClearAllTagCountChangedCallback(), this.InitKeyEnableTag(), this.KeyItem
            ?.RefreshKeyEnable(this.GetKeyEnable(), !1))
    }
    SetSegmentVisible(t, i) {
        0 <= t && t < this.iyC.length && this.iyC[t] !== i && (this.iyC[t] = i, this.SlotItemList[t]
            .SetUiActive(i))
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
        super(...arguments), this.$Hf = void 0, this.ryC = new Array(4)
            .fill(!1), this.oyC = new Array(4)
            .fill(!1), this.MDC = new Array(4)
            .fill(-1), this.nyC = new Array(4)
            .fill(!1), this.syC = new Array(4)
            .fill(!1), this.EDC = new Array(2)
            .fill(!1), this.ayC = [], this.wZt = [], this.RRC = !1, this.LRC = void 0, this.Clp = !1, this.plp =
            (t, i) => {
                i || (this.Clp = !0)
            }, this.mNC = (t, i, s) => {
                this.cyC(), this.myC()
            }, this.lyC = (t, i, s) => {
                this._yC()
            }, this.uyC = () => {
                this.cyC(), this.myC()
            }, this.dyC = () => {
                this.cyC(), this.myC()
            }, this.Ntp = 0, this.pyC = 0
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
        this.wZt.push(this.Config), this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData
            .GetSpecialEnergyBarInfo(BTN_E_CONFIG));
        var t = [];
        t.push(this.InitBarItem1()), await Promise.all(t)
    }
    async InitBarItem1() {
        this.$Hf = new SpecialEnergyBarXigelikaSlot, this.$Hf.InitData(this.RoleData, this.Config), this.$Hf
            .ForceHideBottomLine = !0, await this.$Hf.InitByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    yyC() {
        this.TagComponent.HasTag(-1351112970) ? this.$Hf?.SwitchKeyItem(this.wZt[1]) : this.$Hf?.SwitchKeyItem(
            this.wZt[0])
    }
    X0C(i, s) {
        for (let t = 0; t < s.length; t++) i[t] = this.TagComponent.HasTag(s[t])
    }
    OnStart() {
        for (let t = 1; t <= 8; t++) this.ayC.push(this.GetItem(t));
        for (let t = 12; t <= 24; t++) this.InitTweenAnim(t);
        this.X0C(this.ryC, locTagA), this.X0C(this.oyC, locTagB), this.X0C(this.nyC, locUsedTagA), this.X0C(this
                .syC, locUsedTagB), this.cyC(), this.myC(), this._yC(), 0 === this.PercentMachine
            .GetCurPercent() && (this.TweenAnimPlayer.StopAll(), this.TweenAnimPlayer.PlayTweenAnim(12)), this
            .yyC()
    }
    ARC() {
        this.LRC && TimerSystem_1.GameplayTimerSystem.Has(this.LRC) && TimerSystem_1.GameplayTimerSystem.Remove(
            this.LRC), this.LRC = void 0
    }
    K0C(t, e, h) {
        t.forEach((t, s) => {
            this.ListenForTagAddOrRemoveChanged(t, (t, i) => {
                e[s] = i, this.RRC || (this.RRC = !0, this.LRC = TimerSystem_1
                    .GameplayTimerSystem.Next(() => {
                        this.RRC = !1, this.ARC(), h()
                    }))
            })
        })
    }
    AddEvents() {
        super.AddEvents(), this.K0C(locTagA, this.ryC, this.uyC), this.K0C(locTagB, this.oyC, this.uyC), this
            .K0C(locUsedTagA, this.nyC, this.dyC), this.K0C(locUsedTagB, this.syC, this.dyC), this
            .ListenForAttributeChanged(ENERGY_B_ATTR_ID, this.mNC), this.ListenForAttributeChanged(
                ENERGY_C_ATTR_ID, this.lyC), this.ListenForAttributeChanged(ENERGY_C_MAX_ATTR_ID, this.lyC),
            this.ListenForTagAddOrRemoveChanged(-1351112970, (t, i) => {
                this.yyC(), i || this.TweenAnimPlayer?.PlayTweenAnim(23)
            }), this.ListenForTagAddOrRemoveChanged(541004825, this.plp), this.ListenForTagAddOrRemoveChanged(
                1840708227, this.plp)
    }
    _yC() {
        var t = this.SyC(),
            i = t <= .5,
            s = i ? 2 * t : 2 * (t - .5);
        this.GetSprite(10)
            .SetUIActive(!i), (i ? this.GetSprite(9) : (this.GetSprite(9)
                .SetFillAmount(1), this.GetSprite(10)))
            .SetFillAmount(s), (t < .5 && .5 === this.Ntp || t < 1 && 1 <= this.Ntp) && this.PlayTweenAnim(24),
            this.Ntp = t
    }
    MyC() {
        var t = this.AttributeComponent?.GetCurrentValue(ENERGY_B_ATTR_ID) ?? 0,
            i = this.AttributeComponent?.GetCurrentValue(ENERGY_B_MAX_ATTR_ID) ?? 0;
        return i ? t / i : 0
    }
    SyC() {
        var t = this.AttributeComponent?.GetCurrentValue(ENERGY_C_ATTR_ID) ?? 0,
            i = this.AttributeComponent?.GetCurrentValue(ENERGY_C_MAX_ATTR_ID) ?? 0;
        return i ? t / i : 0
    }
    cyC() {
        var s = this.ryC,
            e = this.oyC,
            h = this.nyC,
            r = this.syC,
            a = (s[0] || e[0]) && (s[1] || e[1]),
            _ = (s[2] || e[2]) && (s[3] || e[3]);
        let o = !1;
        for (let i = 0; i < 4; i++) {
            var n, l, T, c = this.MDC[i];
            let t = s[i] ? 0 : e[i] ? 1 : -1;
            (i <= 1 && a || 1 < i && _) && (t += 2), h[i] ? t = 4 : r[i] && (t = 5), 0 <= t ? (this.ayC[2 * i]
                .SetUIActive(t % 2 == 0), this.ayC[2 * i + 1].SetUIActive(t % 2 == 1), c < 0 && 0 <= t &&
                t < 2 && this.TweenAnimPlayer?.PlayTweenAnim(13 + i), T = c !== t && (0 === i && !a || 2 ===
                    i && !_), n = c !== t && c < 2 && (0 === i && a || 2 === i && _), l = c !== t && i %
                2 == 0, c = c !== t && i % 2 == 1, T = T || n || c || o || this.Clp, o = l, T && 2 <= t &&
                t <= 3 && this.TweenAnimPlayer?.PlayTweenAnim(17 + i)) : (this.ayC[2 * i].SetUIActive(!1),
                this.ayC[2 * i + 1].SetUIActive(!1)), this.MDC[i] = t
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "西格莉卡能量条 图标", ["state", this.MDC], ["2fx", this
            .Clp
        ], ["sunIcon", s], ["moonIcon", e], ["sunHead", h], ["moonHead", r]), this.Clp = !1
    }
    myC() {
        var i = this.nyC,
            s = this.syC;
        let e = 0;
        for (let t = 0; t < 4; t++) i[t] && s[t] && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96,
            "西格莉卡能量条 日月灵都是已用状态"), e += i[t] || s[t] ? 1 : 0, this.$Hf.SetSegmentVisible(t, !(i[t] || s[t]));
        var t = this.MyC(),
            h = (i[0] || s[0]) && (i[1] || s[1]) && .5 <= t,
            r = (i[2] || s[2]) && (i[3] || s[3]) && 1 <= t;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "西格莉卡能量条 日月灵", ["v", e], ["pct64", t]), h ? this
            .EDC[0] || (this.TweenAnimPlayer?.PlayTweenAnim(21), this.EDC[0] = !0) : this.EDC[0] = !1, r ? this
            .EDC[1] || (this.TweenAnimPlayer?.PlayTweenAnim(22), this.EDC[1] = !0) : this.EDC[1] = !1, this
            .GetItem(25)
            .SetUIActive(.5 <= t), this.GetItem(26)
            .SetUIActive(.5 <= t), this.GetItem(27)
            .SetUIActive(1 <= t), 0 === e && 0 < this.pyC && (this.TweenAnimPlayer?.StopAllBut([23]), this
                .TweenAnimPlayer?.PlayTweenAnim(12)), this.pyC = e
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    Tick(t) {
        super.Tick(t), this.$Hf?.Tick(t)
    }
    OnBeforeDestroy() {
        this.ayC.length = 0, this.ARC(), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarXigelika = SpecialEnergyBarXigelika;
//# sourceMappingURL=SpecialEnergyBarXigelika.js.map
