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
        super(...arguments), this.zVl = -1, this.oCC = void 0, this.TjC = [], this.nCC = void 0, this.sCC =
            void 0, this.Ecu = t => {
                t === PinballBattleSubController_1.PINBALL_TEAM_PLAYER_ENTITY_KEY && this.RjC()
            }, this.fMC = (t, e) => {
                this.LjC()
            }, this.bjC = (t, e) => {
                this.LjC()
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
        this.RjC(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballEntityCreated, this.Ecu)
    }
    OnBeforeDestroy() {
        this.UnBindAttrDelegate(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnPinballEntityCreated, this.Ecu)
    }
    RjC() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.KscTeamPlayer;
        if (t) {
            var e = t.SkillComp_?.AttrSet_?.Attrs_.Get(maxBarChargeType) ?? 0,
                i = [];
            for (let t = 0; t <= 3; t++) i.push(t * e / 3);
            this.Init(t, i)
        }
    }
    Init(t, e) {
        this.TjC.length = 0, e.forEach(t => this.TjC.push(t));
        var i, e = t.GetSkillComp()
            ?.AttrSet_;
        e && (t = e.Attrs_.Get(curBarChargeType) ?? 0, [t, i] = this.GetBarLevelAndPercent(t), this.x_t(t, i),
            this.BindAttrDelegate(e))
    }
    BindAttrDelegate(t) {
        this.UnBindAttrDelegate(), this.nCC = (0, puerts_1.toManualReleaseDelegate)(this.fMC), this.sCC = (0,
                puerts_1.toManualReleaseDelegate)(this.bjC), t.AssignAttrListen(curBarChargeType, this.nCC), t
            .AssignAttrListen(maxBarChargeType, this.sCC), this.oCC = t
    }
    UnBindAttrDelegate() {
        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curBarChargeType, this.nCC), this.oCC
            .RemoveAttrListen(maxBarChargeType, this.sCC), (this.oCC = void 0, puerts_1
                .releaseManualReleaseDelegate)(this.fMC), (0, puerts_1.releaseManualReleaseDelegate)(this
                .bjC), this.nCC = void 0, this.sCC = void 0)
    }
    LjC() {
        var t, e;
        this.oCC && (t = this.oCC.Attrs_.Get(curBarChargeType) ?? 0, [t, e] = this.GetBarLevelAndPercent(t),
            this.x_t(t, e))
    }
    x_t(t, e) {
        -1 !== this.zVl && this.zVl !== t && this.npC(), this.zVl = t, this.spC(t, 1), t < this.wjC() && this
            .spC(t + 1, e)
    }
    npC() {
        this.spC(this.zVl, 0), this.zVl < this.wjC() && this.spC(this.zVl + 1, 0)
    }
    spC(t, e) {
        this.GetTexture(levelCompList[t])
            ?.SetFillAmount(e)
    }
    wjC() {
        return this.TjC.length
    }
    GetBarLevelAndPercent(t) {
        let e = 0;
        for (const h of this.TjC) {
            if (!(t >= h)) break;
            e++
        }
        let i = 0;
        var r, s;
        return (e = Math.min(e, this.wjC())) < this.wjC() && e < this.TjC.length && (r = 0 < e ? this.TjC[e -
            1] : 0, s = this.TjC[e] - r, i = 0 < s ? (t - r) / s : 0), [e, i]
    }
}
exports.PinballBattleBarItem = PinballBattleBarItem;
//# sourceMappingURL=PinballBattleBarItem.js.map
