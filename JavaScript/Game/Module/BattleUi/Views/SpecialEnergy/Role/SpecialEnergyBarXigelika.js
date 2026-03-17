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
        super(...arguments), this.bmC = new Array(4).fill(!0)
    }
    SwitchKeyItem(t) {
        t && (this.Config = t, this.KeyItem?.SetConfig(t), this.KeyItem?.SwitchToKeyInfoList(this.Config.KeyInfoList), this.ClearAllTagCountChangedCallback(), this.InitKeyEnableTag(), this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), !1))
    }
    SetSegmentVisible(t, i) {
        0 <= t && t < this.bmC.length && this.bmC[t] !== i && (this.bmC[t] = i, this.SlotItemList[t].SetUiActive(i))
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
        super(...arguments), this.$Hf = void 0, this.wmC = new Array(4).fill(!1), this.PmC = new Array(4).fill(!1), this.kvC = new Array(4).fill(-1), this.AmC = new Array(4).fill(!1), this.DmC = new Array(4).fill(!1), this.qvC = new Array(2).fill(!1), this.UmC = [], this.wZt = [], this.OvC = !1, this.GvC = void 0, this.rRC = !1, this.oRC = (t, i) => {
            i || (this.rRC = !0)
        }, this.lEC = (t, i, s) => {
            this.OmC(), this.FmC()
        }, this.BmC = (t, i, s) => {
            this.kmC()
        }, this.qmC = () => {
            this.OmC(), this.FmC()
        }, this.GmC = () => {
            this.OmC(), this.FmC()
        }, this.$TC = 0, this.jmC = 0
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
    WmC() {
        this.TagComponent.HasTag(-1351112970) ? this.$Hf?.SwitchKeyItem(this.wZt[1]) : this.$Hf?.SwitchKeyItem(this.wZt[0])
    }
    KmC(i, s) {
        for (let t = 0; t < s.length; t++) i[t] = this.TagComponent.HasTag(s[t])
    }
    OnStart() {
        for (let t = 1; t <= 8; t++) this.UmC.push(this.GetItem(t));
        for (let t = 12; t <= 24; t++) this.InitTweenAnim(t);
        this.KmC(this.wmC, locTagA), this.KmC(this.PmC, locTagB), this.KmC(this.AmC, locUsedTagA), this.KmC(this.DmC, locUsedTagB), this.OmC(), this.FmC(), this.kmC(), 0 === this.PercentMachine.GetCurPercent() && (this.TweenAnimPlayer.StopAll(), this.TweenAnimPlayer.PlayTweenAnim(12)), this.WmC()
    }
    FvC() {
        this.GvC && TimerSystem_1.GameplayTimerSystem.Has(this.GvC) && TimerSystem_1.GameplayTimerSystem.Remove(this.GvC), this.GvC = void 0
    }
    QmC(t, e, h) {
        t.forEach((t, s) => {
            this.ListenForTagAddOrRemoveChanged(t, (t, i) => {
                e[s] = i, this.OvC || (this.OvC = !0, this.GvC = TimerSystem_1.GameplayTimerSystem.Next(() => {
                    this.OvC = !1, this.FvC(), h()
                }))
            })
        })
    }
    AddEvents() {
        super.AddEvents(), this.QmC(locTagA, this.wmC, this.qmC), this.QmC(locTagB, this.PmC, this.qmC), this.QmC(locUsedTagA, this.AmC, this.GmC), this.QmC(locUsedTagB, this.DmC, this.GmC), this.ListenForAttributeChanged(ENERGY_B_ATTR_ID, this.lEC), this.ListenForAttributeChanged(ENERGY_C_ATTR_ID, this.BmC), this.ListenForAttributeChanged(ENERGY_C_MAX_ATTR_ID, this.BmC), this.ListenForTagAddOrRemoveChanged(-1351112970, (t, i) => {
            this.WmC(), i || this.TweenAnimPlayer?.PlayTweenAnim(23)
        }), this.ListenForTagAddOrRemoveChanged(541004825, this.oRC), this.ListenForTagAddOrRemoveChanged(1840708227, this.oRC)
    }
    kmC() {
        var t = this.XmC(),
            i = t <= .5,
            s = i ? 2 * t : 2 * (t - .5);
        this.GetSprite(10).SetUIActive(!i), (i ? this.GetSprite(9) : (this.GetSprite(9).SetFillAmount(1), this.GetSprite(10))).SetFillAmount(s), (t < .5 && .5 === this.$TC || t < 1 && 1 <= this.$TC) && this.PlayTweenAnim(24), this.$TC = t
    }
    YmC() {
        var t = this.AttributeComponent?.GetCurrentValue(ENERGY_B_ATTR_ID) ?? 0,
            i = this.AttributeComponent?.GetCurrentValue(ENERGY_B_MAX_ATTR_ID) ?? 0;
        return i ? t / i : 0
    }
    XmC() {
        var t = this.AttributeComponent?.GetCurrentValue(ENERGY_C_ATTR_ID) ?? 0,
            i = this.AttributeComponent?.GetCurrentValue(ENERGY_C_MAX_ATTR_ID) ?? 0;
        return i ? t / i : 0
    }
    OmC() {
        var s = this.wmC,
            e = this.PmC,
            h = this.AmC,
            r = this.DmC,
            a = (s[0] || e[0]) && (s[1] || e[1]),
            _ = (s[2] || e[2]) && (s[3] || e[3]);
        let o = !1;
        for (let i = 0; i < 4; i++) {
            var n, l, T, c = this.kvC[i];
            let t = s[i] ? 0 : e[i] ? 1 : -1;
            (i <= 1 && a || 1 < i && _) && (t += 2), h[i] ? t = 4 : r[i] && (t = 5), 0 <= t ? (this.UmC[2 * i].SetUIActive(t % 2 == 0), this.UmC[2 * i + 1].SetUIActive(t % 2 == 1), c < 0 && 0 <= t && t < 2 && this.TweenAnimPlayer?.PlayTweenAnim(13 + i), T = c !== t && (0 === i && !a || 2 === i && !_), n = c !== t && c < 2 && (0 === i && a || 2 === i && _), l = c !== t && i % 2 == 0, c = c !== t && i % 2 == 1, T = T || n || c || o || this.rRC, o = l, T && 2 <= t && t <= 3 && this.TweenAnimPlayer?.PlayTweenAnim(17 + i)) : (this.UmC[2 * i].SetUIActive(!1), this.UmC[2 * i + 1].SetUIActive(!1)), this.kvC[i] = t
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "西格莉卡能量条 图标", ["state", this.kvC], ["2fx", this.rRC], ["sunIcon", s], ["moonIcon", e], ["sunHead", h], ["moonHead", r]), this.rRC = !1
    }
    FmC() {
        var i = this.AmC,
            s = this.DmC;
        let e = 0;
        for (let t = 0; t < 4; t++) i[t] && s[t] && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, "西格莉卡能量条 日月灵都是已用状态"), e += i[t] || s[t] ? 1 : 0, this.$Hf.SetSegmentVisible(t, !(i[t] || s[t]));
        var t = this.YmC(),
            h = (i[0] || s[0]) && (i[1] || s[1]) && .5 <= t,
            r = (i[2] || s[2]) && (i[3] || s[3]) && 1 <= t;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "西格莉卡能量条 日月灵", ["v", e], ["pct64", t]), h ? this.qvC[0] || (this.TweenAnimPlayer?.PlayTweenAnim(21), this.qvC[0] = !0) : this.qvC[0] = !1, r ? this.qvC[1] || (this.TweenAnimPlayer?.PlayTweenAnim(22), this.qvC[1] = !0) : this.qvC[1] = !1, this.GetItem(25).SetUIActive(.5 <= t), this.GetItem(26).SetUIActive(.5 <= t), this.GetItem(27).SetUIActive(1 <= t), 0 === e && 0 < this.jmC && (this.TweenAnimPlayer?.StopAllBut([23]), this.TweenAnimPlayer?.PlayTweenAnim(12)), this.jmC = e
    }
    ClearAllTweenAnim() {
        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    Tick(t) {
        super.Tick(t), this.$Hf?.Tick(t)
    }
    OnBeforeDestroy() {
        this.UmC.length = 0, this.FvC(), super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarXigelika = SpecialEnergyBarXigelika;
//# sourceMappingURL=SpecialEnergyBarXigelika.js.map