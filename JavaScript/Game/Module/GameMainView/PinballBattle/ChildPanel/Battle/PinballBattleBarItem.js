"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleBarItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    PinballBattleSubController_1 = require("../../../../../KuroSimpleCombat/PB/PinballBattleSubController"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    curBarChargeType = 80,
    maxBarChargeType = 81,
    levelCompList = [0, 1, 2, 3];
class PinballBattleBarItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.zVl = -1, this.xdC = void 0, this.V8C = [], this.BdC = void 0, this.kdC = void 0, this.Ecu = t => {
            t === PinballBattleSubController_1.PINBALL_TEAM_PLAYER_ENTITY_KEY && this.H8C()
        }, this.xpC = (t, e) => {
            this.j8C()
        }, this.$8C = (t, e) => {
            this.j8C()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture]
        ]
    }
    OnStart() {
        this.H8C(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu)
    }
    OnBeforeDestroy() {
        this.UnBindAttrDelegate(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu)
    }
    H8C() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.KscTeamPlayer;
        if (t) {
            var e = t.SkillComp_?.AttrSet_?.Attrs_.Get(maxBarChargeType) ?? 0,
                i = [];
            for (let t = 0; t <= 3; t++) i.push(t * e / 3);
            this.Init(t, i)
        }
    }
    Init(t, e) {
        this.V8C.length = 0, e.forEach(t => this.V8C.push(t));
        var i, e = t.GetSkillComp()?.AttrSet_;
        e && (t = e.Attrs_.Get(curBarChargeType) ?? 0, [t, i] = this.GetBarLevelAndPercent(t), this.x_t(t, i), this.BindAttrDelegate(e))
    }
    BindAttrDelegate(t) {
        this.UnBindAttrDelegate(), this.BdC = (0, puerts_1.toManualReleaseDelegate)(this.xpC), this.kdC = (0, puerts_1.toManualReleaseDelegate)(this.$8C), t.AssignAttrListen(curBarChargeType, this.BdC), t.AssignAttrListen(maxBarChargeType, this.kdC), this.xdC = t
    }
    UnBindAttrDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(curBarChargeType, this.BdC), this.xdC.RemoveAttrListen(maxBarChargeType, this.kdC), (this.xdC = void 0, puerts_1.releaseManualReleaseDelegate)(this.xpC), (0, puerts_1.releaseManualReleaseDelegate)(this.$8C), this.BdC = void 0, this.kdC = void 0)
    }
    j8C() {
        var t, e;
        this.xdC && (t = this.xdC.Attrs_.Get(curBarChargeType) ?? 0, [t, e] = this.GetBarLevelAndPercent(t), this.x_t(t, e))
    }
    x_t(t, e) {
        -1 !== this.zVl && this.zVl !== t && this.UgC(), this.zVl = t, this.xgC(t, 1), t < this.W8C() && this.xgC(t + 1, e)
    }
    UgC() {
        this.xgC(this.zVl, 0), this.zVl < this.W8C() && this.xgC(this.zVl + 1, 0)
    }
    xgC(t, e) {
        this.GetTexture(levelCompList[t])?.SetFillAmount(e)
    }
    W8C() {
        return this.V8C.length
    }
    GetBarLevelAndPercent(t) {
        let e = 0;
        for (const h of this.V8C) {
            if (!(t >= h)) break;
            e++
        }
        let i = 0;
        var r, s;
        return (e = Math.min(e, this.W8C())) < this.W8C() && e < this.V8C.length && (r = 0 < e ? this.V8C[e - 1] : 0, s = this.V8C[e] - r, i = 0 < s ? (t - r) / s : 0), [e, i]
    }
}
exports.PinballBattleBarItem = PinballBattleBarItem;
//# sourceMappingURL=PinballBattleBarItem.js.map