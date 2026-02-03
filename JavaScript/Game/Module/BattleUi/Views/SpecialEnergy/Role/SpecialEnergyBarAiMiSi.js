"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarAiMiSi = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarKeyItem_1 = require("../SpecialEnergyBarKeyItem"),
    SpecialEnergyBarAiMiSiSlot_1 = require("./SpecialEnergyBarAiMiSiSlot"),
    SUB_CONFIG_ID = 121001,
    modeTag = 1140274167,
    burstTag = -844145458;
class SpecialEnergyBarAiMiSi extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.sdm = void 0, this.pMc = void 0, this.bst = void 0, this.p2a = 0, this.adm = !1, this.hdm = -1, this.C6g = void 0, this.Nml = !1, this.zlc = 0, this.uFg = !1, this.p6g = !1, this.bIu = !1, this.x9g = [], this.tqt = [], this.B9g = !1, this.k9g = void 0, this._dm = (t, i) => {
            this.adm = i, this.WOg()
        }, this.cFg = (t, i) => {
            this.uFg = i, this.dFg()
        }, this.qju = (t, i) => {
            this.p6g !== i && (this.p6g = i, this.v6g())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UITexture],
            [18, UE.UITexture],
            [19, UE.UITexture],
            [20, UE.UITexture],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem]
        ]
    }
    OnInitData() {
        this.sdm = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(SUB_CONFIG_ID), this.MaxAttributeId = this.sdm.MaxAttributeId, this.AttributeId = this.sdm.AttributeId
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(this.sdm.KeyEnableTagId, this._dm), this.ListenForTagAddOrRemoveChanged(modeTag, this.cFg), this.ListenForTagAddOrRemoveChanged(burstTag, this.qju)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), t.push(this.InitKeyItem(this.GetItem(25))), await Promise.all(t)
    }
    async InitBarItem() {
        this.pMc = new SpecialEnergyBarAiMiSiSlot_1.SpecialEnergyBarAiMiSiSlot, this.pMc.InitData(this.RoleData, this.Config), this.pMc.ForceHideBottomLine = !0, await this.pMc.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    async InitKeyItem(t) {
        Info_1.Info.IsInTouch() || (this.KeyItem = new SpecialEnergyBarKeyItem_1.SpecialEnergyBarKeyItem, this.KeyItem.SetConfig(this.sdm), await this.KeyItem.CreateThenShowByResourceIdAsync("UiItem_EnergyBarHotKey", t))
    }
    OnStart() {
        for (let t = 4; t <= 16; t++) this.InitTweenAnim(t);
        this.x9g.length = 0;
        for (let t = this.tqt.length = 0; t < 4; t++) this.x9g.push(this.GetTexture(17 + t)), this.tqt.push(this.GetItem(21 + t));
        this.PlayTweenAnim(4), this.C6g = this.GetTexture(3), this._Oe(!0), this.QOg(!0), this.aqe(!0)
    }
    OnBeforeShow() {
        super.OnBeforeShow()
    }
    OnBeforeDestroy() {
        this.q9g(), super.OnBeforeDestroy()
    }
    ClearAllTweenAnim() {
        this.StopTweenAnim(13), super.ClearAllTweenAnim()
    }
    QOg(s = !1) {
        if (this.C6g) {
            let t = 0,
                i = !1;
            this.adm && (this.bst && this.BuffComponent?.GetBuffByHandle(this.p2a) || this.tst(), this.bst) && (t = this.bst.GetRemainDuration() / this.bst.Duration, i = this.bst.GetRemainDuration() < this.sdm.ExtraFloatParams[0]), this.bMc(i), t === this.hdm && !s || (this.hdm = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "爱弥斯能量条 底部进度条百分比", ["", t]), this.C6g.SetFillAmount(t))
        }
    }
    bMc(t) {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(13) : (this.StopTweenAnim(13), this.PlayTweenAnim(14)))
    }
    _Oe(t = 0) {
        this.adm = this.TagComponent?.HasTag(this.sdm.KeyEnableTagId) ?? !1, this.uFg = this.TagComponent?.HasTag(modeTag) ?? !1, this.p6g = this.TagComponent?.HasTag(burstTag) ?? !1, this.WOg(), this.dFg(), this.v6g()
    }
    WOg() {
        this.bst = void 0, this.adm ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "爱弥斯能量条 进入一段大"), this.StopTweenAnim(12), this.StopTweenAnim(15), this.PlayTweenAnim(11)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "爱弥斯能量条 退出一段大"), this.StopTweenAnim(11), this.bIu && (this.bIu = !1, this.StopTweenAnim(10), this.PlayTweenAnim(15)), this.PlayTweenAnim(12))
    }
    dFg() {
        this.pMc && (this.uFg ? this.pMc.SetBarColor(0) : this.pMc.SetBarColor(1))
    }
    v6g() {
        this.p6g && (this.bIu = !0, this.PlayTweenAnim(10)), this.GetItem(25)?.SetUIActive(this.p6g), this.pMc?.SetKeyVisible(!this.p6g)
    }
    aqe(t = !1) {
        var i = Math.round(4 * this.PercentMachine.GetTargetPercent());
        if (this.zlc !== i || t) {
            if (i <= 0) t ? this.O9g() : (4 <= this.zlc && this.bIu ? this.PlayTweenAnim(5) : this.PlayTweenAnim(16), this.B9g = !0, this.G9g());
            else if (i > this.zlc) {
                this.B9g && (this.B9g = !1, this.StopTweenAnim(16)), this.zlc <= 0 && this.O9g();
                for (let t = this.zlc; t < i; t++) this.PlayTweenAnim(6 + t)
            } else {
                this.O9g();
                for (let t = 0; t < i; t++) this.PlayTweenAnim(6 + t)
            }
            this.zlc = i
        }
    }
    G9g() {
        this.q9g(), this.k9g = TimerSystem_1.TimerSystem.Delay(() => {
            this.F9g(), this.k9g = void 0
        }, 250)
    }
    q9g() {
        this.k9g && (TimerSystem_1.TimerSystem.Has(this.k9g) && TimerSystem_1.TimerSystem.Remove(this.k9g), this.k9g = void 0)
    }
    O9g() {
        this.q9g(), this.F9g()
    }
    F9g() {
        for (const t of this.tqt) t.SetUIActive(!1);
        for (const i of this.x9g) i.SetAlpha(1)
    }
    OnBarPercentChanged() {
        this.aqe()
    }
    Tick(t) {
        super.Tick(t), this.pMc?.Tick(t), this.QOg()
    }
    tst() {
        this.sdm?.BuffId ? (this.bst || (this.bst = this.BuffComponent?.GetBuffById(this.sdm.BuffId)), this.p2a = this.bst?.Handle ?? 0) : (this.bst = void 0, this.p2a = 0)
    }
}
exports.SpecialEnergyBarAiMiSi = SpecialEnergyBarAiMiSi;
//# sourceMappingURL=SpecialEnergyBarAiMiSi.js.map